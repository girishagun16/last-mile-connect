import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { db, nowTimestamp } from '../utils/firebase';

export class AdminController {
  /**
   * Platform analytics and real-time operational overview
   */
  public static async getPlatformStats(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const usersSnap = await db.collection('users').get();
      const customers = usersSnap.docs.filter(d => d.data().role === 'customer').length;
      const transporters = usersSnap.docs.filter(d => d.data().role === 'transporter').length;

      const deliveriesSnap = await db.collection('deliveryRequests').get();
      const allDeliveries = deliveriesSnap.docs.map(d => d.data());

      const activeCount = allDeliveries.filter(d => ['REQUESTED', 'ACCEPTED', 'PICKUP_PENDING', 'PICKED_UP', 'IN_TRANSIT'].includes(d.status)).length;
      const completedCount = allDeliveries.filter(d => d.status === 'DELIVERED').length;
      const cancelledCount = allDeliveries.filter(d => d.status === 'CANCELLED' || d.status === 'REJECTED').length;

      const totalRevenueInr = allDeliveries
        .filter(d => d.status === 'DELIVERED')
        .reduce((sum, d) => sum + (d.finalPrice || d.estimatedPrice || 0), 0);

      const vehiclesSnap = await db.collection('vehicles').get();
      const totalVehicles = vehiclesSnap.size;

      const ratingsSnap = await db.collection('ratings').get();
      const ratings = ratingsSnap.docs.map(d => d.data().rating as number);
      const avgRating = ratings.length > 0
        ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10
        : 4.8;

      res.status(200).json({
        success: true,
        data: {
          metrics: {
            totalCustomers: customers,
            totalTransporters: transporters,
            totalVehicles,
            activeShipments: activeCount,
            completedDeliveries: completedCount,
            cancelledDeliveries: cancelledCount,
            totalShipments: deliveriesSnap.size,
            platformGmvInr: totalRevenueInr,
            averageRating: avgRating
          },
          districtsActive: ['Pune', 'Satara', 'Kolhapur', 'Solapur', 'Nashik', 'Ahmednagar', 'Sangli', 'Aurangabad', 'Ratnagiri']
        }
      });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * List all platform users with role filtering
   */
  public static async listUsers(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { role, district } = req.query;
      let query: FirebaseFirestore.Query = db.collection('users');

      if (role && typeof role === 'string') {
        query = query.where('role', '==', role);
      }
      if (district && typeof district === 'string') {
        query = query.where('district', '==', district);
      }

      const snapshot = await query.get();
      const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      res.status(200).json({ success: true, count: users.length, data: users });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Verify/Approve or suspend a transporter partner
   */
  public static async verifyTransporter(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { transporterId } = req.params;
      const { isVerified } = req.body;

      const profileRef = db.collection('transporterProfiles').doc(transporterId);
      await profileRef.set(
        {
          isVerified: Boolean(isVerified),
          verifiedAt: nowTimestamp(),
          verifiedBy: req.user?.uid
        },
        { merge: true }
      );

      res.status(200).json({
        success: true,
        message: `Transporter verification updated to ${isVerified ? 'VERIFIED' : 'UNVERIFIED'}.`
      });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * List all delivery requests with deep filters
   */
  public static async listAllDeliveries(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { status, limit = 100 } = req.query;
      let query: FirebaseFirestore.Query = db.collection('deliveryRequests');

      if (status && typeof status === 'string') {
        query = query.where('status', '==', status);
      }

      const snapshot = await query.orderBy('createdAt', 'desc').limit(Number(limit)).get();
      const deliveries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      res.status(200).json({ success: true, count: deliveries.length, data: deliveries });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
