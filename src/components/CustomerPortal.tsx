import React, { useState } from 'react';
import { 
  Package, 
  PlusCircle, 
  Truck, 
  MapPin, 
  Clock, 
  IndianRupee, 
  CheckCircle2, 
  AlertCircle, 
  Star, 
  Navigation, 
  XCircle, 
  ChevronRight,
  ShieldCheck,
  Calendar,
  Sparkles,
  Phone,
  ArrowRight,
  Trash2,
  Warehouse,
  Search,
  Download,
  CreditCard,
  LifeBuoy,
  Tag,
  Bookmark,
  Snowflake,
  Gauge,
  Mic,
  Printer,
  TrendingUp,
  X
} from 'lucide-react';
import { 
  AppUser, 
  DeliveryRequest, 
  PackageCategory, 
  VehicleType, 
  DeliveryType, 
  PackageItem, 
  PickupDropPoint, 
  AIDeliveryPlanResult,
  AppLanguage,
  CropType,
  PackagingType,
  QuantityUnit,
  ScheduleType,
  TimeSlot,
  SavedAddress
} from '../types';
import { appStore } from '../services/store';
import { 
  MAHARASHTRA_DISTRICTS, 
  PACKAGE_CATEGORIES, 
  VEHICLE_TYPES,
  PRODUCE_CROPS,
  PACKAGING_OPTIONS,
  TIME_SLOT_OPTIONS,
  getDistrictName,
  getTalukaName,
  findDistrict,
  findTaluka,
  getHubName,
  getCropName,
  getPackagingName,
  getVehicleName,
  getTimeSlotName
} from '../data/maharashtra-locations';
import { calculateDistanceKm } from '../utils/geo';
import { getTranslation } from '../utils/i18n';
import { localAddressBook } from '../utils/localAddressBook';
import { PickupDropPointsModal } from './PickupDropPointsModal';
import { AIDeliveryPlannerModal } from './AIDeliveryPlannerModal';
import { GoogleMapsGroundingModal } from './GoogleMapsGroundingModal';
import { PaymentModal } from './PaymentModal';
import { RatingModal } from './RatingModal';
import { SupportSystemModal } from './SupportSystemModal';
import { VehicleComparisonModal } from './VehicleComparisonModal';
import { BookingConfirmationModal } from './BookingConfirmationModal';
import { MarketIntelligenceModal } from './MarketIntelligenceModal';
import { startSpeechRecognition } from '../utils/voiceInput';
import { toast } from '../utils/toast';
import { EmptyState, ShipmentCardSkeleton } from './Skeleton';

interface CustomerPortalProps {
  currentUser: AppUser;
  language: AppLanguage;
  onOpenTracking: (delivery: DeliveryRequest) => void;
}

