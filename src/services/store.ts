import { 
  AppUser, 
  DeliveryRequest, 
  TransporterProfile, 
  Vehicle, 
  DeliveryRating, 
  AppNotification, 
  DeliveryStatusHistoryItem,
  SupportTicket,
  PaymentRecord,
  ProofOfDelivery,
  OfflineQueueItem,
  AppLanguage,
  PickupDropPoint
} from '../types';
import { MAHARASHTRA_HUBS } from '../data/maharashtra-locations';

const STORAGE_KEY = 'LAST_MILE_CONNECT_STATE_V2';
const LANG_STORAGE_KEY = 'lmc_language';
const LEGACY_LANG_KEY = 'LAST_MILE_CONNECT_LANG';

export const SUPPORTED_LANGUAGES: AppLanguage[] = [
  'en', 'hi', 'mr', 'ta', 'te', 'bn', 'gu', 'kn', 'pa', 'ur', 'es', 'fr'
];

export function detectInitialLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) || localStorage.getItem(LEGACY_LANG_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved as AppLanguage)) {
      return saved as AppLanguage;
    }
    const browserLang = (navigator.language || (navigator as any).userLanguage || '').toLowerCase();
    const prefix = browserLang.split('-')[0] as AppLanguage;
    if (SUPPORTED_LANGUAGES.includes(prefix)) {
      return prefix;
    }
  } catch (e) {
    // ignore
  }
  return 'en';
}

export function applyHtmlLangAndDir(lang: AppLanguage) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    if (lang === 'ur') {
      document.documentElement.classList.add('rtl-layout');
    } else {
      document.documentElement.classList.remove('rtl-layout');
    }
  }
}

// Seed support tickets for testing & demo
const SEED_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: 'tkt_01',
    ticketId: 'SUP-2026-104',
    deliveryRequestId: 'req_01',
    userId: 'user_cust_01',
    userName: 'Suresh Patil',
    userRole: 'customer',
    issueType: 'DELAY',
    subject: 'Heavy Rain along Hadapsar - check grape crate tarp',
    description: 'There is unseasonal rain near Hadapsar bypass. Please confirm driver has covered export grape crates with water-resistant tarpaulin.',
    priority: 'MEDIUM',
    status: 'INVESTIGATING',
    resolutionNotes: 'Driver contacted. Double tarpaulin securely fastened.',
    createdAt: '2026-08-22T11:00:00Z',
    updatedAt: '2026-08-22T11:20:00Z'
  },
  {
    id: 'tkt_02',
    ticketId: 'SUP-2026-102',
    deliveryRequestId: 'req_03',
    userId: 'user_trans_01',
    userName: 'Santosh Jadhav',
    userRole: 'transporter',
    issueType: 'PAYMENT_ISSUE',
    subject: 'Direct Farmer UPI Payout Clearance',
    description: 'Milk cans delivery completed to Daund cold chain, payout credited smoothly.',
    priority: 'LOW',
    status: 'RESOLVED',
    resolutionNotes: 'Fare settled via instant UPI payment gateway.',
    createdAt: '2026-08-21T09:45:00Z',
    updatedAt: '2026-08-21T10:15:00Z'
  }
];

const SEED_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay_01',
    deliveryRequestId: 'req_03',
    customerId: 'user_cust_01',
    transporterId: 'user_trans_01',
    amount: 1650,
    method: 'UPI',
    status: 'PAID',
    transactionId: 'UPI-MH-20260821-998821',
    paidAt: '2026-08-21T09:35:00Z',
    receiptNumber: 'RCPT-LMC-8910',
    breakdown: {
      baseFare: 120,
      distanceCharge: 780,
      weightCharge: 420,
      vehicleMultiplier: 1.25,
      priorityCharge: 200,
      perishableSurcharge: 50,
      taxGst: 80,
      total: 1650
    }
  },
  {
    id: 'pay_02',
    deliveryRequestId: 'req_01',
    customerId: 'user_cust_01',
    transporterId: 'user_trans_01',
    amount: 2950,
    method: 'CASH_ON_DELIVERY',
    status: 'PENDING',
    transactionId: 'COD-PENDING-REQ01',
    receiptNumber: 'RCPT-LMC-8941'
  }
];

