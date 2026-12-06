import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { db, nowTimestamp } from '../utils/firebase';
import { PricingService } from '../services/pricing.service';
import { MatchingService } from '../services/matching.service';
import { NotificationService } from '../services/notification.service';
import { validateDeliveryRequest } from '../validators/delivery.validator';
import { MAHARASHTRA_DISTRICT_HUBS } from '../utils/maharashtra-geo';

export class DeliveryController {
  /**
   * Calculate real-time estimated pricing quote
   */
  public static async calculateQuote(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { pickupCoords, deliveryCoords, weightKg, category, vehicleType, deliveryType, isPerishable } = req.body;

      if (!pickupCoords?.latitude || !deliveryCoords?.latitude || !weightKg) {
        res.status(400).json({ success: false, message: 'Pickup/delivery coordinates and weight are required.' });
        return;
      }

      const breakdown = PricingService.calculateEstimate({
        pickupCoords,
        deliveryCoords,
        weightKg: Number(weightKg),
        category: category || 'AGRICULTURAL_PRODUCE',
        vehicleType,
        deliveryType: deliveryType || 'STANDARD',
        isPerishable: Boolean(isPerishable)
      });

      res.status(200).json({ success: true, data: breakdown });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Search for nearby available transporters matching request criteria
   */
  public static async findTransporters(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { pickupLocation, deliveryLocation, weightKg, preferredVehicleType } = req.body;

      if (!pickupLocation?.district || !deliveryLocation?.district || !weightKg) {
        res.status(400).json({ success: false, message: 'Pickup & delivery districts and package weight are required.' });
        return;
      }

      // Fill in fallback coordinates if not provided from preset hubs
      const pickupLat = pickupLocation.latitude || MAHARASHTRA_DISTRICT_HUBS[pickupLocation.district]?.latitude || 18.5204;
      const pickupLng = pickupLocation.longitude || MAHARASHTRA_DISTRICT_HUBS[pickupLocation.district]?.longitude || 73.8567;
      const delLat = deliveryLocation.latitude || MAHARASHTRA_DISTRICT_HUBS[deliveryLocation.district]?.latitude || 19.9975;
      const delLng = deliveryLocation.longitude || MAHARASHTRA_DISTRICT_HUBS[deliveryLocation.district]?.longitude || 73.7898;

      const transporters = await MatchingService.findSuitableTransporters({
        pickupLocation: { ...pickupLocation, latitude: pickupLat, longitude: pickupLng },
        deliveryLocation: { ...deliveryLocation, latitude: delLat, longitude: delLng },
        weightKg: Number(weightKg),
        preferredVehicleType
      });

      res.status(200).json({ success: true, count: transporters.length, data: transporters });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Create a new Delivery Request
   */
  public static async createRequest(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const customerId = req.user?.uid;
      if (!customerId) {
        res.status(401).json({ success: false, message: 'Customer authentication required.' });
        return;
      }

      const validation = validateDeliveryRequest(req.body);
      if (!validation.isValid) {
        res.status(400).json({ success: false, message: validation.error });
        return;
      }

      const {
        pickupLocation,
        deliveryLocation,
        packageDetails,
        preferredDate,
        deliveryType,
        preferredVehicleType,
        transporterId,
        notes
      } = req.body;

      // Coordinate normalization
      const pCoords = {
        latitude: pickupLocation.latitude || MAHARASHTRA_DISTRICT_HUBS[pickupLocation.district]?.latitude || 18.5204,
        longitude: pickupLocation.longitude || MAHARASHTRA_DISTRICT_HUBS[pickupLocation.district]?.longitude || 73.8567
      };
      const dCoords = {
        latitude: deliveryLocation.latitude || MAHARASHTRA_DISTRICT_HUBS[deliveryLocation.district]?.latitude || 19.9975,
        longitude: deliveryLocation.longitude || MAHARASHTRA_DISTRICT_HUBS[deliveryLocation.district]?.longitude || 73.7898
      };

      // Calculate official pricing
      const pricing = PricingService.calculateEstimate({
        pickupCoords: pCoords,
        deliveryCoords: dCoords,
        weightKg: packageDetails.weightKg,
        category: packageDetails.category,
        vehicleType: preferredVehicleType,
        deliveryType: deliveryType || 'STANDARD',
        isPerishable: packageDetails.isPerishable
      });

      const requestDocRef = db.collection('deliveryRequests').doc();
      const requestId = requestDocRef.id;

      const newDelivery = {
        requestId,
        customerId,
        customerName: req.user?.name || 'Customer',
        customerPhone: req.body.customerPhone || '',
        transporterId: transporterId || null,
        pickupLocation: {
          ...pickupLocation,
          latitude: pCoords.latitude,
          longitude: pCoords.longitude
        },
        deliveryLocation: {
          ...deliveryLocation,
          latitude: dCoords.latitude,
          longitude: dCoords.longitude
        },
        packageDetails,
        preferredDate: preferredDate || new Date().toISOString().split('T')[0],
        deliveryType: deliveryType || 'STANDARD',
        preferredVehicleType: preferredVehicleType || 'TATA_ACE_PICKUP',
        pricingBreakdown: pricing,
        estimatedPrice: pricing.totalEstimatedPrice,
        finalPrice: pricing.totalEstimatedPrice,
        status: 'REQUESTED',
        notes: notes || '',
        createdAt: nowTimestamp(),
        updatedAt: nowTimestamp()
      };

      await requestDocRef.set(newDelivery);

      // Record initial history
      await db.collection('deliveryStatusHistory').add({
        deliveryRequestId: requestId,
        status: 'REQUESTED',
        notes: 'Delivery request initiated by customer.',
        updatedBy: customerId,
        timestamp: nowTimestamp()
      });

      // If specific transporter requested, notify them
      if (transporterId) {
        await NotificationService.send({
          recipientId: transporterId,
          type: 'NEW_DELIVERY_REQUEST',
          title: 'New Delivery Request Received',
          message: `New request for pickup in ${pickupLocation.villageOrCity}, ${pickupLocation.district} (₹${pricing.totalEstimatedPrice}).`,
          deliveryRequestId: requestId
        });
      }

      res.status(201).json({
        success: true,
        message: 'Delivery request created successfully.',
        data: { requestId, ...newDelivery }
      });
    } catch (error: any) {
      console.error('Create request error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Get all deliveries for the current customer
   */
  public static async getCustomerDeliveries(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const customerId = req.user?.uid;
      const { status } = req.query;

      let query = db.collection('deliveryRequests').where('customerId', '==', customerId);
      if (status && typeof status === 'string') {
        query = query.where('status', '==', status);
      }

      const snapshot = await query.orderBy('createdAt', 'desc').get();
      const deliveries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      res.status(200).json({ success: true, count: deliveries.length, data: deliveries });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Get single delivery detail with tracking & status history
   */
  public static async getDeliveryDetails(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deliveryDoc = await db.collection('deliveryRequests').doc(id).get();

      if (!deliveryDoc.exists) {
        res.status(404).json({ success: false, message: 'Delivery request not found.' });
        return;
      }

      const deliveryData = deliveryDoc.data();

      // Authorization check
      const uid = req.user?.uid;
      const role = req.user?.role;
      if (role !== 'admin' && deliveryData?.customerId !== uid && deliveryData?.transporterId !== uid && deliveryData?.status !== 'REQUESTED') {
        res.status(403).json({ success: false, message: 'Access denied.' });
        return;
      }

      // Fetch status history
      const historySnap = await db.collection('deliveryStatusHistory')
        .where('deliveryRequestId', '==', id)
        .orderBy('timestamp', 'asc')
        .get();

      const history = historySnap.docs.map(doc => doc.data());

      // Fetch live location if in transit
      const locationDoc = await db.collection('locations').doc(id).get();
      const liveLocation = locationDoc.exists ? locationDoc.data() : null;

      res.status(200).json({
        success: true,
        data: {
          id: deliveryDoc.id,
          ...deliveryData,
          statusHistory: history,
          liveTracking: liveLocation
        }
      });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Cancel delivery request
   */
  public static async cancelRequest(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const customerId = req.user?.uid;

      const docRef = db.collection('deliveryRequests').doc(id);
      const doc = await docRef.get();

      if (!doc.exists) {
        res.status(404).json({ success: false, message: 'Delivery request not found.' });
        return;
      }

      const data = doc.data();
      if (data?.customerId !== customerId && req.user?.role !== 'admin') {
        res.status(403).json({ success: false, message: 'Cannot cancel requests owned by other users.' });
        return;
      }

      if (['PICKED_UP', 'IN_TRANSIT', 'DELIVERED'].includes(data?.status)) {
        res.status(400).json({ success: false, message: `Cannot cancel delivery once it is ${data?.status}.` });
        return;
      }

      await docRef.update({
        status: 'CANCELLED',
        cancellationReason: req.body.reason || 'Cancelled by customer',
        updatedAt: nowTimestamp()
      });

      await db.collection('deliveryStatusHistory').add({
        deliveryRequestId: id,
        status: 'CANCELLED',
        notes: req.body.reason || 'Cancelled by customer',
        updatedBy: customerId,
        timestamp: nowTimestamp()
      });

      if (data?.transporterId) {
        await NotificationService.notifyStatusTransition(id, 'CANCELLED', data.customerId, data.transporterId, data.packageDetails?.title);
      }

      res.status(200).json({ success: true, message: 'Delivery request cancelled.' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Rate and review completed delivery
   */
  public static async rateDelivery(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const customerId = req.user?.uid;
      const { rating, reviewText, criteriaRatings } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
        return;
      }

      const deliveryDoc = await db.collection('deliveryRequests').doc(id).get();
      if (!deliveryDoc.exists) {
        res.status(404).json({ success: false, message: 'Delivery not found.' });
        return;
      }

      const deliveryData = deliveryDoc.data();
      if (deliveryData?.customerId !== customerId) {
        res.status(403).json({ success: false, message: 'Only the ordering customer can rate this delivery.' });
        return;
      }

      if (deliveryData?.status !== 'DELIVERED') {
        res.status(400).json({ success: false, message: 'Can only rate delivered requests.' });
        return;
      }

      const ratingDocRef = await db.collection('ratings').add({
        deliveryRequestId: id,
        customerId,
        customerName: req.user?.name || 'Customer',
        transporterId: deliveryData.transporterId,
        rating: Number(rating),
        reviewText: reviewText || '',
        criteriaRatings: criteriaRatings || {
          punctuality: rating,
          careOfGoods: rating,
          politeness: rating
        },
        createdAt: nowTimestamp()
      });

      // Update transporter's average rating in transporterProfiles
      if (deliveryData.transporterId) {
        const transRef = db.collection('transporterProfiles').doc(deliveryData.transporterId);
        const transDoc = await transRef.get();
        const transData = transDoc.data() || {};

        const currentCount = transData.totalRatingsCount || 0;
        const currentAvg = transData.ratingAverage || 5.0;
        const newCount = currentCount + 1;
        const newAvg = Math.round(((currentAvg * currentCount + rating) / newCount) * 10) / 10;

        await transRef.update({
          ratingAverage: newAvg,
          totalRatingsCount: newCount
        });
      }

      res.status(201).json({ success: true, message: 'Rating submitted successfully.', ratingId: ratingDocRef.id });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
