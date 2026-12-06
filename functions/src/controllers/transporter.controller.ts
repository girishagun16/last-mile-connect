import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { db, nowTimestamp } from '../utils/firebase';
import { NotificationService } from '../services/notification.service';
import { TrackingService } from '../services/tracking.service';

const STATUS_TRANSITIONS: Record<string, string[]> = {
  'REQUESTED': ['ACCEPTED', 'REJECTED'],
  'ACCEPTED': ['PICKUP_PENDING', 'CANCELLED'],
  'PICKUP_PENDING': ['PICKED_UP', 'CANCELLED'],
  'PICKED_UP': ['IN_TRANSIT'],
  'IN_TRANSIT': ['DELIVERED'],
  'DELIVERED': [],
  'CANCELLED': [],
  'REJECTED': []
};

export class TransporterController {
  /**
   * Update profile, coverage districts/talukas, and live availability
   */
  public static async updateProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const transporterId = req.user?.uid;
      if (!transporterId) {
        res.status(401).json({ success: false, message: 'Unauthenticated.' });
        return;
      }

      const { isAvailable, serviceDistricts, serviceTalukas, maxOperatingRadiusKm, drivingLicenseNumber } = req.body;

      const profileRef = db.collection('transporterProfiles').doc(transporterId);
      await profileRef.set(
        {
          userId: transporterId,
          ...(isAvailable !== undefined && { isAvailable: Boolean(isAvailable) }),
          ...(serviceDistricts && { serviceDistricts }),
          ...(serviceTalukas && { serviceTalukas }),
          ...(maxOperatingRadiusKm && { maxOperatingRadiusKm: Number(maxOperatingRadiusKm) }),
          ...(drivingLicenseNumber && { drivingLicenseNumber }),
          updatedAt: nowTimestamp()
        },
        { merge: true }
      );