const SEED_USERS: AppUser[] = [
  {
    uid: 'user_cust_01',
    name: 'Suresh Patil (Patil Agro Enterprises)',
    email: 'suresh.patil@agromaha.in',
    phone: '+91 98220 12345',
    role: 'customer',
    villageOrCity: 'Bhigwan',
    taluka: 'Indapur',
    district: 'Pune',
    state: 'Maharashtra',
    profileInfo: 'Farmer & Rural Produce Trader (Grapes, Onions & Dairy)',
    emergencyContact: '+91 98220 99999',
    preferredLanguage: 'en'
  },
  {
    uid: 'user_trans_01',
    name: 'Santosh Jadhav (Jadhav Rural Transport)',
    email: 'santosh.jadhav@transport.in',
    phone: '+91 94231 67890',
    role: 'transporter',
    villageOrCity: 'Baramati',
    taluka: 'Baramati',
    district: 'Pune',
    state: 'Maharashtra',
    profileInfo: 'Experienced driver with 2 Tata Ace mini-trucks and refrigerated carrier',
    emergencyContact: '+91 94231 00000',
    preferredLanguage: 'mr'
  },
  {
    uid: 'user_trans_02',
    name: 'Vikas Shinde (Sahyadri Logistics)',
    email: 'vikas.shinde@sahyadri.in',
    phone: '+91 98233 45678',
    role: 'transporter',
    villageOrCity: 'Karad',
    taluka: 'Karad',
    district: 'Satara',
    state: 'Maharashtra',
    profileInfo: 'Mahindra Bolero MaxiTruck & heavy agro-cargo fleet',
    emergencyContact: '+91 98233 11111',
    preferredLanguage: 'en'
  },
  {
    uid: 'user_trans_03',
    name: 'Rameshwar Gaikwad (Marathwada Freight)',
    email: 'rameshwar@marathwada.in',
    phone: '+91 97654 32109',
    role: 'transporter',
    villageOrCity: 'Pandharpur',
    taluka: 'Pandharpur',
    district: 'Solapur',
    state: 'Maharashtra',
    profileInfo: 'Tractor Trolley for heavy agriculture & sugarcane transport',
    emergencyContact: '+91 97654 00000',
    preferredLanguage: 'hi'
  },
  {
    uid: 'user_admin_01',
    name: 'Nitin Deshmukh (Maharashtra Operations)',
    email: 'admin@lastmileconnect.in',
    phone: '+91 99220 00001',
    role: 'admin',
    villageOrCity: 'Pune',
    taluka: 'Haveli',
    district: 'Pune',
    state: 'Maharashtra',
    profileInfo: 'Platform Regional Administrator & Logistics Auditor',
    emergencyContact: '+91 99220 00000',
    preferredLanguage: 'en'
  }
];

const SEED_TRANSPORTERS: TransporterProfile[] = [
  {
    userId: 'user_trans_01',
    isAvailable: true,
    isVerified: true,
    drivingLicenseNumber: 'MH-12-2015-0045892',
    serviceDistricts: ['Pune', 'Satara', 'Solapur', 'Ahmednagar'],
    serviceTalukas: ['Baramati', 'Indapur', 'Daund', 'Karad'],
    ratingAverage: 4.9,
    totalRatingsCount: 38,
    completedDeliveriesCount: 42,
    badges: ['Top Rural Transporter', 'Cold-Chain Certified', 'Punctual Partner'],
    bankAccountVerified: true
  },
  {
    userId: 'user_trans_02',
    isAvailable: true,
    isVerified: true,
    drivingLicenseNumber: 'MH-11-2018-0098712',
    serviceDistricts: ['Satara', 'Kolhapur', 'Sangli', 'Pune'],
    serviceTalukas: ['Karad', 'Wai', 'Phaltan', 'Kolhapur'],
    ratingAverage: 4.8,
    totalRatingsCount: 26,
    completedDeliveriesCount: 29,
    badges: ['Heavy Load Specialist', 'Ghats Certified Driver'],
    bankAccountVerified: true
  },
  {
    userId: 'user_trans_03',
    isAvailable: true,
    isVerified: false,
    drivingLicenseNumber: 'MH-13-2020-0012431',
    serviceDistricts: ['Solapur', 'Sangli', 'Pune', 'Latur'],
    serviceTalukas: ['Pandharpur', 'Sangola', 'Barshi'],
    ratingAverage: 4.6,
    totalRatingsCount: 15,
    completedDeliveriesCount: 18,
    badges: ['Agri Bulk Carrier'],
    bankAccountVerified: true
  }
];

