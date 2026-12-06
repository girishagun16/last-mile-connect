import { GeoPoint, calculateDistanceKm } from '../utils/maharashtra-geo';

export interface PricingFactors {
  pickupCoords: GeoPoint;
  deliveryCoords: GeoPoint;
  weightKg: number;
  category: 'AGRICULTURAL_PRODUCE' | 'DAIRY_POULTRY' | 'HANDICRAFTS_TEXTILES' | 'RETAIL_GOODS' | 'SPARE_PARTS_HARDWARE' | 'DOCUMENTS_MEDICINE' | 'OTHER';
  vehicleType?: 'THREE_WHEELER_CARGO' | 'TATA_ACE_PICKUP' | 'BOLERO_MAXITRUCK' | 'TRACTOR_TROLLEY' | 'HEAVY_TRUCK';
  deliveryType: 'STANDARD' | 'EXPRESS' | 'BULK_SCHEDULED';
  isPerishable?: boolean;
}

export interface PricingBreakdown {
  distanceKm: number;
  baseFare: number;
  distanceCharge: number;
  weightCharge: number;
  vehicleMultiplier: number;
  priorityCharge: number;
  perishableSurcharge: number;
  taxGst: number;
  totalEstimatedPrice: number;
}

export class PricingService {
  // Configurable rates in INR (₹)
  private static readonly BASE_FARE = 120; // Initial loading & terminal handling fee
  private static readonly RATE_PER_KM = 14; // Per km charge on rural/district routes
  private static readonly WEIGHT_RATE_PER_KG = 1.25; // Per kg over 20kg

  private static readonly VEHICLE_MULTIPLIERS: Record<string, number> = {
    'THREE_WHEELER_CARGO': 1.0,   // Auto / Piaggio Ape (up to 500kg)
    'TATA_ACE_PICKUP': 1.25,      // Chhota Hathi (up to 1,000kg)
    'BOLERO_MAXITRUCK': 1.55,     // Mahindra Bolero (up to 2,000kg)
    'TRACTOR_TROLLEY': 1.40,      // Agricultural Tractor with trolley (up to 4,000kg)
    'HEAVY_TRUCK': 2.20           // 6/10-wheeler truck (up to 10,000kg)
  };

  private static readonly PRIORITY_MULTIPLIERS: Record<string, number> = {
    'STANDARD': 1.0,
    'EXPRESS': 1.35,
    'BULK_SCHEDULED': 0.90
  };

  /**
   * Calculate precise, transparent logistics pricing for Maharashtra rural routes
   */
  public static calculateEstimate(factors: PricingFactors): PricingBreakdown {
    const distanceKm = Math.max(1, calculateDistanceKm(factors.pickupCoords, factors.deliveryCoords));
    const baseFare = this.BASE_FARE;
    
    // Distance charge
    const distanceCharge = Math.round(distanceKm * this.RATE_PER_KM);
    
    // Weight charge (flat for first 20kg, per kg after)
    const excessWeight = Math.max(0, factors.weightKg - 20);
    const weightCharge = Math.round(excessWeight * this.WEIGHT_RATE_PER_KG);
    
    // Vehicle selection multiplier
    const vehicleKey = factors.vehicleType || this.inferOptimalVehicle(factors.weightKg);
    const vehicleMultiplier = this.VEHICLE_MULTIPLIERS[vehicleKey] || 1.0;

    // Subtotal before priority & addons
    const subtotal = (baseFare + distanceCharge + weightCharge) * vehicleMultiplier;
    
    // Priority / Delivery type multiplier
    const priorityMult = this.PRIORITY_MULTIPLIERS[factors.deliveryType] || 1.0;
    const priorityCharge = Math.round(subtotal * (priorityMult - 1));

    // Perishable goods handling (e.g. fresh milk, vegetables, strawberries from Mahabaleshwar)
    const perishableSurcharge = (factors.isPerishable || factors.category === 'DAIRY_POULTRY' || factors.category === 'AGRICULTURAL_PRODUCE') ? 65 : 0;

    const preTaxTotal = subtotal + priorityCharge + perishableSurcharge;
    const taxGst = Math.round(preTaxTotal * 0.05); // 5% GST on transport services in India
    const totalEstimatedPrice = Math.round(preTaxTotal + taxGst);

    return {
      distanceKm,
      baseFare,
      distanceCharge,
      weightCharge,
      vehicleMultiplier,
      priorityCharge,
      perishableSurcharge,
      taxGst,
      totalEstimatedPrice: Math.max(150, totalEstimatedPrice) // Minimum floor price ₹150
    };
  }

  public static inferOptimalVehicle(weightKg: number): 'THREE_WHEELER_CARGO' | 'TATA_ACE_PICKUP' | 'BOLERO_MAXITRUCK' | 'TRACTOR_TROLLEY' | 'HEAVY_TRUCK' {
    if (weightKg <= 450) return 'THREE_WHEELER_CARGO';
    if (weightKg <= 1000) return 'TATA_ACE_PICKUP';
    if (weightKg <= 2200) return 'BOLERO_MAXITRUCK';
    if (weightKg <= 4500) return 'TRACTOR_TROLLEY';
    return 'HEAVY_TRUCK';
  }
}