export const CustomerPortal: React.FC<CustomerPortalProps> = ({ 
  currentUser, 
  language, 
  onOpenTracking 
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'active' | 'history' | 'track'>('create');
  
  // Delivery Wizard Form State
  const [wizardStep, setWizardStep] = useState<number>(1);

  // Address Book state
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>(() => localAddressBook.getAddresses());

  // Step 1: Locations (stores ID as value to prevent resets on language switch)
  const [pickupDistrict, setPickupDistrict] = useState<string>('pune');
  const [pickupTaluka, setPickupTaluka] = useState<string>('indapur');
  const [pickupVillage, setPickupVillage] = useState<string>('Bhigwan');
  const [pickupAddress, setPickupAddress] = useState<string>('Near APMC Sub-Yard');
  const [pickupContactName, setPickupContactName] = useState<string>(currentUser.name);
  const [pickupContactPhone, setPickupContactPhone] = useState<string>(currentUser.phone);
  const [pickupHubName, setPickupHubName] = useState<string>('hub_pune_02');

  const [deliveryDistrict, setDeliveryDistrict] = useState<string>('pune');
  const [deliveryTaluka, setDeliveryTaluka] = useState<string>('haveli');
  const [deliveryVillage, setDeliveryVillage] = useState<string>('Gultekdi Market Yard');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('Fruit & Vegetable Shed 4');
  const [deliveryContactName, setDeliveryContactName] = useState<string>('Wholesale Buyer Shinde');
  const [deliveryContactPhone, setDeliveryContactPhone] = useState<string>('+91 98221 55667');
  const [deliveryHubName, setDeliveryHubName] = useState<string>('hub_pune_03');

  // Step 2: Produce & Load Details
  const [cropType, setCropType] = useState<CropType>('onion');
  const [quantityValue, setQuantityValue] = useState<number>(35);
  const [quantityUnit, setQuantityUnit] = useState<QuantityUnit>('quintal');
  const [packagingType, setPackagingType] = useState<PackagingType>('gunny_bags');
  const [isPerishable, setIsPerishable] = useState<boolean>(false);
  const [loadingLabor, setLoadingLabor] = useState<boolean>(true);
  const [isRefrigeratedRequired, setIsRefrigeratedRequired] = useState<boolean>(false);
  const [generalNotes, setGeneralNotes] = useState<string>('Keep ventilated and covered with green tarp.');

  // Step 3: Vehicle & Schedule
  const [preferredVehicleType, setPreferredVehicleType] = useState<VehicleType>('TATA_ACE_PICKUP');
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('STANDARD');
  const [scheduleType, setScheduleType] = useState<ScheduleType>('IMMEDIATE');
  const [preferredDate, setPreferredDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('EARLY_MORNING');

  // Step 4: Transporter selection
  const [selectedTransporterId, setSelectedTransporterId] = useState<string | null>(null);

  // Modals state
  const [isHubModalOpen, setIsHubModalOpen] = useState(false);
  const [hubTargetMode, setHubTargetMode] = useState<'pickup' | 'delivery' | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isMapsModalOpen, setIsMapsModalOpen] = useState(false);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [paymentDelivery, setPaymentDelivery] = useState<DeliveryRequest | null>(null);
  const [ratingDelivery, setRatingDelivery] = useState<DeliveryRequest | null>(null);
  const [supportDelivery, setSupportDelivery] = useState<DeliveryRequest | null>(null);
  const [isMarketIntelOpen, setIsMarketIntelOpen] = useState(false);
  const [isListeningPickup, setIsListeningPickup] = useState(false);
  const [isListeningDelivery, setIsListeningDelivery] = useState(false);
  const [invoiceModalDelivery, setInvoiceModalDelivery] = useState<DeliveryRequest | null>(null);

  // Order History & Tracking Search state
  const [historySearch, setHistorySearch] = useState('');
  const [historyStatusFilter, setHistoryStatusFilter] = useState('ALL');
  const [trackSearchQuery, setTrackSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [activeStatusFilter, setActiveStatusFilter] = useState('ALL');

  const state = appStore.getState();
  const myDeliveries = state.deliveries.filter(d => d.customerId === currentUser.uid);
  const activeDeliveries = myDeliveries.filter(d => ['REQUESTED', 'ACCEPTED', 'PICKUP_PENDING', 'PICKED_UP', 'IN_TRANSIT'].includes(d.status));
  const completedDeliveries = myDeliveries.filter(d => ['DELIVERED', 'CANCELLED', 'REJECTED'].includes(d.status));

  const filteredActiveDeliveries = activeDeliveries.filter(del => {
    const matchesStatus = activeStatusFilter === 'ALL' || del.status === activeStatusFilter;
    const matchesSearch = 
      del.requestId.toLowerCase().includes(activeSearch.toLowerCase()) ||
      del.packageDetails.title.toLowerCase().includes(activeSearch.toLowerCase()) ||
      del.pickupLocation.district.toLowerCase().includes(activeSearch.toLowerCase()) ||
      del.deliveryLocation.district.toLowerCase().includes(activeSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Consignment aggregated weight
  const totalConsignmentWeightKg = quantityUnit === 'tonne' 
    ? quantityValue * 1000 
    : quantityUnit === 'quintal' 
    ? quantityValue * 100 
    : Math.max(1, quantityValue);

  const totalPackageCount = Math.max(1, Math.round(
    packagingType === 'plastic_crates' ? totalConsignmentWeightKg / 22 :
    packagingType === 'wooden_boxes' ? totalConsignmentWeightKg / 15 :
    packagingType === 'corrugated_cartons' ? totalConsignmentWeightKg / 10 :
    totalConsignmentWeightKg / 50
  ));

  // Dynamic pricing calculation
  const pDistObj = findDistrict(pickupDistrict);
  const dDistObj = findDistrict(deliveryDistrict);

  const estimatedDistanceKm = Math.max(15, calculateDistanceKm(
    { latitude: pDistObj.lat, longitude: pDistObj.lng },
    { latitude: dDistObj.lat, longitude: dDistObj.lng }
  ));

  const vehOption = VEHICLE_TYPES.find(v => v.id === preferredVehicleType) || VEHICLE_TYPES[1];

  const baseFare = 120;
  const distanceCharge = Math.round(estimatedDistanceKm * (vehOption.ratePerKm || 15));
  const weightCharge = Math.round(Math.max(0, totalConsignmentWeightKg - 50) * 0.95);
  const loadingCharge = loadingLabor ? 180 : 0;
  const refrigerationSurcharge = (preferredVehicleType === 'REFRIGERATED_TRUCK' || isRefrigeratedRequired || isPerishable) ? 350 : 0;
  const priorityCharge = deliveryType === 'EXPRESS' ? Math.round((baseFare + distanceCharge) * 0.35) : 0;
  const preTax = (baseFare + distanceCharge + weightCharge) * (vehOption.multiplier * 0.82) + loadingCharge + refrigerationSurcharge + priorityCharge;
  const gstTax = Math.round(preTax * 0.05);
  const totalEstimatedPrice = Math.max(250, Math.round(preTax + gstTax));
  const estimatedEtaHours = Math.max(1, Math.round((estimatedDistanceKm / 42) * 10) / 10);

  // Hub selection handler
  const handleSelectHub = (hub: PickupDropPoint, target: 'pickup' | 'delivery') => {
    const matchedDist = findDistrict(hub.district);
    const matchedTaluka = findTaluka(matchedDist.id, hub.taluka);
    const talukaId = matchedTaluka ? matchedTaluka.id : (matchedDist.talukaItems[0]?.id || 'baramati');

    if (target === 'pickup') {
      setPickupDistrict(matchedDist.id);
      setPickupTaluka(talukaId);
      setPickupVillage(hub.villageOrCity);
      setPickupAddress(hub.address);
      setPickupHubName(hub.id || hub.name);
    } else {
      setDeliveryDistrict(matchedDist.id);
      setDeliveryTaluka(talukaId);
      setDeliveryVillage(hub.villageOrCity);
      setDeliveryAddress(hub.address);
      setDeliveryHubName(hub.id || hub.name);
    }
  };

  // Apply AI Plan to wizard form
  const handleApplyAiPlan = (plan: AIDeliveryPlanResult, promptText: string) => {
    if (plan.vehicleRecommended && VEHICLE_TYPES.some(v => v.id === plan.vehicleRecommended)) {
      setPreferredVehicleType(plan.vehicleRecommended as VehicleType);
    }
    setGeneralNotes(`AI Logistics Note: ${plan.suggestedOption}. ${plan.suggestedRoute}`);
    if (plan.suggestedPickupPoint) {
      setPickupAddress(plan.suggestedPickupPoint);
    }
    setWizardStep(2);
  };

  // Available matching transporters in the area
  const matchingTransporters = state.transporters.map(trans => {
    const user = state.users.find(u => u.uid === trans.userId);
    const vehicle = state.vehicles.find(v => v.transporterId === trans.userId);
    const coversPickup = trans.serviceDistricts.some(sd => 
      sd.toLowerCase() === pickupDistrict.toLowerCase() ||
      findDistrict(sd).id === pDistObj.id
    );
    const capacityOk = (vehicle?.capacityKg || 1000) >= totalConsignmentWeightKg;
    
    let matchScore = 75;
    if (coversPickup) matchScore += 15;
    if (trans.isVerified) matchScore += 5;
    if (capacityOk) matchScore += 5;

    return {
      trans,
      user,
      vehicle,
      matchScore: Math.min(99, matchScore)
    };
  }).filter(item => item.trans.isAvailable);

  const handleSelectSavedAddress = (addr: SavedAddress, target: 'pickup' | 'delivery') => {
    if (target === 'pickup') {
      setPickupDistrict(addr.districtId);
      setPickupTaluka(addr.talukaId);
      setPickupVillage(addr.villageOrCity);
      setPickupAddress(addr.addressLine);
      setPickupContactName(addr.contactName);
      setPickupContactPhone(addr.contactPhone);
      if (addr.hubId) setPickupHubName(addr.hubId);
    } else {
      setDeliveryDistrict(addr.districtId);
      setDeliveryTaluka(addr.talukaId);
      setDeliveryVillage(addr.villageOrCity);
      setDeliveryAddress(addr.addressLine);
      setDeliveryContactName(addr.contactName);
      setDeliveryContactPhone(addr.contactPhone);
      if (addr.hubId) setDeliveryHubName(addr.hubId);
    }
  };

  const handleSaveCurrentAddress = (type: 'pickup' | 'delivery') => {
    const isPickup = type === 'pickup';
    const districtId = isPickup ? pickupDistrict : deliveryDistrict;
    const talukaId = isPickup ? pickupTaluka : deliveryTaluka;
    const villageOrCity = isPickup ? pickupVillage : deliveryVillage;
    const addressLine = isPickup ? pickupAddress : deliveryAddress;
    const contactName = isPickup ? pickupContactName : deliveryContactName;
    const contactPhone = isPickup ? pickupContactPhone : deliveryContactPhone;
    const hubId = isPickup ? pickupHubName : deliveryHubName;

    const label = `${villageOrCity} (${getDistrictName(districtId, language)})`;
    localAddressBook.saveAddress({
      label,
      type,
      districtId,
      talukaId,
      villageOrCity,
      addressLine,
      contactName,
      contactPhone,
      hubId
    });
    setSavedAddresses(localAddressBook.getAddresses());
    toast.success(`Address "${label}" saved to frequent locations!`, 'Address Saved');
  };

  const handleVoiceInput = (target: 'pickup' | 'delivery') => {
    if (target === 'pickup') {
      setIsListeningPickup(true);
      startSpeechRecognition(
        language,
        (text) => {
          setPickupAddress(text);
          setIsListeningPickup(false);
        },
        () => setIsListeningPickup(false),
        () => setIsListeningPickup(false)
      );
    } else {
      setIsListeningDelivery(true);
      startSpeechRecognition(
        language,
        (text) => {
          setDeliveryAddress(text);
          setIsListeningDelivery(false);
        },
        () => setIsListeningDelivery(false),
        () => setIsListeningDelivery(false)
      );
    }
  };

  const handleCreateDelivery = () => {
    const reqId = `MH-LOG-${Math.floor(1000 + Math.random() * 9000)}`;
    const cropMeta = PRODUCE_CROPS.find(c => c.id === cropType);
    const cropLabel = getCropName(cropType, language);

    const newDelivery: DeliveryRequest = {
      id: `req_${Date.now()}`,
      requestId: reqId,
      customerId: currentUser.uid,
      customerName: currentUser.name,
      customerPhone: pickupContactPhone,
      transporterId: selectedTransporterId || null,
      transporterName: selectedTransporterId ? state.users.find(u => u.uid === selectedTransporterId)?.name : undefined,
      deliveryOtp: Math.floor(1000 + Math.random() * 9000).toString(),
      pickupLocation: {
        villageOrCity: pickupVillage,
        taluka: pickupTaluka,
        district: pickupDistrict,
        state: 'Maharashtra',
        addressLine: pickupAddress,
        latitude: pDistObj.lat + (Math.random() - 0.5) * 0.05,
        longitude: pDistObj.lng + (Math.random() - 0.5) * 0.05,
        contactName: pickupContactName,
        contactPhone: pickupContactPhone,
        hubName: pickupHubName
      },
      deliveryLocation: {
        villageOrCity: deliveryVillage,
        taluka: deliveryTaluka,
        district: deliveryDistrict,
        state: 'Maharashtra',
        addressLine: deliveryAddress,
        latitude: dDistObj.lat + (Math.random() - 0.5) * 0.05,
        longitude: dDistObj.lng + (Math.random() - 0.5) * 0.05,
        contactName: deliveryContactName,
        contactPhone: deliveryContactPhone,
        hubName: deliveryHubName
      },
      packageDetails: {
        title: `${cropLabel} (${quantityValue} ${quantityUnit})`,
        description: generalNotes,
        category: 'AGRICULTURAL_PRODUCE',
        weightKg: Number(totalConsignmentWeightKg),
        isPerishable: isPerishable || cropMeta?.isPerishable,
        isFragile: packagingType === 'wooden_boxes' || packagingType === 'corrugated_cartons'
      },
      cropType,
      packagingType,
      quantityValue,
      quantityUnit,
      scheduleType,
      timeSlot,
      loadingLaborRequired: loadingLabor,
      isRefrigeratedRequired: isRefrigeratedRequired || preferredVehicleType === 'REFRIGERATED_TRUCK',
      totalWeightKg: totalConsignmentWeightKg,
      totalPackageCount,
      preferredDate,
      deliveryType,
      preferredVehicleType,
      pricingBreakdown: {
        distanceKm: estimatedDistanceKm,
        baseFare,
        distanceCharge,
        weightCharge,
        vehicleMultiplier: vehOption.multiplier,
        priorityCharge,
        perishableSurcharge: refrigerationSurcharge,
        loadingCharge,
        refrigerationSurcharge,
        taxGst: gstTax,
        totalEstimatedPrice
      },
      estimatedPrice: totalEstimatedPrice,
      finalPrice: totalEstimatedPrice,
      paymentStatus: 'PENDING',
      paymentMethod: 'UPI',
      status: 'REQUESTED',
      notes: generalNotes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    appStore.addDelivery(newDelivery);

    if (selectedTransporterId) {
      appStore.updateDeliveryStatus(newDelivery.id, 'ACCEPTED', 'Assigned directly to selected transporter', selectedTransporterId);
    } else {
      setTimeout(() => {
        const availableTrans = state.transporters[0];
        if (availableTrans) {
          appStore.updateDeliveryStatus(newDelivery.id, 'ACCEPTED', 'Driver assigned & vehicle MH-12-RN-4821 dispatched', availableTrans.userId);
        }
      }, 3500);
    }

    toast.success(`Consignment ${reqId} confirmed! Dispatched to Maharashtra fleet network.`, 'Booking Confirmed');
    setIsConfirmationModalOpen(false);
    setWizardStep(1);
    setActiveTab('active');
  };

  const handleAdvanceStatus = (deliveryId: string, nextStatus: DeliveryRequest['status']) => {
    let note = '';
    if (nextStatus === 'ACCEPTED') note = 'Driver assigned (Tukaram Shinde - MH-12-RN-4821)';
    if (nextStatus === 'PICKED_UP') note = 'Consignment loaded at farm gate & tarp secured';
    if (nextStatus === 'IN_TRANSIT') note = 'Truck on Pune-Solapur Highway (Near Shirur Toll)';
    if (nextStatus === 'DELIVERED') note = 'Delivered at APMC Yard & OTP Verified';
    appStore.updateDeliveryStatus(deliveryId, nextStatus, note, currentUser.uid);
    toast.info(`Consignment moved to stage: ${nextStatus.replace(/_/g, ' ')}`, 'Status Updated');
  };

  const handleCancelDelivery = (deliveryId: string) => {
    if (window.confirm('Are you sure you want to cancel this delivery request?')) {
      appStore.updateDeliveryStatus(deliveryId, 'CANCELLED', 'Cancelled by customer', currentUser.uid);
      toast.info('Delivery request has been cancelled.', 'Order Cancelled');
    }
  };

  // CSV export for history
  const handleExportCsv = () => {
    const headers = ['Request ID', 'Title', 'Pickup', 'Destination', 'Weight (kg)', 'Status', 'Fare (INR)', 'Date'];
    const rows = completedDeliveries.map(d => [
      d.requestId,
      `"${d.packageDetails.title.replace(/"/g, '""')}"`,
      `"${d.pickupLocation.villageOrCity}, ${d.pickupLocation.district}"`,
      `"${d.deliveryLocation.villageOrCity}, ${d.deliveryLocation.district}"`,
      d.packageDetails.weightKg,
      d.status,
      d.finalPrice || d.estimatedPrice,
      new Date(d.createdAt).toLocaleDateString()
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `LastMileConnect_Orders_${currentUser.name.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredHistory = completedDeliveries.filter(d => {
    const matchesStatus = historyStatusFilter === 'ALL' || d.status === historyStatusFilter;
    const matchesSearch = 
      d.requestId.toLowerCase().includes(historySearch.toLowerCase()) ||
      d.packageDetails.title.toLowerCase().includes(historySearch.toLowerCase()) ||
      d.pickupLocation.district.toLowerCase().includes(historySearch.toLowerCase()) ||
      d.deliveryLocation.district.toLowerCase().includes(historySearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner with Quick Actions */}
      <div className="bg-gradient-banner-peach border border-warm rounded-3xl p-6 sm:p-8 text-warm shadow-warm flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-warm-primary text-xs font-bold uppercase tracking-wider mb-1.5">
            <Sparkles className="w-4 h-4 text-warm-primary animate-pulse" />
            <span>Rural Maharashtra Agro & Small Business Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-warm">
            Welcome, {currentUser.name}
          </h1>
          <p className="text-xs sm:text-sm text-warm-muted mt-1 max-w-xl">
            Book consolidated farm shipments, discover verified APMC pickup hubs, and track highway transit with live GPS.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setIsMapsModalOpen(true)}
            className="px-4 py-2.5 bg-warm-surface hover:bg-warm-surface-3 border border-warm rounded-xl text-xs font-bold text-warm transition-all flex items-center gap-2 shadow-warm-sm"
          >
            <MapPin className="w-4 h-4 text-warm-primary" />
            <span>{language === 'mr' ? 'Google Maps लाइव्ह' : language === 'hi' ? 'गूगल मैप्स लाइव' : 'Google Maps Live'}</span>
          </button>

          <button
            onClick={() => setIsAiModalOpen(true)}
            className="px-4 py-2.5 btn-brand-primary rounded-xl text-xs font-bold transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#FFFFFF]" />
            {getTranslation(language, 'aiPlanner', 'AI Delivery Planner')}
          </button>
          
          <button
            onClick={() => {
              setHubTargetMode(null);
              setIsHubModalOpen(true);
            }}
            className="px-4 py-2.5 bg-warm-surface hover:bg-warm-surface-3 border border-[var(--btn-bg)] rounded-xl text-xs font-bold text-warm transition-all flex items-center gap-2 shadow-warm-sm"
          >
            <Warehouse className="w-4 h-4 text-warm-primary" />
            {getTranslation(language, 'nearbyHubs', 'Nearby Collection Hubs')}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-warm gap-4 text-sm font-semibold overflow-x-auto">
        <button
          onClick={() => setActiveTab('create')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'create'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <PlusCircle className={`w-4 h-4 ${activeTab === 'create' ? 'text-warm-primary' : ''}`} />
          {getTranslation(language, 'tabBookDelivery', 'Book New Delivery')}
        </button>

        <button
          onClick={() => setActiveTab('active')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'active'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Clock className={`w-4 h-4 ${activeTab === 'active' ? 'text-warm-primary' : ''}`} />
          {getTranslation(language, 'tabActiveShipments', 'Active Shipments')} ({activeDeliveries.length})
        </button>

        <button
          onClick={() => setActiveTab('track')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'track'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Search className={`w-4 h-4 ${activeTab === 'track' ? 'text-warm-primary' : ''}`} />
          {language === 'mr' ? 'नोंदणी ट्रॅक करा (ID / फोन)' : language === 'hi' ? 'बुकिंग ट्रैक करें (ID / फोन)' : 'Track by ID / Phone'}
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'history'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Package className={`w-4 h-4 ${activeTab === 'history' ? 'text-warm-primary' : ''}`} />
          {getTranslation(language, 'tabOrderHistory', 'Order History')} ({completedDeliveries.length})
        </button>
      </div>

      {/* Tab 1: Book New Delivery Wizard */}
      {activeTab === 'create' && (
        <div className="bg-warm-surface rounded-2xl border border-warm shadow-warm-sm p-6 space-y-6">
          
          {/* Step Indicator */}
          <div className="flex items-center justify-between border-b border-warm pb-4">
            {[
              { num: 1, label: getTranslation(language, 'step1Title', 'Route & Locations') },
              { num: 2, label: getTranslation(language, 'step2Title', 'Cargo & Packages') },
              { num: 3, label: getTranslation(language, 'step3Title', 'Vehicle & Pricing') },
              { num: 4, label: getTranslation(language, 'step4Title', 'Transporter Matching') }
            ].map(step => (
              <div key={step.num} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  wizardStep === step.num
                    ? 'bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm'
                    : wizardStep > step.num
                    ? 'bg-[var(--accent-primary)] text-[#315B63]'
                    : 'bg-warm-surface-2 text-warm-muted border border-warm'
                }`}>
                  {wizardStep > step.num ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                </div>
                <span className={`text-xs font-semibold hidden md:inline ${
                  wizardStep === step.num ? 'text-warm font-bold' : 'text-warm-muted'
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>

          {/* STEP 1: ROUTE & LOCATIONS */}
          {wizardStep === 1 && (
            <div className="space-y-6">
              
              {/* Frequent Address Book Bar for 1-Tap Rebooking */}
              <div className="bg-warm-surface-2 p-4 rounded-2xl border border-warm space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-warm">
                  <span className="flex items-center gap-1.5">
                    <Bookmark className="w-4 h-4 text-warm-primary" />
                    {language === 'mr' ? 'जतन केलेले पत्ते (१-क्लिक भरा)' : language === 'hi' ? 'सहेजे गए पते (1-क्लिक में भरें)' : 'Frequent Addresses & Mandis (1-Tap Rebooking)'}
                  </span>
                  <span className="text-[11px] text-warm-muted font-normal">
                    {savedAddresses.length} saved locations
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {savedAddresses.map(addr => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => handleSelectSavedAddress(addr, addr.type)}
                      className="px-3 py-1.5 rounded-xl border border-warm bg-warm-surface hover:border-warm-primary hover:bg-warm-surface-3 text-[11px] font-medium text-warm transition-all flex items-center gap-1.5 shadow-2xs"
                    >
                      <span className={`w-2 h-2 rounded-full ${addr.type === 'pickup' ? 'bg-[var(--btn-bg)]' : 'bg-[var(--accent-primary)]'}`} />
                      <span>{addr.label}</span>
                      <span className="text-[9px] uppercase px-1 py-0.2 rounded bg-warm-surface-2 font-bold text-warm-muted">
                        {addr.type}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Pickup Hub Button Banner */}
              <div className="flex justify-between items-center bg-warm-surface-3/60 p-3.5 rounded-xl border border-warm">
                <div className="text-xs text-warm font-medium flex items-center gap-2">
                  <Warehouse className="w-4 h-4 text-warm-primary" />
                  <span>{getTranslation(language, 'booking.hubBanner', 'Choose from verified APMC Mandis, Gram Panchayat Hubs or Cold Storages across Maharashtra')}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setHubTargetMode('pickup');
                    setIsHubModalOpen(true);
                  }}
                  className="px-3.5 py-2 btn-brand-primary rounded-xl text-xs font-bold shrink-0"
                >
                  {getTranslation(language, 'booking.selectHubPoint', 'Select Hub Point')}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Pickup Location Card */}
                <div className="p-5 rounded-2xl border border-warm bg-warm-surface-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-warm flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-warm-primary" />
                      {getTranslation(language, 'booking.pickupOriginLocation', 'Pickup Origin Location')}
                    </h3>
                    <div className="flex items-center gap-2">
                      {pickupHubName && (
                        <span className="text-[10px] bg-warm-surface text-warm border border-warm px-2 py-0.5 rounded-md font-semibold">
                          {getTranslation(language, 'booking.hubBadge', 'Hub: {name}', { name: getHubName(pickupHubName, language) })}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleSaveCurrentAddress('pickup')}
                        className="text-[10px] text-warm-primary hover:underline font-bold flex items-center gap-0.5"
                        title="Save this pickup address for 1-tap rebooking"
                      >
                        <Bookmark className="w-3 h-3" /> Save
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.district', 'District')}
                      </label>
                      <select
                        value={pickupDistrict}
                        onChange={e => {
                          const selectedId = e.target.value;
                          setPickupDistrict(selectedId);
                          const dObj = findDistrict(selectedId);
                          if (dObj && dObj.talukaItems.length > 0) {
                            setPickupTaluka(dObj.talukaItems[0].id);
                          }
                        }}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm text-warm rounded-lg focus:ring-2 focus:ring-[var(--btn-bg)] focus:outline-hidden font-medium"
                      >
                        {MAHARASHTRA_DISTRICTS.map(d => (
                          <option key={d.id} value={d.id}>
                            {d.names[language] || d.names.en || d.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.taluka', 'Taluka')}
                      </label>
                      <select
                        value={pickupTaluka}
                        onChange={e => setPickupTaluka(e.target.value)}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm text-warm rounded-lg focus:ring-2 focus:ring-[var(--btn-bg)] focus:outline-hidden font-medium"
                      >
                        {pDistObj.talukaItems.map(t => (
                          <option key={t.id} value={t.id}>
                            {t.names[language] || t.names.en || t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warm-muted mb-1">
                      {getTranslation(language, 'booking.villageOrTown', 'Village / Town')}
                    </label>
                    <input
                      type="text"
                      value={pickupVillage}
                      onChange={e => setPickupVillage(e.target.value)}
                      placeholder={getTranslation(language, 'booking.placeholderVillage', 'e.g. Bhigwan / Farm Gate')}
                      className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm text-warm rounded-lg focus:ring-2 focus:ring-[var(--btn-bg)] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-medium text-warm-muted">
                        {getTranslation(language, 'booking.specificAddress', 'Specific Address / Landmark')}
                      </label>
                      <button
                        type="button"
                        onClick={() => handleVoiceInput('pickup')}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 transition-all ${
                          isListeningPickup
                            ? 'badge-sos animate-pulse'
                            : 'bg-warm-surface border border-warm text-warm hover:bg-warm-surface-3'
                        }`}
                        title="Voice Input (Speech Recognition in Marathi / Hindi / English)"
                      >
                        <Mic className="w-3 h-3 text-warm-primary" />
                        <span>{isListeningPickup ? 'Listening...' : 'Voice Speak'}</span>
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={pickupAddress}
                        onChange={e => setPickupAddress(e.target.value)}
                        placeholder={getTranslation(language, 'booking.placeholderNearSubYard', 'Near APMC Sub-Yard')}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-lg focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-warm">
                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.contactPerson', 'Contact Person')}
                      </label>
                      <input
                        type="text"
                        value={pickupContactName}
                        onChange={e => setPickupContactName(e.target.value)}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-lg focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.phoneNumber', 'Phone Number')}
                      </label>
                      <input
                        type="tel"
                        value={pickupContactPhone}
                        onChange={e => setPickupContactPhone(e.target.value)}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-lg focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Location Card */}
                <div className="p-5 rounded-2xl border border-warm bg-warm-surface-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-warm flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-warm-primary" />
                      {getTranslation(language, 'booking.destinationDropPoint', 'Destination Drop Point')}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setHubTargetMode('delivery');
                          setIsHubModalOpen(true);
                        }}
                        className="px-2.5 py-1 btn-brand-primary rounded-lg text-xs font-bold"
                      >
                        {getTranslation(language, 'booking.pickHub', 'Pick Hub')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveCurrentAddress('delivery')}
                        className="text-[10px] text-warm-primary hover:underline font-bold flex items-center gap-0.5"
                        title="Save this destination for 1-tap rebooking"
                      >
                        <Bookmark className="w-3 h-3" /> Save
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.district', 'District')}
                      </label>
                      <select
                        value={deliveryDistrict}
                        onChange={e => {
                          const selectedId = e.target.value;
                          setDeliveryDistrict(selectedId);
                          const dObj = findDistrict(selectedId);
                          if (dObj && dObj.talukaItems.length > 0) {
                            setDeliveryTaluka(dObj.talukaItems[0].id);
                          }
                        }}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm text-warm rounded-lg focus:ring-2 focus:ring-[var(--btn-bg)] focus:outline-hidden font-medium"
                      >
                        {MAHARASHTRA_DISTRICTS.map(d => (
                          <option key={d.id} value={d.id}>
                            {d.names[language] || d.names.en || d.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.taluka', 'Taluka')}
                      </label>
                      <select
                        value={deliveryTaluka}
                        onChange={e => setDeliveryTaluka(e.target.value)}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm text-warm rounded-lg focus:ring-2 focus:ring-[var(--btn-bg)] focus:outline-hidden font-medium"
                      >
                        {dDistObj.talukaItems.map(t => (
                          <option key={t.id} value={t.id}>
                            {t.names[language] || t.names.en || t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warm-muted mb-1">
                      {getTranslation(language, 'booking.cityOrTerminal', 'City / Terminal')}
                    </label>
                    <input
                      type="text"
                      value={deliveryVillage}
                      onChange={e => setDeliveryVillage(e.target.value)}
                      placeholder={getTranslation(language, 'booking.placeholderCity', 'e.g. Pune Market Yard')}
                      className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm text-warm rounded-lg focus:ring-2 focus:ring-[var(--btn-bg)] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-medium text-warm-muted">
                        {getTranslation(language, 'booking.deliveryAddress', 'Delivery Address / Shop / Gate')}
                      </label>
                      <button
                        type="button"
                        onClick={() => handleVoiceInput('delivery')}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 transition-all ${
                          isListeningDelivery
                            ? 'badge-sos animate-pulse'
                            : 'bg-warm-surface border border-warm text-warm hover:bg-warm-surface-3'
                        }`}
                        title="Voice Input (Speech Recognition in Marathi / Hindi / English)"
                      >
                        <Mic className="w-3 h-3 text-warm-primary" />
                        <span>{isListeningDelivery ? 'Listening...' : 'Voice Speak'}</span>
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={deliveryAddress}
                        onChange={e => setDeliveryAddress(e.target.value)}
                        placeholder={getTranslation(language, 'booking.placeholderFruitShed', 'Fruit & Vegetable Shed 4')}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-lg focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-warm">
                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.recipientName', 'Recipient Name')}
                      </label>
                      <input
                        type="text"
                        value={deliveryContactName}
                        onChange={e => setDeliveryContactName(e.target.value)}
                        placeholder={getTranslation(language, 'booking.placeholderWholesaleBuyer', 'Wholesale Buyer Shinde')}
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-lg focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-warm-muted mb-1">
                        {getTranslation(language, 'booking.recipientPhone', 'Recipient Phone')}
                      </label>
                      <input
                        type="tel"
                        value={deliveryContactPhone}
                        onChange={e => setDeliveryContactPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-lg focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Distance Callout */}
              <div className="bg-warm-surface-2 p-4 rounded-xl border border-warm flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-warm-primary" />
                  <span className="font-semibold text-warm">
                    {getTranslation(language, 'booking.estimatedCorridor', 'Estimated Transit Corridor: {origin} → {destination}', {
                      origin: getDistrictName(pickupDistrict, language),
                      destination: getDistrictName(deliveryDistrict, language)
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-warm-muted">ETA: ~{estimatedEtaHours} hrs</span>
                  <span className="font-mono font-bold text-warm bg-warm-surface px-2.5 py-1 rounded-md border border-warm">
                    {getTranslation(language, 'booking.approxKm', 'Approx. {km} km', { km: estimatedDistanceKm.toString() })}
                  </span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setWizardStep(2)}
                  className="px-6 py-2.5 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  {getTranslation(language, 'booking.continueToCargo', 'Continue to Produce & Cargo Details')} <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 2: PRODUCE & LOAD DETAILS */}
          {wizardStep === 2 && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-2 border-b border-warm">
                <div>
                  <h3 className="text-sm font-bold text-warm flex items-center gap-2">
                    <Package className="w-4 h-4 text-warm-primary" />
                    <span>{language === 'mr' ? 'शेतीमाल व पॅकेजिंग माहिती' : language === 'hi' ? 'कृषि उपज एवं पैकेजिंग विवरण' : 'Produce & Packaging Specifications'}</span>
                  </h3>
                  <p className="text-xs text-warm-muted mt-0.5">
                    {language === 'mr' 
                      ? 'कांदा, टोमॅटो, द्राक्षे किंवा इतर मालाचा प्रकार, वजन व पॅकेजिंग निवडा' 
                      : language === 'hi' 
                      ? 'प्याज, टमाटर, अंगूर या अन्य फसल का प्रकार, वजन एवं पैकेजिंग चुनें' 
                      : 'Select crop type, quantity, packaging mode, and handling requirements'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsMarketIntelOpen(true)}
                    className="px-3 py-1.5 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                    title="Inspect today's APMC mandi auction trends and calculate net profit difference"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{language === 'mr' ? 'बाजार भाव व नफा कल' : language === 'hi' ? 'मंडी भाव व लाभ विश्लेषण' : 'Check Mandi Rates & AI Arbitrage'}</span>
                  </button>
                  <span className="text-xs font-mono font-bold text-warm bg-warm-surface-2 px-2.5 py-1.5 rounded-xl border border-warm">
                    {totalConsignmentWeightKg} kg ({(totalConsignmentWeightKg / 100).toFixed(1)} Qtl)
                  </span>
                </div>
              </div>

              {/* Crop Selector Grid */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-warm">
                  {language === 'mr' ? '१. शेतीमालाचा प्रकार निवडा (Crop Type):' : language === 'hi' ? '१. फसल का प्रकार चुनें (Crop Type):' : '1. Select Farm Crop Type:'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                  {PRODUCE_CROPS.map(crop => {
                    const isSelected = cropType === crop.id;
                    return (
                      <button
                        key={crop.id}
                        type="button"
                        onClick={() => {
                          setCropType(crop.id);
                          setIsPerishable(crop.isPerishable);
                          setPackagingType(crop.recommendedPackaging);
                        }}
                        className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                          isSelected
                            ? 'border-[var(--btn-bg)] bg-warm-surface-3/60 ring-2 ring-[var(--accent-primary)] shadow-warm-sm'
                            : 'border-warm bg-warm-surface hover:bg-warm-surface-2'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-2xl">{crop.emoji}</span>
                          {crop.isPerishable && (
                            <span className="text-[9px] badge-pending px-1 py-0.2 rounded font-semibold">
                              Perishable
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-warm leading-tight">
                          {crop.names[language] || crop.names.en}
                        </div>
                        <div className="text-[10px] text-warm-muted mt-1">
                          Avg: ₹{crop.typicalQuintalPriceInr}/Qtl
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Input + Unit Switcher */}
              <div className="p-4 rounded-2xl border border-warm bg-warm-surface-2 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-warm">
                    {language === 'mr' ? '२. शेतीमालाचे प्रमाण व वजन (Quantity & Weight):' : language === 'hi' ? '२. उपज की मात्रा एवं वजन (Quantity & Weight):' : '2. Produce Quantity & Weight:'}
                  </label>
                  <span className="text-[11px] text-warm-muted">
                    Equivalent: <strong className="text-warm">{totalConsignmentWeightKg} kg</strong> (~{totalPackageCount} units)
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                  <div className="relative flex-1">
                    <input
                      type="number"
                      min={1}
                      max={15000}
                      value={quantityValue}
                      onChange={e => setQuantityValue(Math.max(1, Number(e.target.value)))}
                      className="w-full text-base font-extrabold font-mono px-4 py-2.5 bg-warm-surface border border-warm text-warm rounded-xl focus:ring-2 focus:ring-[var(--btn-bg)] focus:outline-hidden"
                    />
                  </div>

                  {/* Unit Switcher */}
                  <div className="flex bg-warm-surface-3 p-1 rounded-xl gap-1 shrink-0 border border-warm">
                    {(['kg', 'quintal', 'tonne'] as QuantityUnit[]).map(unit => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => setQuantityUnit(unit)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                          quantityUnit === unit
                            ? 'bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm'
                            : 'text-warm-muted hover:text-warm'
                        }`}
                      >
                        {unit === 'quintal' 
                          ? (language === 'mr' ? 'क्विंटल (100 kg)' : language === 'hi' ? 'क्विंटल (100 kg)' : 'Quintal (100 kg)')
                          : unit === 'tonne'
                          ? (language === 'mr' ? 'टन (1000 kg)' : language === 'hi' ? 'टन (1000 kg)' : 'Tonne (1000 kg)')
                          : 'Kilogram (kg)'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Add Presets */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                  <span className="text-warm-muted">Quick Select:</span>
                  {[
                    { label: '5 Quintals', val: 5, unit: 'quintal' as QuantityUnit },
                    { label: '15 Quintals', val: 15, unit: 'quintal' as QuantityUnit },
                    { label: '35 Quintals', val: 35, unit: 'quintal' as QuantityUnit },
                    { label: '5 Tonnes', val: 5, unit: 'tonne' as QuantityUnit },
                    { label: '10 Tonnes', val: 10, unit: 'tonne' as QuantityUnit }
                  ].map(preset => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setQuantityValue(preset.val);
                        setQuantityUnit(preset.unit);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-warm-surface border border-warm text-warm hover:border-warm-primary text-[10px] font-semibold"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Packaging Mode Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-warm">
                  {language === 'mr' ? '३. पॅकेजिंग प्रकार निवडा (Packaging Type):' : language === 'hi' ? '३. पैकेजिंग प्रकार चुनें (Packaging Type):' : '3. Select Packaging Mode:'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {PACKAGING_OPTIONS.map(pack => {
                    const isSelected = packagingType === pack.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setPackagingType(pack.id)}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? 'border-[var(--btn-bg)] bg-warm-surface-3/60 ring-2 ring-[var(--accent-primary)] shadow-warm-sm'
                            : 'border-warm bg-warm-surface hover:bg-warm-surface-2'
                        }`}
                      >
                        <div className="text-xl mb-1">{pack.emoji}</div>
                        <div className="text-xs font-bold text-warm leading-tight">
                          {pack.names[language] || pack.names.en}
                        </div>
                        <div className="text-[10px] text-warm-muted mt-1">{pack.capacityWeight}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Perishable & Labor Add-ons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                
                {/* Perishable Alert Card */}
                <div className={`p-4 rounded-2xl border transition-all ${
                  isPerishable 
                    ? 'border-[var(--btn-bg)] bg-warm-surface-3/60' 
                    : 'border-warm bg-warm-surface'
                }`}>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isPerishable}
                      onChange={e => setIsPerishable(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded accent-[var(--btn-bg)]"
                    />
                    <div>
                      <div className="text-xs font-bold text-warm flex items-center gap-1.5">
                        <Snowflake className="w-3.5 h-3.5 text-warm-primary" />
                        <span>{language === 'mr' ? 'नाशवंत शेतीमाल (Perishable Produce)' : language === 'hi' ? 'नाशवान कृषि उपज (Perishable Produce)' : 'Perishable Produce Transit'}</span>
                      </div>
                      <p className="text-[11px] text-warm-muted mt-0.5">
                        {language === 'mr' 
                          ? 'टोमॅटो, द्राक्षे, डाळिंब यांसाठी हवेशीर ताडपत्री अथवा वातानुकूलित गाडी गरजेची असते.' 
                          : language === 'hi' 
                          ? 'टमाटर, अंगूर, अनार के लिए हवादार तिरपाल अथवा रेफ्रिजरेटेड गाड़ी आवश्यक है।' 
                          : 'Requires ventilated tarpaulin or insulated reefer chamber protection.'}
                      </p>
                    </div>
                  </label>
                </div>

                {/* Loading Helper Assistance */}
                <div className={`p-4 rounded-2xl border transition-all ${
                  loadingLabor 
                    ? 'border-[var(--btn-bg)] bg-warm-surface-3/60' 
                    : 'border-warm bg-warm-surface'
                }`}>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={loadingLabor}
                      onChange={e => setLoadingLabor(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded accent-[var(--btn-bg)]"
                    />
                    <div>
                      <div className="text-xs font-bold text-warm flex items-center justify-between">
                        <span>{language === 'mr' ? 'हमाल / मजूर साहाय्य (Loading/Unloading)' : language === 'hi' ? 'हम्माल / मजदूर सहायता (Loading/Unloading)' : 'Loading & Unloading Helper Assistance'}</span>
                        <span className="text-warm-primary font-mono text-[11px] font-bold">+₹180</span>
                      </div>
                      <p className="text-[11px] text-warm-muted mt-0.5">
                        {language === 'mr'
                          ? 'शेत बांधावर भरणे आणि बाजार समितीच्या गाळ्यावर उतरवण्यासाठी मदतनीस हमाल.'
                          : language === 'hi'
                          ? 'खेत में माल चढ़ाने और मंडी के आढ़त पर उतारने हेतु हम्माल सहायता।'
                          : 'Helper will assist with loading at farm gate and unloading at APMC mandi.'}
                      </p>
                    </div>
                  </label>
                </div>

              </div>

              {/* Special instructions */}
              <div>
                <label className="block text-xs font-medium text-warm mb-1">
                  {language === 'mr' ? 'हवामान अथवा मालाची विशेष काळजी सूचना (Handling Notes):' : language === 'hi' ? 'मौसम अथवा माल की विशेष देखभाल निर्देश (Handling Notes):' : 'Special Handling & Weather Care Instructions:'}
                </label>
                <textarea
                  value={generalNotes}
                  onChange={e => setGeneralNotes(e.target.value)}
                  placeholder="e.g. Keep ventilated, cover with heavy green tarp against afternoon heat..."
                  rows={2}
                  className="w-full text-xs p-3 bg-warm-surface border border-warm rounded-xl focus:outline-hidden"
                />
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setWizardStep(1)}
                  className="px-5 py-2.5 btn-terracotta-outline rounded-xl text-xs font-semibold"
                >
                  ← Back to Locations
                </button>
                <button
                  type="button"
                  onClick={() => setWizardStep(3)}
                  className="px-6 py-2.5 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  Continue to Vehicle & Estimates <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: VEHICLE & PRICING */}
          {wizardStep === 3 && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-warm">
                <div>
                  <h3 className="text-sm font-bold text-warm flex items-center gap-2">
                    <Truck className="w-4 h-4 text-warm-primary" />
                    <span>{language === 'mr' ? 'वाहन निवड व तुलना' : language === 'hi' ? 'वाहन चयन एवं तुलना' : 'Vehicle Selection & Side-by-Side Comparison'}</span>
                  </h3>
                  <p className="text-xs text-warm-muted mt-0.5">
                    Consignment load: <strong>{totalConsignmentWeightKg} kg</strong> ({(totalConsignmentWeightKg / 100).toFixed(1)} Qtl) • Corridor: {estimatedDistanceKm} km
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsComparisonModalOpen(true)}
                  className="px-3.5 py-2 btn-terracotta-outline rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 shadow-2xs"
                >
                  <Gauge className="w-3.5 h-3.5 text-warm-primary" />
                  <span>{language === 'mr' ? 'सर्व ६ वाहनांची समोरासमोर तुलना' : language === 'hi' ? 'सभी 6 वाहनों की आमने-सामने तुलना' : 'Compare All 6 Vehicles Side-by-Side'}</span>
                </button>
              </div>

              {/* 6 Vehicle Selection Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {VEHICLE_TYPES.map(veh => {
                  const isSelected = preferredVehicleType === veh.id;
                  const isCapacitySufficient = veh.capacityKg >= totalConsignmentWeightKg;
                  const utilization = Math.min(100, Math.round((totalConsignmentWeightKg / veh.capacityKg) * 100));

                  return (
                    <div
                      key={veh.id}
                      onClick={() => setPreferredVehicleType(veh.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-[var(--btn-bg)] bg-warm-surface-3/60 shadow-warm-sm ring-2 ring-[var(--accent-primary)]'
                          : 'border-warm bg-warm-surface hover:bg-warm-surface-2'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="flex items-center gap-1.5 text-xs font-bold text-warm">
                            {veh.isRefrigerated ? (
                              <Snowflake className="w-4 h-4 text-warm-primary" />
                            ) : (
                              <Truck className={`w-4 h-4 ${isSelected ? 'text-warm-primary' : 'text-warm-muted'}`} />
                            )}
                            {veh.names[language] || veh.names.en}
                          </span>
                          {veh.isRefrigerated && (
                            <span className="text-[9px] badge-pending px-1.5 py-0.2 rounded font-semibold">
                              Cold Chain
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-warm-muted space-y-1 mb-2">
                          <div className="flex justify-between">
                            <span>Payload:</span>
                            <strong className="text-warm">{veh.capacity}</strong>
                          </div>
                          <div className="flex justify-between text-[10px]">
                            <span>Deck:</span>
                            <span className="font-mono text-warm">{veh.dimensions}</span>
                          </div>
                        </div>

                        {/* Capacity Fill Indicator */}
                        <div className="space-y-1 py-1">
                          <div className="flex justify-between text-[10px] font-semibold">
                            <span className="text-warm-muted">Load Fill:</span>
                            <span className={isCapacitySufficient ? 'text-warm-primary' : 'text-warm-danger'}>
                              {utilization}% ({isCapacitySufficient ? 'Fits OK' : 'Overweight!'})
                            </span>
                          </div>
                          <div className="w-full bg-warm-surface-2 h-1.5 rounded-full overflow-hidden border border-warm">
                            <div
                              className={`h-full rounded-full transition-all ${
                                !isCapacitySufficient ? 'bg-[var(--danger)]' : utilization > 85 ? 'bg-[var(--warning)]' : 'bg-[var(--btn-bg)]'
                              }`}
                              style={{ width: `${Math.min(100, utilization)}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-warm flex items-center justify-between mt-2">
                        <span className="text-[11px] text-warm-muted">Rate: ₹{veh.ratePerKm}/km</span>
                        <span className={`text-xs font-bold ${isSelected ? 'text-warm-primary' : 'text-warm-muted'}`}>
                          {isSelected ? '✓ Selected' : 'Select'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dispatch Schedule & Timing */}
              <div className="p-4 rounded-2xl border border-warm bg-warm-surface-2 space-y-3">
                <div className="text-xs font-bold text-warm flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-warm-primary" />
                  <span>{language === 'mr' ? 'पिकअप वेळ व शेड्युल (Pickup Schedule):' : language === 'hi' ? 'पिकअप समय एवं शेड्यूल (Pickup Schedule):' : 'Pickup Schedule & Timing:'}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Immediate vs Scheduled toggle */}
                  <div className="flex bg-warm-surface-3 p-1 rounded-xl gap-1 border border-warm">
                    <button
                      type="button"
                      onClick={() => setScheduleType('IMMEDIATE')}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                        scheduleType === 'IMMEDIATE'
                          ? 'bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm'
                          : 'text-warm-muted hover:text-warm'
                      }`}
                    >
                      ⚡ {language === 'mr' ? 'आता पाठवा (४५ मि.)' : language === 'hi' ? 'तुरंत भेजें (45 मि.)' : 'Book Now (Immediate 45-min)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScheduleType('SCHEDULED')}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                        scheduleType === 'SCHEDULED'
                          ? 'bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm'
                          : 'text-warm-muted hover:text-warm'
                      }`}
                    >
                      📅 {language === 'mr' ? 'वेळ निश्चित करा' : language === 'hi' ? 'तय समय पर भेजें' : 'Schedule for Later'}
                    </button>
                  </div>

                  {/* Date Input */}
                  <div>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={e => setPreferredDate(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-xl font-medium"
                    />
                  </div>

                </div>

                {/* Time Slots Grid (Shown if Scheduled or for reference) */}
                <div className="pt-2">
                  <label className="block text-[11px] font-semibold text-warm-muted mb-1.5">
                    {language === 'mr' ? 'पसंतीची वेळ (Mandi Auction or Harvest Slot):' : language === 'hi' ? 'पसंदीदा समय (मंडी नीलामी अथवा तुड़ाई स्लॉट):' : 'Preferred Mandi Auction or Harvest Time Slot:'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {TIME_SLOT_OPTIONS.map(slot => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          setTimeSlot(slot.id);
                          setScheduleType('SCHEDULED');
                        }}
                        className={`p-2.5 rounded-xl border text-left transition-all text-xs ${
                          timeSlot === slot.id
                            ? 'border-[var(--btn-bg)] bg-warm-surface-3/60 text-warm font-bold ring-1 ring-[var(--btn-bg)]'
                            : 'border-warm bg-warm-surface text-warm hover:bg-warm-surface-2'
                        }`}
                      >
                        <div className="font-semibold leading-tight">{slot.names[language] || slot.names.en}</div>
                        <div className="text-[10px] text-warm-muted font-mono mt-0.5">{slot.timeRange}</div>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Guaranteed Transparent Pricing Breakdown Card */}
              <div className="bg-warm-surface-2 p-5 rounded-2xl border border-warm space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-warm">
                  <h4 className="font-bold text-xs text-warm uppercase tracking-wider flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5 text-warm-primary" />
                    <span>{getTranslation(language, 'pricingSummary', 'Guaranteed Fare Estimate Breakdown')}</span>
                  </h4>
                  <span className="text-xs text-warm-muted font-mono">{estimatedDistanceKm} km corridor route</span>
                </div>

                <div className="text-xs space-y-1.5 text-warm-muted">
                  <div className="flex justify-between">
                    <span>{getTranslation(language, 'baseFare', 'Base Platform & Dispatch Fare')}:</span>
                    <span className="font-mono text-warm">₹{baseFare}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{getTranslation(language, 'distanceCharge', 'Highway Transit Charge')} ({estimatedDistanceKm} km @ ₹{vehOption.ratePerKm}/km):</span>
                    <span className="font-mono text-warm">₹{distanceCharge}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{getTranslation(language, 'weightCharge', 'Weight Charge')} ({totalConsignmentWeightKg} kg):</span>
                    <span className="font-mono text-warm">₹{weightCharge}</span>
                  </div>
                  {loadingLabor && (
                    <div className="flex justify-between text-warm font-semibold">
                      <span>Farm gate loading & unloading helper assistance:</span>
                      <span className="font-mono">+₹{loadingCharge}</span>
                    </div>
                  )}
                  {refrigerationSurcharge > 0 && (
                    <div className="flex justify-between text-warm-primary">
                      <span>Cold-Chain Reefer Cooling Maintenance:</span>
                      <span className="font-mono">+₹{refrigerationSurcharge}</span>
                    </div>
                  )}
                  {deliveryType === 'EXPRESS' && (
                    <div className="flex justify-between text-warm-warning font-semibold">
                      <span>Express Direct Transit:</span>
                      <span className="font-mono">+₹{priorityCharge}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-warm-muted">
                    <span>GST Mandi Logistics Tax (5%):</span>
                    <span className="font-mono">₹{gstTax}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-warm pt-2 border-t border-warm">
                    <span>Total Estimated Freight Fare:</span>
                    <span className="font-mono text-xl text-warm-primary">₹{totalEstimatedPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setWizardStep(2)}
                  className="px-5 py-2.5 btn-terracotta-outline rounded-xl text-xs font-semibold"
                >
                  ← Back to Produce
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsConfirmationModalOpen(true)}
                    className="px-6 py-2.5 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{language === 'mr' ? 'नोंदणी सारांश तपासा व गाडी निश्चित करा' : language === 'hi' ? 'बुकिंग सारांश जांचें एवं गाड़ी कन्फर्म करें' : 'Review & Confirm Booking'}</span>
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* STEP 4: TRANSPORTER MATCHING & FINAL SUBMISSION */}
          {wizardStep === 4 && (
            <div className="space-y-6">
              
              <div>
                <h3 className="text-sm font-bold text-warm flex items-center justify-between">
                  <span>Smart Matching Available Transporters ({matchingTransporters.length} Available)</span>
                  <span className="text-xs text-warm-muted font-normal">Ranked by Proximity, Rating & Vehicle Match</span>
                </h3>
              </div>

              <div className="space-y-3">
                {/* Broadcast to all option */}
                <div
                  onClick={() => setSelectedTransporterId(null)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedTransporterId === null
                      ? 'border-[var(--btn-bg)] bg-warm-surface-3/60 shadow-warm-sm ring-2 ring-[var(--accent-primary)]'
                      : 'border-warm bg-warm-surface hover:bg-warm-surface-2'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--btn-bg)] flex items-center justify-center text-[#FFFFFF] font-bold">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-warm">Broadcast to All Nearby Local Transporters (Recommended)</h4>
                      <p className="text-[11px] text-warm-muted">First available driver in {getDistrictName(pickupDistrict, language)} will accept your trip immediately.</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-warm-primary">Fastest Assignment</span>
                </div>

                {/* Specific driver cards */}
                {matchingTransporters.map(item => {
                  const isSelected = selectedTransporterId === item.trans.userId;
                  return (
                    <div
                      key={item.trans.userId}
                      onClick={() => setSelectedTransporterId(item.trans.userId)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-[var(--btn-bg)] bg-warm-surface-3/60 shadow-warm-sm ring-2 ring-[var(--accent-primary)]'
                          : 'border-warm bg-warm-surface hover:bg-warm-surface-2'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-warm-surface-3 border border-warm flex items-center justify-center font-bold text-warm">
                          {item.user?.name.charAt(0) || 'T'}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-xs text-warm">{item.user?.name}</h4>
                            {item.trans.isVerified && (
                              <span className="text-[10px] badge-delivered px-1.5 py-0.2 rounded font-semibold flex items-center gap-0.5">
                                <ShieldCheck className="w-3 h-3" /> Verified
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-warm-muted flex items-center gap-2 mt-0.5">
                            <span className="flex items-center text-warm font-bold">
                              <Star className="w-3 h-3 fill-[var(--btn-bg)] text-[var(--btn-bg)] mr-0.5" />
                              {item.trans.ratingAverage} ({item.trans.totalRatingsCount} reviews)
                            </span>
                            <span>•</span>
                            <span>{item.vehicle?.model || 'Tata Ace'} ({item.vehicle?.capacityKg} kg)</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-[#FFFFFF] bg-[var(--btn-bg)] px-2.5 py-0.5 rounded-full">
                          {item.matchScore}% Match Score
                        </span>
                        <div className="text-[10px] text-warm-muted mt-1">{item.trans.completedDeliveriesCount} trips completed</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setWizardStep(3)}
                  className="px-5 py-2.5 btn-terracotta-outline rounded-xl text-xs font-semibold"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfirmationModalOpen(true)}
                  className="px-8 py-3 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'mr' ? 'नोंदणी सारांश तपासा व गाडी पाठवा' : language === 'hi' ? 'बुकिंग सारांश जांचें एवं गाड़ी भेजें' : 'Review & Confirm Dispatch'} (₹{totalEstimatedPrice.toLocaleString()})</span>
                </button>
              </div>

            </div>
          )}

        </div>
      )}

      {/* Tab 2: Active Shipments */}
      {activeTab === 'active' && (
        <div className="space-y-4">
          {/* Active Shipments Search & Filter Bar */}
          <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm flex flex-wrap gap-3 items-center justify-between">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-warm-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={activeSearch}
                onChange={e => setActiveSearch(e.target.value)}
                placeholder="Search active loads by ID, crop name, or district..."
                className="w-full pl-9 pr-4 py-2 bg-warm-surface-2 border border-warm rounded-xl text-xs focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={activeStatusFilter}
                onChange={e => setActiveStatusFilter(e.target.value)}
                className="px-3 py-2 bg-warm-surface-2 border border-warm rounded-xl text-xs font-semibold text-warm focus:outline-hidden"
              >
                <option value="ALL">All Active Stages</option>
                <option value="REQUESTED">Requested (Searching Driver)</option>
                <option value="ACCEPTED">Transporter Assigned</option>
                <option value="PICKED_UP">Picked Up</option>
                <option value="IN_TRANSIT">In Transit (Highway)</option>
              </select>
            </div>
          </div>

          {filteredActiveDeliveries.length === 0 ? (
            <EmptyState
              icon={<Truck className="w-7 h-7 text-warm-primary" />}
              title={activeSearch || activeStatusFilter !== 'ALL' ? "No matching active consignments" : "No Active Shipments in Transit"}
              description={activeSearch || activeStatusFilter !== 'ALL' ? "Try adjusting your search query or stage filter." : "You have no active consignments on the road right now. Book a new trip to dispatch produce to APMC mandis."}
              actionLabel={activeSearch || activeStatusFilter !== 'ALL' ? "Reset Filters" : "+ Book Consignment Now"}
              onAction={activeSearch || activeStatusFilter !== 'ALL' ? () => { setActiveSearch(''); setActiveStatusFilter('ALL'); } : () => setActiveTab('create')}
            />
          ) : (
            filteredActiveDeliveries.map(del => {
              const statusStep = del.status === 'DELIVERED' ? 5 : del.status === 'IN_TRANSIT' ? 4 : del.status === 'PICKED_UP' ? 3 : del.status === 'ACCEPTED' ? 2 : 1;
              const whatsAppMsg = encodeURIComponent(
                `*Last Mile Connect - Shipment Update*\nBooking ID: ${del.requestId}\nCrop: ${del.packageDetails.title}\nStatus: ${del.status}\nRoute: ${del.pickupLocation.villageOrCity} -> ${del.deliveryLocation.villageOrCity}\nDelivery OTP: ${del.deliveryOtp || '4821'}\nDriver: ${del.transporterName || 'Assigned Driver'} (${del.transporterPhone || '+91 98221 44556'})`
              );

              return (
                <div key={del.id} className="bg-warm-surface rounded-2xl border border-warm shadow-warm-sm hover:shadow-warm transition-all p-5 space-y-4">
                  
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-warm">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sm text-warm bg-warm-surface-2 px-2 py-0.5 rounded-lg border border-warm">{del.requestId}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold badge-pending">
                        {getTranslation(language, del.status, del.status.replace(/_/g, ' '))}
                      </span>
                      {del.deliveryType === 'EXPRESS' && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold badge-in-transit uppercase">
                          Express Transit
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {del.deliveryOtp && (
                        <div className="bg-warm-surface-3 border border-[var(--btn-bg)] px-2.5 py-1 rounded-lg text-center">
                          <span className="text-[10px] font-semibold text-warm uppercase">Delivery OTP: </span>
                          <strong className="text-xs font-mono text-warm tracking-wider">{del.deliveryOtp}</strong>
                        </div>
                      )}
                      <span className="text-base font-bold font-mono text-warm-primary">
                        ₹{(del.finalPrice || del.estimatedPrice).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* 5-Stage Visual Status Timeline */}
                  <div className="py-2">
                    <div className="grid grid-cols-5 gap-1.5 sm:gap-2 text-center">
                      {[
                        { num: 1, label: 'Confirmed', desc: 'Order Placed' },
                        { num: 2, label: 'Driver Assigned', desc: 'MH-12-RN-4821' },
                        { num: 3, label: 'Picked Up', desc: 'Cargo Sealed' },
                        { num: 4, label: 'In Transit', desc: 'GPS Active' },
                        { num: 5, label: 'Delivered', desc: 'OTP Verified' }
                      ].map(stage => {
                        const isDone = statusStep >= stage.num;
                        const isCurrent = statusStep === stage.num;
                        return (
                          <div key={stage.num} className="space-y-1">
                            <div className={`h-1.5 rounded-full transition-all ${
                              isDone ? 'bg-[var(--btn-bg)]' : 'bg-warm-surface-2'
                            }`} />
                            <div className="text-[11px] font-bold text-warm leading-tight">
                              <span className={isCurrent ? 'text-warm-primary font-extrabold' : ''}>
                                {stage.label}
                              </span>
                            </div>
                            <div className="text-[9px] text-warm-muted hidden sm:block">
                              {stage.desc}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Consignment Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-1">
                    <div>
                      <h4 className="font-bold text-warm text-sm flex items-center gap-1.5">
                        <span>{del.packageDetails.title}</span>
                      </h4>
                      <p className="text-warm-muted mt-0.5">{del.packageDetails.weightKg} kg • {del.preferredVehicleType?.replace(/_/g, ' ') || 'Mini Truck'}</p>
                      {del.cropType && (
                        <span className="text-[10px] bg-warm-surface-2 text-warm px-2 py-0.5 rounded-md font-semibold mt-1 inline-block border border-warm">
                          {getCropName(del.cropType, language)} • {getPackagingName(del.packagingType || 'gunny_bags', language)}
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="text-warm-muted text-[11px]">Route:</div>
                      <div className="font-semibold text-warm">
                        {del.pickupLocation.villageOrCity} ({del.pickupLocation.district}) → {del.deliveryLocation.villageOrCity} ({del.deliveryLocation.district})
                      </div>
                      {del.pickupLocation.hubName && (
                        <div className="text-[11px] text-warm-primary">Hub: {getHubName(del.pickupLocation.hubName, language)}</div>
                      )}
                    </div>

                    <div>
                      <div className="text-warm-muted text-[11px]">Transporter / Driver:</div>
                      <div className="font-semibold text-warm flex items-center gap-1.5">
                        <span>{del.transporterName || 'Tukaram Shinde (Assigned)'}</span>
                        <span className="text-[10px] bg-warm-surface-3 text-warm px-1.5 py-0.2 rounded font-bold border border-warm">
                          MH-12-RN-4821
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <a href={`tel:${del.transporterPhone || '+91 98221 44556'}`} className="text-warm-primary font-semibold hover:underline flex items-center gap-1">
                          <Phone className="w-3 h-3" /> Call Driver
                        </a>
                        <a 
                          href={`https://wa.me/?text=${whatsAppMsg}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-warm-primary font-semibold hover:underline flex items-center gap-1 text-[11px]"
                        >
                          WhatsApp Alert
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Testing / Simulation Status Advance Controls */}
                  <div className="bg-warm-surface-2 p-2.5 rounded-xl border border-warm flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-semibold text-warm-muted">
                      ⚡ Test Status Transition:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {del.status === 'REQUESTED' && (
                        <button
                          onClick={() => handleAdvanceStatus(del.id, 'ACCEPTED')}
                          className="px-2.5 py-1 bg-warm-surface border border-warm rounded-lg text-[11px] font-bold text-warm hover:border-warm-primary"
                        >
                          → 1. Driver Assigned
                        </button>
                      )}
                      {(del.status === 'REQUESTED' || del.status === 'ACCEPTED' || del.status === 'PICKUP_PENDING') && (
                        <button
                          onClick={() => handleAdvanceStatus(del.id, 'PICKED_UP')}
                          className="px-2.5 py-1 bg-warm-surface border border-warm rounded-lg text-[11px] font-bold text-warm hover:border-warm-primary"
                        >
                          → 2. Cargo Picked Up
                        </button>
                      )}
                      {(del.status === 'PICKED_UP') && (
                        <button
                          onClick={() => handleAdvanceStatus(del.id, 'IN_TRANSIT')}
                          className="px-2.5 py-1 bg-warm-surface border border-warm rounded-lg text-[11px] font-bold text-warm hover:border-warm-primary"
                        >
                          → 3. In Transit (Highway GPS)
                        </button>
                      )}
                      {(del.status === 'IN_TRANSIT' || del.status === 'PICKED_UP') && (
                        <button
                          onClick={() => handleAdvanceStatus(del.id, 'DELIVERED')}
                          className="px-2.5 py-1 btn-brand-primary rounded-lg text-[11px] font-bold"
                        >
                          → 4. Verify OTP & Complete Delivery
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-warm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenTracking(del)}
                        className="px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        Live GPS Tracking
                      </button>
                      
                      {del.paymentStatus !== 'PAID' && (
                        <button
                          onClick={() => setPaymentDelivery(del)}
                          className="px-3.5 py-2 btn-terracotta-outline rounded-xl text-xs font-bold flex items-center gap-1.5"
                        >
                          <CreditCard className="w-3.5 h-3.5 text-warm-primary" />
                          Pay Fare
                        </button>
                      )}

                      <button
                        onClick={() => setSupportDelivery(del)}
                        className="px-3 py-2 badge-sos rounded-xl text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <LifeBuoy className="w-3.5 h-3.5" />
                        Help / SOS
                      </button>
                    </div>

                    {del.status === 'REQUESTED' && (
                      <button
                        onClick={() => handleCancelDelivery(del.id)}
                        className="text-xs text-warm-danger hover:underline font-semibold"
                      >
                        Cancel Request
                      </button>
                    )}
                  </div>

                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 3: Track by ID or Phone Number */}
      {activeTab === 'track' && (
        <div className="bg-warm-surface rounded-2xl border border-warm p-6 space-y-6 shadow-warm-sm">
          <div className="max-w-xl mx-auto space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-warm-surface-3 text-warm-primary flex items-center justify-center mx-auto border border-warm">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-warm">
              {language === 'mr' ? 'नोंदणी क्रमांक किंवा फोन नंबर द्वारे शोधा' : language === 'hi' ? 'बुकिंग ID अथवा फोन नंबर द्वारा खोजें' : 'Track Booking by ID or Phone Number'}
            </h3>
            <p className="text-xs text-warm-muted">
              {language === 'mr'
                ? 'तुमचा नोंदणी क्रमांक (उदा. MH-LOG-7821) किंवा १० अंकी शेतकरी/व्यापारी फोन नंबर प्रविष्ट करा.'
                : language === 'hi'
                ? 'अपना बुकिंग कोड (उदा. MH-LOG-7821) अथवा 10 अंकों का फोन नंबर दर्ज करें।'
                : 'Enter your consignment booking ID (e.g. MH-LOG-7821) or 10-digit sender/receiver phone.'}
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                value={trackSearchQuery}
                onChange={e => setTrackSearchQuery(e.target.value)}
                placeholder="e.g. MH-LOG-7821 or 98220 12345"
                className="flex-1 px-4 py-2.5 bg-warm-surface-2 border border-warm rounded-xl text-xs font-mono font-medium focus:outline-hidden"
              />
            </div>
          </div>

          {/* Results Area */}
          <div className="max-w-2xl mx-auto space-y-4 pt-4 border-t border-warm">
            {(() => {
              const query = trackSearchQuery.trim().toLowerCase();
              const matched = query ? state.deliveries.filter(d => 
                d.requestId.toLowerCase().includes(query) ||
                d.customerPhone.includes(query) ||
                d.pickupLocation.contactPhone?.includes(query) ||
                d.deliveryLocation.contactPhone?.includes(query)
              ) : myDeliveries.slice(0, 3);

              if (matched.length === 0) {
                return (
                  <div className="p-8 text-center text-warm-muted text-xs">
                    No booking found matching &quot;{trackSearchQuery}&quot;. Please verify the Booking ID or Phone Number.
                  </div>
                );
              }

              return matched.map(del => {
                const statusStep = del.status === 'DELIVERED' ? 5 : del.status === 'IN_TRANSIT' ? 4 : del.status === 'PICKED_UP' ? 3 : del.status === 'ACCEPTED' ? 2 : 1;
                return (
                  <div key={del.id} className="p-5 rounded-2xl border border-warm bg-warm-surface-2 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold text-sm text-warm bg-warm-surface px-2.5 py-1 rounded-lg border border-warm">
                        {del.requestId}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold badge-pending">
                        {del.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-warm-muted text-[10px]">Produce:</span>
                        <div className="font-bold text-warm">{del.packageDetails.title}</div>
                      </div>
                      <div>
                        <span className="text-warm-muted text-[10px]">Corridor:</span>
                        <div className="font-semibold text-warm">
                          {del.pickupLocation.villageOrCity} → {del.deliveryLocation.villageOrCity}
                        </div>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="grid grid-cols-5 gap-1 text-center py-2">
                      {['Confirmed', 'Driver Assigned', 'Picked Up', 'In Transit', 'Delivered'].map((stepName, i) => (
                        <div key={stepName} className="space-y-1">
                          <div className={`h-1.5 rounded-full ${statusStep >= i + 1 ? 'bg-[var(--btn-bg)]' : 'bg-warm-surface'}`} />
                          <div className="text-[10px] text-warm-muted font-semibold">{stepName}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-warm">
                      {del.deliveryOtp && (
                        <div className="text-xs">
                          <span className="text-warm-muted">Recipient OTP: </span>
                          <strong className="font-mono text-warm-primary font-bold">{del.deliveryOtp}</strong>
                        </div>
                      )}
                      <button
                        onClick={() => onOpenTracking(del)}
                        className="px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold"
                      >
                        Open Live GPS Map
                      </button>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}

      {/* Tab 4: Order History */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          
          {/* History Search & CSV Export Bar */}
          <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm flex flex-wrap gap-3 items-center justify-between">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-warm-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={historySearch}
                onChange={e => setHistorySearch(e.target.value)}
                placeholder="Search history by ID, crop name, or district..."
                className="w-full pl-9 pr-4 py-2 bg-warm-surface-2 border border-warm rounded-xl text-xs focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={historyStatusFilter}
                onChange={e => setHistoryStatusFilter(e.target.value)}
                className="px-3 py-2 bg-warm-surface-2 border border-warm rounded-xl text-xs font-medium text-warm"
              >
                <option value="ALL">All Completed Statuses</option>
                <option value="DELIVERED">Delivered (Fulfilled)</option>
                <option value="CANCELLED">Cancelled</option>
              </select>

              <button
                onClick={handleExportCsv}
                disabled={completedDeliveries.length === 0}
                className="px-4 py-2 btn-terracotta-outline rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>
          </div>

          {filteredHistory.length === 0 ? (
            <EmptyState
              icon={<Package className="w-7 h-7 text-warm-primary" />}
              title="No historical shipments found"
              description="No past completed or cancelled consignments match your current search and filter settings."
              actionLabel={historySearch || historyStatusFilter !== 'ALL' ? "Clear Search Filters" : undefined}
              onAction={() => { setHistorySearch(''); setHistoryStatusFilter('ALL'); }}
            />
          ) : (
            filteredHistory.map(del => (
              <div key={del.id} className="bg-warm-surface rounded-2xl border border-warm shadow-warm-sm p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-warm bg-warm-surface-2 px-2 py-0.5 rounded border border-warm">{del.requestId}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      del.status === 'DELIVERED' ? 'badge-delivered' : 'badge-cancelled'
                    }`}>
                      {del.status}
                    </span>
                  </div>
                  <div className="text-xs font-mono font-bold text-warm-primary">
                    ₹{(del.finalPrice || del.estimatedPrice).toLocaleString()}
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <div className="font-bold text-warm">{del.packageDetails.title}</div>
                  <div className="text-warm-muted">
                    {del.pickupLocation.villageOrCity} → {del.deliveryLocation.villageOrCity} • Driver: {del.transporterName || 'Local Transporter'}
                  </div>
                </div>

                {del.proofOfDelivery && (
                  <div className="bg-warm-surface-2 p-2.5 rounded-xl border border-warm text-[11px] text-warm flex items-center justify-between">
                    <span className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-warm-primary" />
                      POD Verified by: <strong>{del.proofOfDelivery.recipientName}</strong>
                    </span>
                    <span className="text-warm-muted">{new Date(del.proofOfDelivery.confirmedAt).toLocaleDateString()}</span>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2 border-t border-warm">
                  {del.status === 'DELIVERED' && (
                    <button
                      onClick={() => setRatingDelivery(del)}
                      className="px-3.5 py-1.5 bg-warm-surface-2 hover:bg-warm-surface-3 text-warm border border-warm rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                    >
                      <Star className="w-3.5 h-3.5 fill-[var(--btn-bg)] text-[var(--btn-bg)]" />
                      Rate Transporter
                    </button>
                  )}
                  <button
                    onClick={() => setInvoiceModalDelivery(del)}
                    className="px-3.5 py-1.5 btn-terracotta-outline rounded-lg text-xs font-semibold flex items-center gap-1"
                    title="Download / Print Official GST Tax Invoice"
                  >
                    <Printer className="w-3.5 h-3.5 text-warm-primary" />
                    <span>Tax Invoice (PDF)</span>
                  </button>
                  <button
                    onClick={() => onOpenTracking(del)}
                    className="px-3.5 py-1.5 bg-warm-surface-2 hover:bg-warm-surface-3 text-warm border border-warm rounded-lg text-xs font-semibold transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Sub-Modals */}
      <PickupDropPointsModal
        isOpen={isHubModalOpen}
        onClose={() => setIsHubModalOpen(false)}
        language={language}
        onSelectHub={handleSelectHub}
        targetSelectionMode={hubTargetMode}
      />

      <AIDeliveryPlannerModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        language={language}
        onApplyPlanToForm={handleApplyAiPlan}
      />

      <GoogleMapsGroundingModal
        isOpen={isMapsModalOpen}
        onClose={() => setIsMapsModalOpen(false)}
        language={language}
        onSelectPlaceAsLocation={(place) => {
          setPickupAddress(place.title);
          if (place.address) setPickupHubName(place.title);
        }}
      />

      <VehicleComparisonModal
        isOpen={isComparisonModalOpen}
        onClose={() => setIsComparisonModalOpen(false)}
        language={language}
        totalWeightKg={totalConsignmentWeightKg}
        distanceKm={estimatedDistanceKm}
        isPerishable={isPerishable}
        selectedVehicle={preferredVehicleType}
        onSelectVehicle={(veh) => setPreferredVehicleType(veh)}
      />

      <BookingConfirmationModal
        isOpen={isConfirmationModalOpen}
        onClose={() => setIsConfirmationModalOpen(false)}
        onConfirm={handleCreateDelivery}
        language={language}
        bookingData={{
          pickupDistrictName: getDistrictName(pickupDistrict, language),
          pickupTalukaName: getTalukaName(pickupDistrict, pickupTaluka, language),
          pickupVillage,
          pickupAddress,
          pickupContactName,
          pickupContactPhone,
          pickupHubLabel: getHubName(pickupHubName, language),

          deliveryDistrictName: getDistrictName(deliveryDistrict, language),
          deliveryTalukaName: getTalukaName(deliveryDistrict, deliveryTaluka, language),
          deliveryVillage,
          deliveryAddress,
          deliveryContactName,
          deliveryContactPhone,
          deliveryHubLabel: getHubName(deliveryHubName, language),

          cropType,
          quantityValue,
          quantityUnit,
          totalWeightKg: totalConsignmentWeightKg,
          packagingType,
          isPerishable,
          loadingLabor,

          vehicleType: preferredVehicleType,
          scheduleType,
          preferredDate,
          timeSlot,
          notes: generalNotes,

          distanceKm: estimatedDistanceKm,
          pricingBreakdown: {
            baseFare,
            distanceCharge,
            weightCharge,
            loadingCharge,
            refrigerationSurcharge,
            taxGst: gstTax,
            total: totalEstimatedPrice
          }
        }}
      />

      {paymentDelivery && (
        <PaymentModal
          isOpen={!!paymentDelivery}
          onClose={() => setPaymentDelivery(null)}
          language={language}
          delivery={paymentDelivery}
          currentUserId={currentUser.uid}
        />
      )}

      {ratingDelivery && (
        <RatingModal
          isOpen={!!ratingDelivery}
          onClose={() => setRatingDelivery(null)}
          language={language}
          delivery={ratingDelivery}
          customerId={currentUser.uid}
          customerName={currentUser.name}
        />
      )}

      {supportDelivery && (
        <SupportSystemModal
          isOpen={!!supportDelivery}
          onClose={() => setSupportDelivery(null)}
          language={language}
          currentUser={currentUser}
          deliveries={myDeliveries}
          initialSelectedDelivery={supportDelivery}
        />
      )}

      {/* Gemini Mandi Intelligence Modal */}
      <MarketIntelligenceModal
        isOpen={isMarketIntelOpen}
        onClose={() => setIsMarketIntelOpen(false)}
        language={language}
        initialCrop={cropType}
      />

      {/* Downloadable / Printable Tax Invoice Modal */}
      {invoiceModalDelivery && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-warm-surface rounded-3xl shadow-warm-lg w-full max-w-2xl p-6 sm:p-8 border border-warm space-y-6 text-warm">
            
            {/* Invoice Top Actions */}
            <div className="flex items-center justify-between border-b border-warm pb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[var(--btn-bg)] text-[#FFFFFF] flex items-center justify-center font-bold">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-warm">Tax Invoice & Transit Receipt</h3>
                  <p className="text-[11px] text-warm-muted">Maharashtra Agricultural Logistics Network • GST Compliant</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={() => setInvoiceModalDelivery(null)}
                  className="p-2 rounded-xl text-warm-muted hover:text-warm hover:bg-warm-surface-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Invoice Header Details */}
            <div className="grid grid-cols-2 gap-4 text-xs bg-warm-surface-2 p-4 rounded-2xl border border-warm">
              <div>
                <span className="text-warm-muted block text-[10px] uppercase font-bold">Invoice Number:</span>
                <strong className="font-mono text-sm text-warm">INV-{invoiceModalDelivery.requestId}</strong>
                <span className="text-warm-muted block text-[10px] mt-1">Date: {new Date(invoiceModalDelivery.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="text-right">
                <span className="text-warm-muted block text-[10px] uppercase font-bold">Delivery Status:</span>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold badge-delivered">
                  {invoiceModalDelivery.status}
                </span>
                <div className="text-[11px] text-warm-muted mt-1">OTP Verified: <strong className="font-mono text-warm-primary">{invoiceModalDelivery.deliveryOtp}</strong></div>
              </div>
            </div>

            {/* Consignor & Consignee */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl border border-warm space-y-1 bg-warm-surface-2">
                <span className="text-[10px] text-warm-primary font-bold uppercase tracking-wider">Consignor (Pickup Origin)</span>
                <div className="font-bold text-warm">{invoiceModalDelivery.pickupLocation.contactName || currentUser.name}</div>
                <div className="text-warm-muted">{invoiceModalDelivery.pickupLocation.addressLine || 'Farm Gate'}</div>
                <div className="text-warm-muted">{invoiceModalDelivery.pickupLocation.villageOrCity}, {invoiceModalDelivery.pickupLocation.district}</div>
                <div className="text-warm-muted font-mono text-[11px]">Ph: {invoiceModalDelivery.pickupLocation.contactPhone}</div>
              </div>

              <div className="p-3.5 rounded-xl border border-warm space-y-1 bg-warm-surface-2">
                <span className="text-[10px] text-warm-primary font-bold uppercase tracking-wider">Consignee (Destination Drop)</span>
                <div className="font-bold text-warm">{invoiceModalDelivery.deliveryLocation.contactName}</div>
                <div className="text-warm-muted">{invoiceModalDelivery.deliveryLocation.addressLine}</div>
                <div className="text-warm-muted">{invoiceModalDelivery.deliveryLocation.villageOrCity}, {invoiceModalDelivery.deliveryLocation.district}</div>
                <div className="text-warm-muted font-mono text-[11px]">Ph: {invoiceModalDelivery.deliveryLocation.contactPhone}</div>
              </div>
            </div>

            {/* Cargo & Vehicle Specifications */}
            <div className="p-3.5 rounded-xl bg-warm-surface-2 border border-warm text-xs space-y-2">
              <div className="font-bold text-warm flex items-center justify-between">
                <span>Produce Cargo: {invoiceModalDelivery.packageDetails.title}</span>
                <span className="text-warm-muted font-mono">{invoiceModalDelivery.packageDetails.weightKg} kg</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px] text-warm-muted pt-1 border-t border-warm">
                <div>Vehicle: <strong className="text-warm">MH-12-RN-4821</strong></div>
                <div>Transporter: <strong className="text-warm">{invoiceModalDelivery.transporterName || 'Assigned Driver'}</strong></div>
                <div>Fastag: <strong className="text-warm-primary">Verified Toll</strong></div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs border-t border-warm pt-3">
              <div className="flex justify-between text-warm-muted">
                <span>Base Freight Charge:</span>
                <span>₹120</span>
              </div>
              <div className="flex justify-between text-warm-muted">
                <span>Corridor Distance Freight ({invoiceModalDelivery.distanceKm || 35} km):</span>
                <span>₹{Math.max(200, (invoiceModalDelivery.finalPrice || invoiceModalDelivery.estimatedPrice) - 180)}</span>
              </div>
              <div className="flex justify-between text-warm-muted">
                <span>Farm Loading & Mandi Helper Assistance:</span>
                <span>₹180</span>
              </div>
              <div className="flex justify-between text-warm-muted">
                <span>Agricultural Transport GST (5%):</span>
                <span>₹{Math.round((invoiceModalDelivery.finalPrice || invoiceModalDelivery.estimatedPrice) * 0.05)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-warm pt-2 border-t border-warm">
                <span>Total Amount Paid:</span>
                <span className="text-warm-primary">₹{(invoiceModalDelivery.finalPrice || invoiceModalDelivery.estimatedPrice).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Fastag & Recipient Stamp */}
            <div className="flex items-center justify-between text-[11px] text-warm-muted border-t border-warm pt-3">
              <div className="flex items-center gap-1.5 text-warm-primary font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Agricultural Transit Bill • APMC Fastag Clear</span>
              </div>
              <button
                onClick={() => setInvoiceModalDelivery(null)}
                className="px-4 py-1.5 btn-terracotta-outline rounded-xl font-bold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
