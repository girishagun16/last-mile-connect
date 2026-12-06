import { db, nowTimestamp } from '../utils/firebase';
import { GeoPoint } from '../utils/maharashtra-geo';

export interface LocationUpdatePayload {
  deliveryRequestId: string;
  transporterId: string;
  currentLocation: GeoPoint;
  speedKmh?: number;
  batteryLevel?: number;
  headingDegrees?: number;
}

export class TrackingService {
  /**
   * Updates real-time GPS telemetry for an active delivery and updates location history
   */
  public static async updateLiveLocation(payload: LocationUpdatePayload): Promise<void> {
    const batch = db.batch();

    // 1. Update the latest location snapshot in `locations` collection (1 document per active delivery)
    const locationRef = db.collection('locations').doc(payload.deliveryRequestId);
    batch.set(
      locationRef,
      {
        deliveryRequestId: payload.deliveryRequestId,
        transporterId: payload.transporterId,
        latitude: payload.currentLocation.latitude,
        longitude: payload.currentLocation.longitude,
        speedKmh: payload.speedKmh || 35,
        batteryLevel: payload.batteryLevel || 85,
        headingDegrees: payload.headingDegrees || 0,
        updatedAt: nowTimestamp()
      },
      { merge: true }
    );

    // 2. Also update transporter profile last known coordinates
    const transporterProfileRef = db.collection('transporterProfiles').doc(payload.transporterId);
    batch.set(
      transporterProfileRef,
      {
        currentLocation: {
          latitude: payload.currentLocation.latitude,
          longitude: payload.currentLocation.longitude
        },
        lastLocationUpdate: nowTimestamp()
      },
      { merge: true }
    );

    // 3. Update delivery request root with latest coordinate snapshot for fast querying
    const deliveryRef = db.collection('deliveryRequests').doc(payload.deliveryRequestId);
    batch.update(deliveryRef, {
      'currentTransporterLocation.latitude': payload.currentLocation.latitude,
      'currentTransporterLocation.longitude': payload.currentLocation.longitude,
      'currentTransporterLocation.updatedAt': nowTimestamp()
    });

    await batch.commit();
  }

  /**
   * Retrieves active tracking telemetry for customer or admin
   */
  public static async getLiveLocation(deliveryRequestId: string) {
    const doc = await db.collection('locations').doc(deliveryRequestId).get();
    if (!doc.exists) {
      return null;
    }
    return doc.data();
  }
}
