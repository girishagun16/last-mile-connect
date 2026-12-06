export interface CreateDeliveryDTO {
  pickupLocation: {
    villageOrCity: string;
    taluka?: string;
    district: string;
    state: string;
    addressLine: string;
    pinCode?: string;
    latitude: number;
    longitude: number;
    contactName: string;
    contactPhone: string;
  };
  deliveryLocation: {
    villageOrCity: string;
    taluka?: string;
    district: string;
    state: string;
    addressLine: string;
    pinCode?: string;
    latitude: number;
    longitude: number;
    contactName: string;
    contactPhone: string;
  };
  packageDetails: {
    title: string;
    description: string;
    category: 'AGRICULTURAL_PRODUCE' | 'DAIRY_POULTRY' | 'HANDICRAFTS_TEXTILES' | 'RETAIL_GOODS' | 'SPARE_PARTS_HARDWARE' | 'DOCUMENTS_MEDICINE' | 'OTHER';
    weightKg: number;
    isPerishable?: boolean;
    isFragile?: boolean;
    dimensionsCm?: { length: number; width: number; height: number };
  };
  preferredDate: string;
  deliveryType: 'STANDARD' | 'EXPRESS' | 'BULK_SCHEDULED';
  preferredVehicleType?: 'THREE_WHEELER_CARGO' | 'TATA_ACE_PICKUP' | 'BOLERO_MAXITRUCK' | 'TRACTOR_TROLLEY' | 'HEAVY_TRUCK';
  transporterId?: string;
  notes?: string;
}

export function validateDeliveryRequest(data: any): { isValid: boolean; error?: string } {
  if (!data) return { isValid: false, error: 'Request body is required.' };
  if (!data.pickupLocation?.villageOrCity || !data.pickupLocation?.district) {
    return { isValid: false, error: 'Valid pickup village/city and district are required.' };
  }
  if (!data.deliveryLocation?.villageOrCity || !data.deliveryLocation?.district) {
    return { isValid: false, error: 'Valid delivery village/city and district are required.' };
  }
  if (!data.packageDetails?.title || !data.packageDetails?.category || typeof data.packageDetails?.weightKg !== 'number') {
    return { isValid: false, error: 'Package title, category and numeric weight (kg) are required.' };
  }
  if (data.packageDetails.weightKg <= 0 || data.packageDetails.weightKg > 15000) {
    return { isValid: false, error: 'Package weight must be between 0.1 kg and 15,000 kg.' };
  }
  if (!data.deliveryType || !['STANDARD', 'EXPRESS', 'BULK_SCHEDULED'].includes(data.deliveryType)) {
    return { isValid: false, error: 'Valid delivery type is required.' };
  }
  return { isValid: true };
}
