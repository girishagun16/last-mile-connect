export type UserRole = 'customer' | 'transporter' | 'admin';

export type DeliveryStatus =
  | 'REQUESTED'
  | 'ACCEPTED'
  | 'PICKUP_PENDING'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REJECTED';

export type VehicleType =
  | 'THREE_WHEELER_CARGO'
  | 'TATA_ACE_PICKUP'
  | 'BOLERO_MAXITRUCK'
  | 'TRACTOR_TROLLEY'
  | 'HEAVY_TRUCK'
  | 'REFRIGERATED_TRUCK';

export type CropType =
  | 'onion'
  | 'tomato'
  | 'grapes'
  | 'pomegranate'
  | 'sugarcane'
  | 'soybean'
  | 'cotton'
  | 'mango'
  | 'banana'
  | 'turmeric'
  | 'vegetables_mixed'
  | 'wheat_grain'
  | 'other_crop';

export type PackagingType =
  | 'gunny_bags'
  | 'plastic_crates'
  | 'wooden_boxes'
  | 'corrugated_cartons'
  | 'loose_bulk';

export type QuantityUnit = 'kg' | 'quintal' | 'tonne';
export type ScheduleType = 'IMMEDIATE' | 'SCHEDULED';
export type TimeSlot = 'EARLY_MORNING' | 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';

export interface SavedAddress {
  id: string;
  userId?: string;
  label: string;
  type: 'pickup' | 'delivery';
  districtId: string;
  talukaId: string;
  villageOrCity: string;
  addressLine: string;
  contactName: string;
  contactPhone: string;
  hubId?: string;
  createdAt: string;
}

export type PackageCategory =
  | 'AGRICULTURAL_PRODUCE'
  | 'DAIRY_POULTRY'
  | 'HANDICRAFTS_TEXTILES'
  | 'RETAIL_GOODS'
  | 'SPARE_PARTS_HARDWARE'
  | 'DOCUMENTS_MEDICINE'
  | 'OTHER';

export type DeliveryType = 'STANDARD' | 'EXPRESS' | 'BULK_SCHEDULED';

export type AppLanguage = 
  | 'en' // English
  | 'hi' // हिन्दी (Hindi)
  | 'mr' // मराठी (Marathi)
  | 'ta' // தமிழ் (Tamil)
  | 'te' // తెలుగు (Telugu)
  | 'bn' // বাংলা (Bengali)
  | 'gu' // ગુજરાતી (Gujarati)
  | 'kn' // ಕನ್ನಡ (Kannada)
  | 'pa' // ਪੰਜਾਬੀ (Punjabi)
  | 'ur' // اردو (Urdu - RTL)
  | 'es' // Español (Spanish)
  | 'fr'; // Français (French)

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  villageOrCity: string;
  taluka?: string;
  district: string;
  state: string;
  profileInfo?: string;
  emergencyContact?: string;
  preferredLanguage?: AppLanguage;
  createdAt?: string;
}

export interface CustomerProfile {
  userId: string;
  businessName?: string;
  businessType?: string;
  totalOrdersPlaced: number;
  gstNumber?: string;
}

export interface TransporterProfile {
  userId: string;
  isAvailable: boolean;
  isVerified: boolean;
  drivingLicenseNumber: string;
  serviceDistricts: string[];
  serviceTalukas?: string[];
  ratingAverage: number;
  totalRatingsCount: number;
  completedDeliveriesCount: number;
  badges?: string[];
  bankAccountVerified?: boolean;
}

export interface DistrictData {
  name: string;
  lat: number;
  lng: number;
  talukas: string[];
  hubs?: string[];
}

export interface Vehicle {
  id?: string;
  vehicleId: string;
  transporterId: string;
  type?: VehicleType;
  vehicleType: VehicleType;
  model: string;
  registrationNumber: string;
  capacityKg: number;
  fuelType?: string;
  permitType?: string;
  isRefrigerated?: boolean;
  isInsured?: boolean;
  isActive: boolean;
}

export interface LocationPoint {
  villageOrCity: string;
  taluka?: string;
  district: string;
  state: string;
  addressLine?: string;
  pinCode?: string;
  latitude: number;
  longitude: number;
  contactName?: string;
  contactPhone?: string;
  hubId?: string;
  hubName?: string;
}

export interface PackageItem {
  id: string;
  title: string;
  category: PackageCategory;
  weightKg: number;
  quantity: number;
  description?: string;
  isPerishable?: boolean;
  isFragile?: boolean;
  declaredValueInr?: number;
}

export interface ProofOfDelivery {
  deliveryRequestId: string;
  otpCode: string;
  isOtpVerified: boolean;
  recipientName: string;
  recipientPhone: string;
  signatureDataUrl?: string;
  photoProofUrl?: string;
  confirmedAt: string;
  transporterNotes?: string;
  deliveredByTransporterId: string;
}

export interface PaymentRecord {
  id: string;
  deliveryRequestId: string;
  customerId: string;
  transporterId?: string;
  amount: number;
  method: 'UPI' | 'CASH_ON_DELIVERY' | 'KISAN_CREDIT_CARD' | 'NET_BANKING';
  status: 'PENDING' | 'PAID' | 'COD_COLLECTED' | 'REFUNDED';
  transactionId: string;
  paidAt?: string;
  receiptNumber: string;
  breakdown?: {
    baseFare: number;
    distanceCharge: number;
    weightCharge: number;
    vehicleMultiplier: number;
    priorityCharge: number;
    perishableSurcharge: number;
    taxGst: number;
    total: number;
  };
}