const SEED_VEHICLES: Vehicle[] = [
  {
    vehicleId: 'veh_01',
    transporterId: 'user_trans_01',
    vehicleType: 'TATA_ACE_PICKUP',
    model: 'Tata Ace Gold HT Plus',
    registrationNumber: 'MH-12-RN-4821',
    capacityKg: 1000,
    fuelType: 'DIESEL',
    permitType: 'MAHARASHTRA_STATE',
    isActive: true
  },
  {
    vehicleId: 'veh_02',
    transporterId: 'user_trans_02',
    vehicleType: 'BOLERO_MAXITRUCK',
    model: 'Mahindra Bolero MaxiTruck Plus',
    registrationNumber: 'MH-11-AK-9920',
    capacityKg: 1800,
    fuelType: 'DIESEL',
    permitType: 'MAHARASHTRA_STATE',
    isActive: true
  },
  {
    vehicleId: 'veh_03',
    transporterId: 'user_trans_03',
    vehicleType: 'TRACTOR_TROLLEY',
    model: 'Mahindra 575 DI with Hydraulic Trolley',
    registrationNumber: 'MH-13-EQ-3104',
    capacityKg: 4000,
    fuelType: 'DIESEL',
    permitType: 'AGRICULTURAL_CARRIER',
    isActive: true
  }
];