      res.status(200).json({ success: true, message: 'Transporter profile updated.' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Register or update transport vehicle details
   */
  public static async addOrUpdateVehicle(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const transporterId = req.user?.uid;
      const { vehicleId, vehicleType, model, registrationNumber, capacityKg, fuelType, permitType, insuranceExpiry } = req.body;

      if (!vehicleType || !registrationNumber || !capacityKg) {
        res.status(400).json({ success: false, message: 'Vehicle type, registration number and capacity (kg) are required.' });
        return;
      }

      const docRef = vehicleId ? db.collection('vehicles').doc(vehicleId) : db.collection('vehicles').doc();
      const id = docRef.id;

      await docRef.set({
        vehicleId: id,
        transporterId,
        vehicleType,
        model: model || 'Cargo Vehicle',
        registrationNumber: registrationNumber.toUpperCase(),
        capacityKg: Number(capacityKg),
        fuelType: fuelType || 'DIESEL',
        permitType: permitType || 'MAHARASHTRA_STATE',
        insuranceExpiry: insuranceExpiry || '2027-12-31',
        isActive: true,
        updatedAt: nowTimestamp(),
        createdAt: nowTimestamp()
      }, { merge: true });

      res.status(201).json({ success: true, message: 'Vehicle registered successfully.', vehicleId: id });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * View all available pickup requests open for bidding/acceptance
   */
  public static async getAvailableRequests(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const transporterId = req.user?.uid;
      
      // Get transporter profile to check service districts
      const profileDoc = await db.collection('transporterProfiles').doc(transporterId!).get();
      const profileData = profileDoc.data() || {};
      const serviceDistricts: string[] = profileData.serviceDistricts || [];

      let query = db.collection('deliveryRequests').where('status', '==', 'REQUESTED');

      const snapshot = await query.orderBy('createdAt', 'desc').limit(50).get();
      let deliveries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Optional district filtering if configured
      if (serviceDistricts.length > 0) {
        deliveries = deliveries.filter((d: any) =>
          serviceDistricts.includes(d.pickupLocation?.district) ||
          serviceDistricts.includes(d.deliveryLocation?.district) ||
          !d.pickupLocation?.district
        );
      }

      res.status(200).json({ success: true, count: deliveries.length, data: deliveries });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Accept an available delivery request
   */
  public static async acceptRequest(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const transporterId = req.user?.uid;
      const { vehicleId } = req.body;

      const deliveryRef = db.collection('deliveryRequests').doc(id);
      const doc = await deliveryRef.get();

      if (!doc.exists) {
        res.status(404).json({ success: false, message: 'Delivery request not found.' });
        return;
      }

      const data = doc.data();
      if (data?.status !== 'REQUESTED') {
        res.status(400).json({ success: false, message: `Request is already in status '${data?.status}'.` });
        return;
      }

      await deliveryRef.update({
        transporterId,
        transporterName: req.user?.name || 'Transporter Partner',
        transporterPhone: req.body.transporterPhone || '',
        assignedVehicleId: vehicleId || '',
        status: 'ACCEPTED',
        acceptedAt: nowTimestamp(),
        updatedAt: nowTimestamp()
      });

      await db.collection('deliveryStatusHistory').add({
        deliveryRequestId: id,
        status: 'ACCEPTED',
        notes: `Accepted by transporter ${req.user?.name || ''}`,
        updatedBy: transporterId,
        timestamp: nowTimestamp()
      });

      await NotificationService.notifyStatusTransition(id, 'ACCEPTED', data.customerId, transporterId, data.packageDetails?.title);

      res.status(200).json({ success: true, message: 'Delivery accepted successfully.' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Update delivery progress along the lifecycle pipeline:
   * REQUESTED -> ACCEPTED -> PICKUP_PENDING -> PICKED_UP -> IN_TRANSIT -> DELIVERED
   */
  public static async updateStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const transporterId = req.user?.uid;
      const { newStatus, notes, otpCode, podImageUrl } = req.body;

      const deliveryRef = db.collection('deliveryRequests').doc(id);
      const doc = await deliveryRef.get();

      if (!doc.exists) {
        res.status(404).json({ success: false, message: 'Delivery request not found.' });
        return;
      }

      const data = doc.data();

      if (data?.transporterId !== transporterId && req.user?.role !== 'admin') {
        res.status(403).json({ success: false, message: 'Not authorized for this delivery request.' });
        return;
      }

      const currentStatus = data?.status || 'REQUESTED';
      const allowedNext = STATUS_TRANSITIONS[currentStatus] || [];

      if (!allowedNext.includes(newStatus) && req.user?.role !== 'admin') {
        res.status(400).json({
          success: false,
          message: `Invalid status transition from '${currentStatus}' to '${newStatus}'. Allowed: [${allowedNext.join(', ')}]`
        });
        return;
      }

      const updatePayload: Record<string, any> = {
        status: newStatus,
        updatedAt: nowTimestamp()
      };

      if (newStatus === 'PICKED_UP') {
        updatePayload.pickedUpAt = nowTimestamp();
      } else if (newStatus === 'DELIVERED') {
        updatePayload.deliveredAt = nowTimestamp();
        updatePayload.podImageUrl = podImageUrl || '';
      }

      await deliveryRef.update(updatePayload);

      // Record in status history log
      await db.collection('deliveryStatusHistory').add({
        deliveryRequestId: id,
        status: newStatus,
        notes: notes || `Status changed to ${newStatus}`,
        updatedBy: transporterId,
        timestamp: nowTimestamp()
      });

      // Increment completed counter for transporter on delivery
      if (newStatus === 'DELIVERED' && data?.transporterId) {
        const pRef = db.collection('transporterProfiles').doc(data.transporterId);
        const pDoc = await pRef.get();
        const currentCount = pDoc.data()?.completedDeliveriesCount || 0;
        await pRef.update({ completedDeliveriesCount: currentCount + 1 });
      }

      // Notify customer
      await NotificationService.notifyStatusTransition(id, newStatus, data.customerId, transporterId, data.packageDetails?.title);

      res.status(200).json({
        success: true,
        message: `Delivery status updated to ${newStatus}.`,
        currentStatus: newStatus
      });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Broadcast live GPS telemetry while in transit
   */
  public static async pushLiveLocation(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const transporterId = req.user?.uid;
      const { latitude, longitude, speedKmh, batteryLevel } = req.body;

      if (!latitude || !longitude) {
        res.status(400).json({ success: false, message: 'Latitude and Longitude are required.' });
        return;
      }

      await TrackingService.updateLiveLocation({
        deliveryRequestId: id,
        transporterId: transporterId!,
        currentLocation: { latitude: Number(latitude), longitude: Number(longitude) },
        speedKmh: speedKmh ? Number(speedKmh) : 40,
        batteryLevel: batteryLevel ? Number(batteryLevel) : 90
      });

      res.status(200).json({ success: true, message: 'Location updated.' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Get transporter's assigned active and completed deliveries
   */
  public static async getMyDeliveries(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const transporterId = req.user?.uid;
      const { status } = req.query;

      let query = db.collection('deliveryRequests').where('transporterId', '==', transporterId);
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
}
