import * as functions from 'firebase-functions';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import deliveryRoutes from './routes/delivery.routes';
import transporterRoutes from './routes/transporter.routes';
import adminRoutes from './routes/admin.routes';
import { errorHandler } from './middleware/error.middleware';
import { db, nowTimestamp } from './utils/firebase';
import { NotificationService } from './services/notification.service';

const app = express();

// Middlewares
app.use(cors({ origin: true }));
app.use(express.json());

// API Health Check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'Last Mile Connect Backend',
    region: 'Maharashtra (Asia-South1)',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/auth', authRoutes);
app.use('/deliveries', deliveryRoutes);
app.use('/transporters', transporterRoutes);
app.use('/admin', adminRoutes);

// Centralized error handler
app.use(errorHandler);

/**
 * Main Firebase Cloud Function HTTPS API Entrypoint
 */
export const api = functions.region('asia-south1').https.onRequest(app);

/**
 * Cloud Firestore Trigger: Automatic notification and state check on delivery request creation
 */
export const onDeliveryCreated = functions
  .region('asia-south1')
  .firestore.document('deliveryRequests/{requestId}')
  .onCreate(async (snap, context) => {
    const data = snap.data();
    const requestId = context.params.requestId;

    console.log(`[Firestore Trigger] New delivery created: ${requestId}`);

    // If a transporter is already assigned, notify them
    if (data.transporterId) {
      await NotificationService.send({
        recipientId: data.transporterId,
        type: 'NEW_DELIVERY_REQUEST',
        title: 'New Delivery Assignment',
        message: `Pickup in ${data.pickupLocation?.villageOrCity || 'village'}, ${data.pickupLocation?.district || 'Maharashtra'}.`,
        deliveryRequestId: requestId
      });
    }
  });

/**
 * Cloud Firestore Trigger: Sync profile stats on rating creation
 */
export const onRatingCreated = functions
  .region('asia-south1')
  .firestore.document('ratings/{ratingId}')
  .onCreate(async (snap) => {
    const ratingData = snap.data();
    if (!ratingData.transporterId) return;

    try {
      const transRef = db.collection('transporterProfiles').doc(ratingData.transporterId);
      const doc = await transRef.get();
      if (doc.exists) {
        const cur = doc.data() || {};
        const count = (cur.totalRatingsCount || 0) + 1;
        const avg = Math.round((((cur.ratingAverage || 5) * (count - 1) + ratingData.rating) / count) * 10) / 10;
        await transRef.update({ ratingAverage: avg, totalRatingsCount: count });
      }
    } catch (err) {
      console.error('Error updating transporter rating average:', err);
    }
  });