const SEED_DELIVERIES: DeliveryRequest[] = [
  {
    id: 'req_01',
    requestId: 'LMC-2026-8941',
    customerId: 'user_cust_01',
    customerName: 'Suresh Patil (Patil Agro)',
    customerPhone: '+91 98220 12345',
    transporterId: 'user_trans_01',
    transporterName: 'Santosh Jadhav',
    transporterPhone: '+91 94231 67890',
    assignedVehicleId: 'veh_01',
    deliveryOtp: '4821',
    pickupLocation: {
      villageOrCity: 'Bhigwan',
      taluka: 'Indapur',
      district: 'Pune',
      state: 'Maharashtra',
      addressLine: 'Farm Gate #4, Near Bhigwan Bird Sanctuary',
      latitude: 18.2917,
      longitude: 74.7672,
      contactName: 'Suresh Patil',
      contactPhone: '+91 98220 12345',
      hubName: 'Bhigwan Rural Produce Depot'
    },
    deliveryLocation: {
      villageOrCity: 'Market Yard Gultekdi',
      taluka: 'Haveli',
      district: 'Pune',
      state: 'Maharashtra',
      addressLine: 'Gate 3, Fruit & Vegetable APMC Shed 12',
      latitude: 18.4975,
      longitude: 73.8643,
      contactName: 'APMC Agent Shinde',
      contactPhone: '+91 98221 99887',
      hubName: 'Gultekdi Market Yard Terminal'
    },
    packageDetails: {
      title: 'Fresh Table Grapes (Sharad Seedless)',
      description: '40 Crates of export quality grapes, handle with care',
      category: 'AGRICULTURAL_PRODUCE',
      weightKg: 450,
      isPerishable: true,
      isFragile: true
    },
    packages: [
      {
        id: 'pkg_01',
        title: 'Export Grade Grapes (Black Seedless)',
        category: 'AGRICULTURAL_PRODUCE',
        weightKg: 250,
        quantity: 25,
        description: 'Chilled wooden crates',
        isPerishable: true,
        isFragile: true,
        declaredValueInr: 45000
      },
      {
        id: 'pkg_02',
        title: 'Table Grapes (Thompson Seedless)',
        category: 'AGRICULTURAL_PRODUCE',
        weightKg: 200,
        quantity: 15,
        description: 'Vented cartons',
        isPerishable: true,
        isFragile: true,
        declaredValueInr: 32000
      }
    ],
    totalWeightKg: 450,
    totalPackageCount: 40,
    preferredDate: '2026-08-22',
    deliveryType: 'EXPRESS',
    preferredVehicleType: 'TATA_ACE_PICKUP',
    pricingBreakdown: {
      distanceKm: 104,
      baseFare: 120,
      distanceCharge: 1456,
      weightCharge: 538,
      vehicleMultiplier: 1.25,
      priorityCharge: 420,
      perishableSurcharge: 65,
      multiPackageDiscount: 50,
      taxGst: 140,
      totalEstimatedPrice: 2950
    },
    estimatedPrice: 2950,
    finalPrice: 2950,
    paymentStatus: 'PENDING',
    paymentMethod: 'CASH_ON_DELIVERY',
    syncStatus: 'SYNCED',
    status: 'IN_TRANSIT',
    notes: 'Keep ventilated and covered with green tarp.',
    currentTransporterLocation: {
      latitude: 18.4102,
      longitude: 74.1504,
      speedKmh: 48,
      updatedAt: '2026-08-22T11:45:00Z'
    },
    createdAt: '2026-08-22T08:30:00Z',
    updatedAt: '2026-08-22T11:45:00Z',
    pickedUpAt: '2026-08-22T10:15:00Z'
  },
  {
    id: 'req_02',
    requestId: 'LMC-2026-8942',
    customerId: 'user_cust_01',
    customerName: 'Suresh Patil (Patil Agro)',
    customerPhone: '+91 98220 12345',
    transporterId: null,
    deliveryOtp: '7194',
    pickupLocation: {
      villageOrCity: 'Indapur',
      taluka: 'Indapur',
      district: 'Pune',
      state: 'Maharashtra',
      addressLine: 'Kala Maruti Chowk, Warehouse B',
      latitude: 18.1158,
      longitude: 75.0272,
      contactName: 'Mahesh Kadam',
      contactPhone: '+91 98220 55443'
    },
    deliveryLocation: {
      villageOrCity: 'Baramati MIDC',
      taluka: 'Baramati',
      district: 'Pune',
      state: 'Maharashtra',
      addressLine: 'Plot 45, Food Processing Cluster',
      latitude: 18.1517,
      longitude: 74.5775,
      contactName: 'Warehouse Incharge',
      contactPhone: '+91 94220 11223',
      hubName: 'Baramati APMC Agri-Hub'
    },
    packageDetails: {
      title: 'Red Onions (Garwa Quality)',
      description: '35 Gunny sacks of A-grade onions',
      category: 'AGRICULTURAL_PRODUCE',
      weightKg: 850,
      isPerishable: false
    },
    packages: [
      {
        id: 'pkg_03',
        title: 'Red Onions Garwa Grade-A',
        category: 'AGRICULTURAL_PRODUCE',
        weightKg: 850,
        quantity: 35,
        description: 'Jute gunny sacks',
        isPerishable: false,
        declaredValueInr: 28000
      }
    ],
    totalWeightKg: 850,
    totalPackageCount: 35,
    preferredDate: '2026-08-23',
    deliveryType: 'STANDARD',
    preferredVehicleType: 'TATA_ACE_PICKUP',
    pricingBreakdown: {
      distanceKm: 52,
      baseFare: 120,
      distanceCharge: 728,
      weightCharge: 1038,
      vehicleMultiplier: 1.25,
      priorityCharge: 0,
      perishableSurcharge: 0,
      taxGst: 105,
      totalEstimatedPrice: 2210
    },
    estimatedPrice: 2210,
    finalPrice: 2210,
    paymentStatus: 'PENDING',
    paymentMethod: 'UPI',
    syncStatus: 'SYNCED',
    status: 'REQUESTED',
    notes: 'Load available from 9:00 AM onwards.',
    createdAt: '2026-08-22T09:15:00Z',
    updatedAt: '2026-08-22T09:15:00Z'
  },
  {
    id: 'req_03',
    requestId: 'LMC-2026-8910',
    customerId: 'user_cust_01',
    customerName: 'Suresh Patil (Patil Agro)',
    customerPhone: '+91 98220 12345',
    transporterId: 'user_trans_01',
    transporterName: 'Santosh Jadhav',
    transporterPhone: '+91 94231 67890',
    assignedVehicleId: 'veh_01',
    deliveryOtp: '9182',
    pickupLocation: {
      villageOrCity: 'Baramati',
      taluka: 'Baramati',
      district: 'Pune',
      state: 'Maharashtra',
      addressLine: 'Dairy Cooperative Society No. 3',
      latitude: 18.1517,
      longitude: 74.5775,
      contactName: 'Suresh Patil',
      contactPhone: '+91 98220 12345'
    },
    deliveryLocation: {
      villageOrCity: 'Daund',
      taluka: 'Daund',
      district: 'Pune',
      state: 'Maharashtra',
      addressLine: 'Main Chowk Cold Storage',
      latitude: 18.4639,
      longitude: 74.5822,
      contactName: 'Cold Chain Mgr',
      contactPhone: '+91 98900 11223'
    },
    packageDetails: {
      title: 'Fresh Cow Milk Cans (300 Litres)',
      description: 'Chilled milk cans in insulated crates',
      category: 'DAIRY_POULTRY',
      weightKg: 320,
      isPerishable: true
    },
    preferredDate: '2026-08-21',
    deliveryType: 'EXPRESS',
    preferredVehicleType: 'TATA_ACE_PICKUP',
    estimatedPrice: 1650,
    finalPrice: 1650,
    paymentStatus: 'PAID',
    paymentMethod: 'UPI',
    syncStatus: 'SYNCED',
    status: 'DELIVERED',
    proofOfDelivery: {
      deliveryRequestId: 'req_03',
      otpCode: '9182',
      isOtpVerified: true,
      recipientName: 'Cold Chain Mgr Patil',
      recipientPhone: '+91 98900 11223',
      confirmedAt: '2026-08-21T09:30:00Z',
      deliveredByTransporterId: 'user_trans_01',
      transporterNotes: 'Verified temperature at 3.5°C upon receipt.'
    },
    createdAt: '2026-08-21T06:00:00Z',
    updatedAt: '2026-08-21T09:30:00Z',
    pickedUpAt: '2026-08-21T07:15:00Z',
    deliveredAt: '2026-08-21T09:30:00Z'
  }
];

