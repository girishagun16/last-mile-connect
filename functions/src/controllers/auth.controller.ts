import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { db, nowTimestamp } from '../utils/firebase';
import { validateRegistrationData } from '../validators/user.validator';

export class AuthController {
  /**
   * Register user profile into Firestore right after Firebase Auth user creation
   */
  public static async registerProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const uid = req.user?.uid || req.body.uid;
      if (!uid) {
        res.status(400).json({ success: false, message: 'User ID is missing.' });
        return;
      }

      const validation = validateRegistrationData(req.body);
      if (!validation.isValid) {
        res.status(400).json({ success: false, message: validation.error });
        return;
      }

      const { name, email, phone, role, villageOrCity, taluka, district, state = 'Maharashtra', profileInfo } = req.body;

      const userDocRef = db.collection('users').doc(uid);
      const userSnapshot = await userDocRef.get();

      if (userSnapshot.exists) {
        res.status(409).json({ success: false, message: 'User profile already registered.' });
        return;
      }

      const batch = db.batch();

      // 1. Base user record
      batch.set(userDocRef, {
        uid,
        name,
        email,
        phone,
        role,
        villageOrCity,
        taluka: taluka || '',
        district,
        state,
        profileInfo: profileInfo || '',
        createdAt: nowTimestamp(),
        updatedAt: nowTimestamp()
      });

      // 2. Role specific profile
      if (role === 'customer') {
        const customerRef = db.collection('customerProfiles').doc(uid);
        batch.set(customerRef, {
          userId: uid,
          businessName: profileInfo?.businessName || '',
          businessType: profileInfo?.businessType || 'FARMER_PRODUCE',
          totalOrdersPlaced: 0,
          createdAt: nowTimestamp()
        });
      } else if (role === 'transporter') {
        const transporterRef = db.collection('transporterProfiles').doc(uid);
        batch.set(transporterRef, {
          userId: uid,
          isAvailable: true,
          isVerified: false, // requires admin verification for safety
          drivingLicenseNumber: profileInfo?.drivingLicenseNumber || '',
          serviceDistricts: [district],
          serviceTalukas: taluka ? [taluka] : [],
          ratingAverage: 5.0,
          totalRatingsCount: 0,
          completedDeliveriesCount: 0,
          createdAt: nowTimestamp()
        });
      }

      await batch.commit();

      res.status(201).json({
        success: true,
        message: 'User profile created successfully.',
        data: { uid, name, email, role, district }
      });
    } catch (error: any) {
      console.error('Registration controller error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * Get current authenticated user profile
   */
  public static async getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const uid = req.user?.uid;
      if (!uid) {
        res.status(401).json({ success: false, message: 'Unauthenticated.' });
        return;
      }

      const userDoc = await db.collection('users').doc(uid).get();
      if (!userDoc.exists) {
        res.status(404).json({ success: false, message: 'User profile not found.' });
        return;
      }

      const userData = userDoc.data();
      let roleProfile: any = null;

      if (userData?.role === 'customer') {
        const doc = await db.collection('customerProfiles').doc(uid).get();
        roleProfile = doc.data();
      } else if (userData?.role === 'transporter') {
        const doc = await db.collection('transporterProfiles').doc(uid).get();
        roleProfile = doc.data();
      }

      res.status(200).json({
        success: true,
        data: {
          ...userData,
          roleProfile
        }
      });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