export interface DeliveryRequest {
  id: string;
  requestId: string; // e.g. LMC-2026-00452
  customerId: string;
  customerName: string;
  customerPhone: string;
  transporterId?: string | null;
  transporterName?: string;
  transporterPhone?: string;
  assignedVehicleId?: string;
  pickupLocation: LocationPoint;
  deliveryLocation: LocationPoint;
  
  // Single package summary (backward compatible)
  packageDetails: {
    title: string;
    description?: string;
    category: PackageCategory;
    weightKg: number;
    isPerishable?: boolean;
    isFragile?: boolean;
  };

  // Multiple package items support
  packages?: PackageItem[];
  totalWeightKg?: number;
  totalPackageCount?: number;

  preferredDate: string;
  deliveryType: DeliveryType;
  preferredVehicleType: VehicleType;

  // Produce logistics specific attributes
  cropType?: CropType;
  packagingType?: PackagingType;
  quantityValue?: number;
  quantityUnit?: QuantityUnit;
  scheduleType?: ScheduleType;
  timeSlot?: TimeSlot;
  loadingLaborRequired?: boolean;
  isRefrigeratedRequired?: boolean;
  
  pricingBreakdown?: {
    distanceKm: number;
    baseFare: number;
    distanceCharge: number;
    weightCharge: number;
    vehicleMultiplier: number;
    priorityCharge: number;
    perishableSurcharge: number;
    loadingCharge?: number;
    refrigerationSurcharge?: number;
    multiPackageDiscount?: number;
    taxGst: number;
    totalEstimatedPrice: number;
  };
  
  estimatedPrice: number;
  finalPrice: number;
  status: DeliveryStatus;
  notes?: string;

  // Proof of delivery verification
  proofOfDelivery?: ProofOfDelivery;
  deliveryOtp?: string; // 4-digit OTP provided to customer for transporter verification

  // Payment status tracking
  paymentStatus?: 'PENDING' | 'PAID' | 'COD_COLLECTED';
  paymentMethod?: 'UPI' | 'CASH_ON_DELIVERY' | 'KISAN_CREDIT_CARD' | 'NET_BANKING';
  paymentId?: string;

  // Offline sync tracking
  syncStatus?: 'SYNCED' | 'PENDING_SYNC' | 'OFFLINE';

  currentTransporterLocation?: {
    latitude: number;
    longitude: number;
    speedKmh?: number;
    updatedAt?: string;
  };
  
  createdAt: string;
  updatedAt: string;
  pickedUpAt?: string;
  deliveredAt?: string;
}

export interface DeliveryStatusHistoryItem {
  id?: string;
  deliveryRequestId: string;
  status: DeliveryStatus;
  notes?: string;
  updatedBy: string;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  recipientId: string;
  type: string;
  title: string;
  message: string;
  deliveryRequestId?: string;
  supportTicketId?: string;
  read: boolean;
  createdAt: string;
}

export interface DeliveryRating {
  id: string;
  deliveryRequestId: string;
  customerId: string;
  customerName: string;
  transporterId: string;
  rating: number;
  reviewText: string;
  criteriaRatings?: {
    punctuality: number;
    careOfGoods: number;
    politeness: number;
  };
  createdAt: string;
}

export interface PickupDropPoint {
  id: string;
  name: string;
  type: 'APMC_MANDI' | 'GRAM_PANCHAYAT_HUB' | 'DAIRY_COOP' | 'COLD_STORAGE' | 'BUS_STAND_PARCEL' | 'HIGHWAY_HUB';
  villageOrCity: string;
  taluka: string;
  district: string;
  state: string;
  address: string;
  latitude: number;
  longitude: number;
  operatingStatus: 'OPEN' | 'CLOSING_SOON' | '24_7' | 'MAINTENANCE';
  operatingHours: string;
  capacityKg: number;
  contactPerson: string;
  contactPhone: string;
  storageFeatures: string[];
  distanceKm?: number;
}

export interface SupportTicket {
  id: string;
  ticketId: string;
  deliveryRequestId?: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  issueType: 'DELAY' | 'DAMAGED_PACKAGE' | 'MISSING_ITEM' | 'PAYMENT_ISSUE' | 'VEHICLE_BREAKDOWN' | 'EMERGENCY' | 'OTHER';
  subject: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED';
  resolutionNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OfflineQueueItem {
  id: string;
  type: 'CREATE_DELIVERY' | 'UPDATE_STATUS' | 'SUBMIT_POD' | 'CREATE_TICKET' | 'ADD_RATING' | 'MAKE_PAYMENT';
  payload: any;
  createdAt: string;
  status: 'PENDING' | 'SYNCED' | 'FAILED';
  errorMessage?: string;
}

export interface AIDeliveryPlanResult {
  suggestedOption: string;
  estimatedCostRange: string;
  approximateDeliveryTimeHours: string;
  suggestedPickupPoint: string;
  suggestedRoute: string;
  importantConsiderations: string[];
  vehicleRecommended: VehicleType | string;
  confidenceScore: number;
  bestDepartureTime?: string;
}

export interface SmartRecommendation {
  transporterId: string;
  transporterName: string;
  transporterPhone: string;
  vehicleType: VehicleType;
  vehicleModel: string;
  ratingAverage: number;
  matchScore: number;
  reasons: string[];
  estimatedFare: number;
  estimatedEtaHours: number;
  pickupHubSuggested: string;
}