const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_01',
    recipientId: 'user_cust_01',
    type: 'DELIVERY_IN_TRANSIT',
    title: 'Trip In Transit: Pune Highway',
    message: 'Santosh Jadhav is en route to Gultekdi APMC with your Grape crates. ETA: 45 mins.',
    deliveryRequestId: 'req_01',
    read: false,
    createdAt: '2026-08-22T11:45:00Z'
  },
  {
    id: 'notif_02',
    recipientId: 'user_trans_01',
    type: 'NEW_DELIVERY_REQUEST',
    title: 'New Delivery Opportunity in Indapur',
    message: 'Suresh Patil created a request for 850kg Onions to Baramati MIDC (₹2,210).',
    deliveryRequestId: 'req_02',
    read: false,
    createdAt: '2026-08-22T09:15:00Z'
  }
];

const SEED_RATINGS: DeliveryRating[] = [
  {
    id: 'rate_01',
    deliveryRequestId: 'req_03',
    customerId: 'user_cust_01',
    customerName: 'Suresh Patil',
    transporterId: 'user_trans_01',
    rating: 5,
    reviewText: 'Santosh delivered the morning milk cans right on time without any spillage. Very polite and careful on rural roads!',
    criteriaRatings: {
      punctuality: 5,
      careOfGoods: 5,
      politeness: 5
    },
    createdAt: '2026-08-21T10:00:00Z'
  }
];

export interface AppState {
  currentUser: AppUser | null;
  users: AppUser[];
  transporters: TransporterProfile[];
  vehicles: Vehicle[];
  deliveries: DeliveryRequest[];
  history: DeliveryStatusHistoryItem[];
  notifications: AppNotification[];
  ratings: DeliveryRating[];
  supportTickets: SupportTicket[];
  payments: PaymentRecord[];
  offlineQueue: OfflineQueueItem[];
  hubs: PickupDropPoint[];
  language: AppLanguage;
  currentLanguage: AppLanguage;
  isSimulatedOffline: boolean;
}

function loadInitialState(): AppState {
  const detectedLang = detectInitialLanguage();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.deliveries && parsed.users) {
        const activeUser = parsed.currentUser || null;
        const effectiveLang: AppLanguage = activeUser?.preferredLanguage || detectedLang || parsed.language || 'en';
        applyHtmlLangAndDir(effectiveLang);
        return {
          ...parsed,
          hubs: MAHARASHTRA_HUBS,
          supportTickets: parsed.supportTickets || SEED_SUPPORT_TICKETS,
          payments: parsed.payments || SEED_PAYMENTS,
          offlineQueue: parsed.offlineQueue || [],
          language: effectiveLang,
          currentLanguage: effectiveLang,
          isSimulatedOffline: parsed.isSimulatedOffline || false
        };
      }
    }
  } catch (e) {
    console.warn('Storage parse fallback:', e);
  }

  const initialUser = SEED_USERS[0];
  const initialLang: AppLanguage = initialUser?.preferredLanguage || detectedLang || 'en';
  applyHtmlLangAndDir(initialLang);

  return {
    currentUser: initialUser,
    users: SEED_USERS,
    transporters: SEED_TRANSPORTERS,
    vehicles: SEED_VEHICLES,
    deliveries: SEED_DELIVERIES,
    history: [
      {
        deliveryRequestId: 'req_01',
        status: 'REQUESTED',
        notes: 'Initiated by customer',
        updatedBy: 'user_cust_01',
        timestamp: '2026-08-22T08:30:00Z'
      },
      {
        deliveryRequestId: 'req_01',
        status: 'ACCEPTED',
        notes: 'Accepted by Santosh Jadhav',
        updatedBy: 'user_trans_01',
        timestamp: '2026-08-22T08:45:00Z'
      },
      {
        deliveryRequestId: 'req_01',
        status: 'PICKUP_PENDING',
        notes: 'Arrived at Bhigwan Farm gate',
        updatedBy: 'user_trans_01',
        timestamp: '2026-08-22T09:50:00Z'
      },
      {
        deliveryRequestId: 'req_01',
        status: 'PICKED_UP',
        notes: 'Loaded 40 crates safely',
        updatedBy: 'user_trans_01',
        timestamp: '2026-08-22T10:15:00Z'
      },
      {
        deliveryRequestId: 'req_01',
        status: 'IN_TRANSIT',
        notes: 'Moving towards Pune via Solapur-Pune NH65',
        updatedBy: 'user_trans_01',
        timestamp: '2026-08-22T10:30:00Z'
      }
    ],
    notifications: SEED_NOTIFICATIONS,
    ratings: SEED_RATINGS,
    supportTickets: SEED_SUPPORT_TICKETS,
    payments: SEED_PAYMENTS,
    offlineQueue: [],
    hubs: MAHARASHTRA_HUBS,
    language: initialLang,
    currentLanguage: initialLang,
    isSimulatedOffline: false
  };
}

