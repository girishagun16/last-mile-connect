import { db } from '../utils/firebase';
import { GeoPoint, calculateDistanceKm } from '../utils/maharashtra-geo';

export interface MatchingCriteria {
  pickupLocation: {
    district: string;
    taluka?: string;
    villageOrCity: string;
    latitude: number;
    longitude: number;
  };
  deliveryLocation: {
    district: string;
    taluka?: string;
    villageOrCity: string;
    latitude: number;
    longitude: number;
  };
  weightKg: number;
  preferredVehicleType?: string;
}

export interface MatchedTransporter {
  transporterId: string;
  name: string;
  phone: string;
  district: string;
  villageOrCity: string;
  ratingAverage: number;
  completedDeliveriesCount: number;
  isAvailable: boolean;
  isVerified: boolean;
  vehicle: {
    vehicleId: string;
    vehicleType: string;
    model: string;
    registrationNumber: string;
    capacityKg: number;
  };
  distanceToPickupKm: number;
  matchScore: number; // 0 to 100
}

export class MatchingService {
  /**
   * Find and rank suitable transporters for a last-mile rural pickup
   */
  public static async findSuitableTransporters(criteria: MatchingCriteria): Promise<MatchedTransporter[]> {
    const pickupCoords: GeoPoint = {
      latitude: criteria.pickupLocation.latitude,
      longitude: criteria.pickupLocation.longitude
    };

    // 1. Query available transporters in the database
    // Filters: role == 'transporter'
    const usersSnapshot = await db.collection('users')
      .where('role', '==', 'transporter')
      .get();

    if (usersSnapshot.empty) {
      return [];
    }

    const matchedTransporters: MatchedTransporter[] = [];

    for (const userDoc of usersSnapshot.docs) {
      const userData = userDoc.data();
      const transporterId = userDoc.id;

      // 2. Fetch transporter profile & active vehicles
      const profileDoc = await db.collection('transporterProfiles').doc(transporterId).get();
      const profileData = profileDoc.data() || {};

      // Filter availability
      if (profileData.isAvailable === false) {
        continue;
      }

      // Check service area match: district match or within coverage list
      const serviceDistricts: string[] = profileData.serviceDistricts || [userData.district];
      const coversPickup = serviceDistricts.some(
        d => d.toLowerCase() === criteria.pickupLocation.district.toLowerCase()
      );
      
      const coversDelivery = serviceDistricts.some(
        d => d.toLowerCase() === criteria.deliveryLocation.district.toLowerCase()
      );

      // Fetch vehicles for this transporter
      const vehicleSnapshot = await db.collection('vehicles')
        .where('transporterId', '==', transporterId)
        .where('isActive', '==', true)
        .get();

      if (vehicleSnapshot.empty) {
        continue;
      }

      for (const vDoc of vehicleSnapshot.docs) {
        const vehicleData = vDoc.data();

        // 3. Check capacity against package weight
        const capacityKg = vehicleData.capacityKg || 1000;
        if (capacityKg < criteria.weightKg) {
          continue;
        }

        // Check if preferred vehicle type is requested
        if (criteria.preferredVehicleType && vehicleData.vehicleType !== criteria.preferredVehicleType) {
          // If customer explicitly wants a tractor or heavy truck, respect filter
          if (['TRACTOR_TROLLEY', 'HEAVY_TRUCK'].includes(criteria.preferredVehicleType)) {
            continue;
          }
        }

        // Calculate approximate proximity to pickup
        const transporterCoords: GeoPoint = profileData.currentLocation || {
          latitude: userData.latitude || criteria.pickupLocation.latitude,
          longitude: userData.longitude || criteria.pickupLocation.longitude
        };

        const distanceToPickupKm = calculateDistanceKm(transporterCoords, pickupCoords);

        // 4. Calculate smart match score (0-100)
        let matchScore = 70;
        if (coversPickup) matchScore += 15;
        if (coversDelivery) matchScore += 5;
        if (profileData.isVerified) matchScore += 5;
        if (distanceToPickupKm < 20) matchScore += 5;

        // Rating boost
        const rating = profileData.ratingAverage || 4.8;
        matchScore += Math.min(5, (rating - 3) * 2.5);

        matchedTransporters.push({
          transporterId,
          name: userData.name || 'Transporter Partner',
          phone: userData.phone || '',
          district: userData.district || 'Maharashtra',
          villageOrCity: userData.villageOrCity || '',
          ratingAverage: Math.round((profileData.ratingAverage || 4.8) * 10) / 10,
          completedDeliveriesCount: profileData.completedDeliveriesCount || 12,
          isAvailable: profileData.isAvailable !== false,
          isVerified: profileData.isVerified !== false,
          vehicle: {
            vehicleId: vDoc.id,
            vehicleType: vehicleData.vehicleType || 'TATA_ACE_PICKUP',
            model: vehicleData.model || 'Tata Ace Gold',
            registrationNumber: vehicleData.registrationNumber || 'MH-12-XX-0000',
            capacityKg
          },
          distanceToPickupKm,
          matchScore: Math.min(100, Math.round(matchScore))
        });
      }
    }

    // Sort by best match score, then distance
    return matchedTransporters.sort((a, b) => b.matchScore - a.matchScore || a.distanceToPickupKm - b.distanceToPickupKm);
  }
}
