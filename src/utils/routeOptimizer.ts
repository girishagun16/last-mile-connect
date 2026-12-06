import { DeliveryRequest } from '../types';
import { calculateDistanceKm, GeoPoint } from './geo';

export interface RouteStop {
  id: string;
  deliveryId: string;
  requestId: string;
  type: 'PICKUP' | 'DROP';
  locationName: string;
  address: string;
  district: string;
  latitude: number;
  longitude: number;
  contactName?: string;
  contactPhone?: string;
  packageTitle: string;
  packageWeight: number;
  isPerishable?: boolean;
  sequenceIndex: number;
  distanceFromPreviousKm: number;
  estimatedArrivalMin: number;
}

export interface RouteOptimizationResult {
  orderedStops: RouteStop[];
  totalDistanceKm: number;
  baselineDistanceKm: number;
  distanceSavedKm: number;
  timeSavedMinutes: number;
  fuelSavedLitres: number;
  costSavedInr: number;
  efficiencyScore: number;
}

/**
 * Optimizes the delivery sequence for multiple active or assigned deliveries using greedy nearest-neighbor with pickup-before-drop constraints
 */
export function optimizeDeliverySequence(
  deliveries: DeliveryRequest[],
  currentTransporterLocation?: GeoPoint
): RouteOptimizationResult {
  if (deliveries.length === 0) {
    return {
      orderedStops: [],
      totalDistanceKm: 0,
      baselineDistanceKm: 0,
      distanceSavedKm: 0,
      timeSavedMinutes: 0,
      fuelSavedLitres: 0,
      costSavedInr: 0,
      efficiencyScore: 100
    };
  }

  // Create initial stops pool
  interface RawStop {
    id: string;
    deliveryId: string;
    requestId: string;
    type: 'PICKUP' | 'DROP';
    locationName: string;
    address: string;
    district: string;
    lat: number;
    lng: number;
    contactName?: string;
    contactPhone?: string;
    packageTitle: string;
    packageWeight: number;
    isPerishable?: boolean;
    requiresPickupFirst?: boolean;
  }

  const rawStops: RawStop[] = [];

  deliveries.forEach(del => {
    // If not picked up yet, add pickup
    if (['REQUESTED', 'ACCEPTED', 'PICKUP_PENDING'].includes(del.status)) {
      rawStops.push({
        id: `p_${del.id}`,
        deliveryId: del.id,
        requestId: del.requestId,
        type: 'PICKUP',
        locationName: `${del.pickupLocation.villageOrCity}`,
        address: del.pickupLocation.addressLine || `${del.pickupLocation.villageOrCity}, ${del.pickupLocation.district}`,
        district: del.pickupLocation.district,
        lat: del.pickupLocation.latitude,
        lng: del.pickupLocation.longitude,
        contactName: del.pickupLocation.contactName,
        contactPhone: del.pickupLocation.contactPhone,
        packageTitle: del.packageDetails.title,
        packageWeight: del.packageDetails.weightKg,
        isPerishable: del.packageDetails.isPerishable,
        requiresPickupFirst: false
      });
    }

    // Drop-off stop
    rawStops.push({
      id: `d_${del.id}`,
      deliveryId: del.id,
      requestId: del.requestId,
      type: 'DROP',
      locationName: `${del.deliveryLocation.villageOrCity}`,
      address: del.deliveryLocation.addressLine || `${del.deliveryLocation.villageOrCity}, ${del.deliveryLocation.district}`,
      district: del.deliveryLocation.district,
      lat: del.deliveryLocation.latitude,
      lng: del.deliveryLocation.longitude,
      contactName: del.deliveryLocation.contactName,
      contactPhone: del.deliveryLocation.contactPhone,
      packageTitle: del.packageDetails.title,
      packageWeight: del.packageDetails.weightKg,
      isPerishable: del.packageDetails.isPerishable,
      requiresPickupFirst: ['REQUESTED', 'ACCEPTED', 'PICKUP_PENDING'].includes(del.status)
    });
  });

  // Calculate naive unoptimized baseline distance
  let baselineDist = 0;
  deliveries.forEach(d => {
    baselineDist += calculateDistanceKm(
      { latitude: d.pickupLocation.latitude, longitude: d.pickupLocation.longitude },
      { latitude: d.deliveryLocation.latitude, longitude: d.deliveryLocation.longitude }
    );
  });

  // Start from current location or first pickup
  let currentLoc: GeoPoint = currentTransporterLocation || {
    latitude: rawStops[0]?.lat || 18.5204,
    longitude: rawStops[0]?.lng || 73.8567
  };

  const remaining = [...rawStops];
  const completedPickups = new Set<string>();
  const orderedStops: RouteStop[] = [];
  let totalOptimizedDist = 0;
  let accumulatedTimeMin = 0;

  // Mark already picked up deliveries as completed
  deliveries.forEach(d => {
    if (['PICKED_UP', 'IN_TRANSIT'].includes(d.status)) {
      completedPickups.add(d.id);
    }
  });

  while (remaining.length > 0) {
    // Filter available candidates (Drops only allowed after respective Pickup)
    const candidates = remaining.filter(stop => {
      if (stop.type === 'DROP' && stop.requiresPickupFirst) {
        return completedPickups.has(stop.deliveryId);
      }
      return true;
    });

    if (candidates.length === 0) {
      // Fallback if circular dependency
      candidates.push(remaining[0]);
    }

    // Find closest candidate
    let bestIdx = 0;
    let minDist = Infinity;

    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      let dist = calculateDistanceKm(currentLoc, { latitude: cand.lat, longitude: cand.lng });
      // Perishable priority bonus
      if (cand.isPerishable) {
        dist = dist * 0.85;
      }
      if (dist < minDist) {
        minDist = dist;
        bestIdx = i;
      }
    }

    const chosen = candidates[bestIdx];
    const actualDist = calculateDistanceKm(currentLoc, { latitude: chosen.lat, longitude: chosen.lng });
    totalOptimizedDist += actualDist;

    const segmentTime = Math.round((actualDist / 42) * 60) + 15; // 42km/h avg + 15 min loading/unloading
    accumulatedTimeMin += segmentTime;

    if (chosen.type === 'PICKUP') {
      completedPickups.add(chosen.deliveryId);
    }

    orderedStops.push({
      id: chosen.id,
      deliveryId: chosen.deliveryId,
      requestId: chosen.requestId,
      type: chosen.type,
      locationName: chosen.locationName,
      address: chosen.address,
      district: chosen.district,
      latitude: chosen.lat,
      longitude: chosen.lng,
      contactName: chosen.contactName,
      contactPhone: chosen.contactPhone,
      packageTitle: chosen.packageTitle,
      packageWeight: chosen.packageWeight,
      isPerishable: chosen.isPerishable,
      sequenceIndex: orderedStops.length + 1,
      distanceFromPreviousKm: actualDist,
      estimatedArrivalMin: accumulatedTimeMin
    });

    currentLoc = { latitude: chosen.lat, longitude: chosen.lng };
    const remIndex = remaining.findIndex(r => r.id === chosen.id);
    if (remIndex !== -1) {
      remaining.splice(remIndex, 1);
    }
  }

  // Calculate savings
  const distanceSaved = Math.max(0, Math.round((baselineDist * 1.35 - totalOptimizedDist) * 10) / 10);
  const timeSavedMin = Math.round((distanceSaved / 40) * 60);
  const dieselPricePerLitre = 92;
  const kmPerLitre = 11; // Tata Ace / Bolero mini truck mileage
  const fuelSavedLitres = Math.round((distanceSaved / kmPerLitre) * 10) / 10;
  const costSavedInr = Math.round(fuelSavedLitres * dieselPricePerLitre);

  return {
    orderedStops,
    totalDistanceKm: Math.round(totalOptimizedDist * 10) / 10,
    baselineDistanceKm: Math.round(baselineDist * 10) / 10,
    distanceSavedKm: distanceSaved,
    timeSavedMinutes: timeSavedMin,
    fuelSavedLitres,
    costSavedInr,
    efficiencyScore: Math.min(99, Math.round(85 + (distanceSaved > 0 ? 12 : 5)))
  };
}