let state: AppState = loadInitialState();
const listeners = new Set<() => void>();

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to persist state:', e);
  }
  listeners.forEach(fn => fn());
}

export const appStore = {
  getState: () => state,
  subscribe: (fn: () => void) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  setLanguage: (lang: AppLanguage) => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      localStorage.setItem(LEGACY_LANG_KEY, lang);
    } catch (e) {
      console.warn('Could not save language to localStorage:', e);
    }

    applyHtmlLangAndDir(lang);

    const updatedUser = state.currentUser ? { ...state.currentUser, preferredLanguage: lang } : null;
    const updatedUsers = updatedUser 
      ? state.users.map(u => u.uid === updatedUser.uid ? updatedUser : u)
      : state.users;

    state = {
      ...state,
      language: lang,
      currentLanguage: lang,
      currentUser: updatedUser,
      users: updatedUsers
    };
    persistState();

    // Persist to Firebase Firestore if user is authenticated and Firebase is configured
    if (updatedUser && typeof window !== 'undefined') {
      try {
        import('./firebase').then(({ getFirebaseApp }) => {
          const { db, isLive } = getFirebaseApp();
          if (isLive && db) {
            import('firebase/firestore').then(({ doc, setDoc }) => {
              setDoc(doc(db, 'users', updatedUser.uid), { preferredLanguage: lang }, { merge: true })
                .catch(err => console.log('Firestore user language sync skipped:', err));
            });
          }
        });
      } catch (err) {
        // Safe fallback in offline mode
      }
    }
  },

  toggleOfflineMode: (offline?: boolean) => {
    const nextState = offline !== undefined ? offline : !state.isSimulatedOffline;
    state = { ...state, isSimulatedOffline: nextState };
    
    // If coming back online, auto-flush offline queue
    if (!nextState && state.offlineQueue.length > 0) {
      appStore.flushOfflineQueue();
    }
    persistState();
  },

  flushOfflineQueue: () => {
    const pendingCount = state.offlineQueue.filter(q => q.status === 'PENDING').length;
    if (pendingCount === 0) return;

    // Mark all pending deliveries as SYNCED
    const updatedDeliveries = state.deliveries.map(d => 
      d.syncStatus === 'OFFLINE' || d.syncStatus === 'PENDING_SYNC' 
        ? { ...d, syncStatus: 'SYNCED' as const } 
        : d
    );

    const updatedQueue = state.offlineQueue.map(q => ({ ...q, status: 'SYNCED' as const }));

    // Notify user of sync completion
    const syncNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      recipientId: state.currentUser?.uid || '',
      type: 'SYNC_COMPLETE',
      title: 'Cloud Synchronization Complete',
      message: `Successfully synchronized ${pendingCount} offline queued request(s) with central cloud server.`,
      read: false,
      createdAt: new Date().toISOString()
    };

    state = {
      ...state,
      deliveries: updatedDeliveries,
      offlineQueue: updatedQueue,
      notifications: [syncNotif, ...state.notifications]
    };
    persistState();
  },

  setCurrentUser: (user: AppUser | null) => {
    let nextLang = state.language;
    if (user?.preferredLanguage) {
      nextLang = user.preferredLanguage;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch (e) {
        // Ignore localStorage error
      }
    } else {
      try {
        const stored = localStorage.getItem(LANG_STORAGE_KEY) as AppLanguage;
        if (stored) nextLang = stored;
      } catch (e) {
        // Ignore localStorage error
      }
    }
    state = {
      ...state,
      currentUser: user,
      language: nextLang,
      currentLanguage: nextLang
    };
    persistState();
  },

  updateUser: (user: AppUser) => {
    const users = state.users.map(u => u.uid === user.uid ? user : u);
    state = {
      ...state,
      users,
      currentUser: state.currentUser?.uid === user.uid ? user : state.currentUser
    };
    persistState();
  },

  addUser: (user: AppUser) => {
    state = {
      ...state,
      users: [...state.users.filter(u => u.uid !== user.uid), user],
      currentUser: user
    };
    persistState();
  },

  addDelivery: (delivery: DeliveryRequest) => {
    const isOffline = state.isSimulatedOffline;
    const syncStatus = isOffline ? 'OFFLINE' : 'SYNCED';
    const finalDelivery: DeliveryRequest = {
      ...delivery,
      syncStatus,
      deliveryOtp: delivery.deliveryOtp || Math.floor(1000 + Math.random() * 9000).toString()
    };

    let newQueue = state.offlineQueue;
    if (isOffline) {
      const queueItem: OfflineQueueItem = {
        id: `q_${Date.now()}`,
        type: 'CREATE_DELIVERY',
        payload: finalDelivery,
        createdAt: new Date().toISOString(),
        status: 'PENDING'
      };
      newQueue = [queueItem, ...state.offlineQueue];
    }

    state = {
      ...state,
      deliveries: [finalDelivery, ...state.deliveries],
      offlineQueue: newQueue,
      history: [
        {
          deliveryRequestId: finalDelivery.id,
          status: 'REQUESTED',
          notes: isOffline ? 'Delivery request saved in local offline queue' : 'Delivery request initiated',
          updatedBy: delivery.customerId,
          timestamp: new Date().toISOString()
        },
        ...state.history
      ]
    };
    persistState();
  },

  updateDelivery: (id: string, updates: Partial<DeliveryRequest>) => {
    state = {
      ...state,
      deliveries: state.deliveries.map(d => d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d)
    };
    persistState();
  },

  updateDeliveryStatus: (id: string, status: DeliveryRequest['status'], notes?: string, updaterUid?: string) => {
    const delivery = state.deliveries.find(d => d.id === id);
    if (!delivery) return;

    const now = new Date().toISOString();
    const patch: Partial<DeliveryRequest> = { status, updatedAt: now };
    if (status === 'PICKED_UP') patch.pickedUpAt = now;
    if (status === 'DELIVERED') patch.deliveredAt = now;

    const newHistoryItem: DeliveryStatusHistoryItem = {
      deliveryRequestId: id,
      status,
      notes: notes || `Status updated to ${status}`,
      updatedBy: updaterUid || state.currentUser?.uid || 'system',
      timestamp: now
    };

    let updatedTransporters = state.transporters;
    if (status === 'DELIVERED' && delivery.transporterId) {
      updatedTransporters = state.transporters.map(t =>
        t.userId === delivery.transporterId
          ? { ...t, completedDeliveriesCount: t.completedDeliveriesCount + 1 }
          : t
      );
    }

    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      recipientId: delivery.customerId,
      type: `DELIVERY_${status}`,
      title: `Status: ${status.replace('_', ' ')}`,
      message: `Delivery ${delivery.requestId} for "${delivery.packageDetails.title}" is now ${status.replace('_', ' ')}.`,
      deliveryRequestId: id,
      read: false,
      createdAt: now
    };

    state = {
      ...state,
      transporters: updatedTransporters,
      deliveries: state.deliveries.map(d => d.id === id ? { ...d, ...patch } : d),
      history: [newHistoryItem, ...state.history],
      notifications: [newNotif, ...state.notifications]
    };
    persistState();
  },

  submitProofOfDelivery: (pod: ProofOfDelivery) => {
    const delivery = state.deliveries.find(d => d.id === pod.deliveryRequestId);
    if (!delivery) return;

    const now = new Date().toISOString();
    const patch: Partial<DeliveryRequest> = {
      status: 'DELIVERED',
      deliveredAt: now,
      updatedAt: now,
      proofOfDelivery: pod,
      paymentStatus: delivery.paymentMethod === 'CASH_ON_DELIVERY' ? 'COD_COLLECTED' : 'PAID'
    };

    const newHistoryItem: DeliveryStatusHistoryItem = {
      deliveryRequestId: pod.deliveryRequestId,
      status: 'DELIVERED',
      notes: `Delivered & Verified via OTP/POD signature. Signed by ${pod.recipientName}.`,
      updatedBy: pod.deliveredByTransporterId,
      timestamp: now
    };

    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      recipientId: delivery.customerId,
      type: 'DELIVERY_POD_CONFIRMED',
      title: 'Proof of Delivery Verified',
      message: `Consignment ${delivery.requestId} safely received by ${pod.recipientName}.`,
      deliveryRequestId: delivery.id,
      read: false,
      createdAt: now
    };

    state = {
      ...state,
      deliveries: state.deliveries.map(d => d.id === pod.deliveryRequestId ? { ...d, ...patch } : d),
      history: [newHistoryItem, ...state.history],
      notifications: [newNotif, ...state.notifications]
    };
    persistState();
  },

  addPaymentRecord: (payment: PaymentRecord) => {
    state = {
      ...state,
      payments: [payment, ...state.payments],
      deliveries: state.deliveries.map(d => 
        d.id === payment.deliveryRequestId 
          ? { ...d, paymentStatus: 'PAID', paymentMethod: payment.method, paymentId: payment.id } 
          : d
      )
    };
    persistState();
  },

  createSupportTicket: (ticket: SupportTicket) => {
    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      recipientId: ticket.userId,
      type: 'SUPPORT_TICKET_CREATED',
      title: `Support Ticket ${ticket.ticketId} Logged`,
      message: `Your request regarding "${ticket.subject}" has been registered. Rural Support team is reviewing.`,
      supportTicketId: ticket.id,
      read: false,
      createdAt: new Date().toISOString()
    };

    state = {
      ...state,
      supportTickets: [ticket, ...state.supportTickets],
      notifications: [newNotif, ...state.notifications]
    };
    persistState();
  },

  updateSupportTicketStatus: (ticketId: string, status: SupportTicket['status'], resolutionNotes?: string) => {
    const ticket = state.supportTickets.find(t => t.id === ticketId);
    if (!ticket) return;

    const notif: AppNotification = {
      id: `notif_${Date.now()}`,
      recipientId: ticket.userId,
      type: 'SUPPORT_TICKET_UPDATED',
      title: `Support Ticket ${ticket.ticketId} Updated`,
      message: `Status updated to ${status}. ${resolutionNotes ? `Note: ${resolutionNotes}` : ''}`,
      supportTicketId: ticketId,
      read: false,
      createdAt: new Date().toISOString()
    };

    state = {
      ...state,
      supportTickets: state.supportTickets.map(t => 
        t.id === ticketId 
          ? { ...t, status, resolutionNotes: resolutionNotes || t.resolutionNotes, updatedAt: new Date().toISOString() } 
          : t
      ),
      notifications: [notif, ...state.notifications]
    };
    persistState();
  },

  resolveSupportTicket: (ticketId: string, resolutionNotes?: string) => {
    appStore.updateSupportTicketStatus(ticketId, 'RESOLVED', resolutionNotes);
  },

  updateTransporterProfile: (userId: string, patch: Partial<TransporterProfile>) => {
    const existing = state.transporters.find(t => t.userId === userId);
    let updated: TransporterProfile[];
    if (existing) {
      updated = state.transporters.map(t => t.userId === userId ? { ...t, ...patch } : t);
    } else {
      updated = [...state.transporters, {
        userId,
        isAvailable: true,
        isVerified: false,
        drivingLicenseNumber: 'PENDING',
        serviceDistricts: ['Pune'],
        ratingAverage: 5.0,
        totalRatingsCount: 0,
        completedDeliveriesCount: 0,
        ...patch
      }];
    }
    state = { ...state, transporters: updated };
    persistState();
  },

  addVehicle: (vehicle: Vehicle) => {
    state = {
      ...state,
      vehicles: [...state.vehicles.filter(v => v.vehicleId !== vehicle.vehicleId), vehicle]
    };
    persistState();
  },

  addRating: (rating: DeliveryRating) => {
    const trans = state.transporters.find(t => t.userId === rating.transporterId);
    let updatedTrans = state.transporters;
    if (trans) {
      const curCount = trans.totalRatingsCount;
      const newCount = curCount + 1;
      const newAvg = Math.round(((trans.ratingAverage * curCount + rating.rating) / newCount) * 10) / 10;
      updatedTrans = state.transporters.map(t => t.userId === rating.transporterId ? { ...t, ratingAverage: newAvg, totalRatingsCount: newCount } : t);
    }

    state = {
      ...state,
      ratings: [rating, ...state.ratings],
      transporters: updatedTrans
    };
    persistState();
  },

  markNotificationAsRead: (notifId: string) => {
    state = {
      ...state,
      notifications: state.notifications.map(n => n.id === notifId ? { ...n, read: true } : n)
    };
    persistState();
  },

  markAllNotificationsRead: (userId: string) => {
    state = {
      ...state,
      notifications: state.notifications.map(n => n.recipientId === userId ? { ...n, read: true } : n)
    };
    persistState();
  },

  resetToDefaults: () => {
    localStorage.removeItem(STORAGE_KEY);
    state = loadInitialState();
    persistState();
  }
};
