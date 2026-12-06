import React, { useState } from 'react';
import { 
  Truck, 
  CheckCircle2, 
  MapPin, 
  Navigation, 
  IndianRupee, 
  Star, 
  Clock, 
  ShieldCheck, 
  AlertCircle, 
  Power, 
  Plus, 
  Compass, 
  ChevronRight,
  ArrowRight,
  Phone,
  Package,
  Route,
  LifeBuoy,
  KeyRound,
  FileCheck,
  Search,
  Filter
} from 'lucide-react';
import { AppUser, DeliveryRequest, Vehicle, VehicleType, DeliveryStatus, AppLanguage } from '../types';
import { appStore } from '../services/store';
import { MAHARASHTRA_DISTRICTS, VEHICLE_TYPES } from '../data/maharashtra-locations';
import { getTranslation } from '../utils/i18n';
import { RouteOptimizerModal } from './RouteOptimizerModal';
import { GoogleMapsGroundingModal } from './GoogleMapsGroundingModal';
import { ProofOfDeliveryModal } from './ProofOfDeliveryModal';
import { SupportSystemModal } from './SupportSystemModal';
import { toast } from '../utils/toast';
import { EmptyState } from './Skeleton';

interface TransporterPortalProps {
  currentUser: AppUser;
  language: AppLanguage;
  onOpenTracking: (delivery: DeliveryRequest) => void;
}

export const TransporterPortal: React.FC<TransporterPortalProps> = ({ 
  currentUser, 
  language,
  onOpenTracking 
}) => {
  const [activeTab, setActiveTab] = useState<'available' | 'active' | 'vehicles' | 'history'>('active');

  // Add vehicle modal
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [vehicleType, setVehicleType] = useState<VehicleType>('TATA_ACE_PICKUP');
  const [vehicleModel, setVehicleModel] = useState<string>('Tata Ace Gold HT Plus');
  const [regNumber, setRegNumber] = useState<string>('MH-12-RN-4821');
  const [capacityKg, setCapacityKg] = useState<number>(1000);

  // Modals
  const [isRouteOptimizerOpen, setIsRouteOptimizerOpen] = useState(false);
  const [isMapsModalOpen, setIsMapsModalOpen] = useState(false);
  const [podDelivery, setPodDelivery] = useState<DeliveryRequest | null>(null);
  const [supportDelivery, setSupportDelivery] = useState<DeliveryRequest | null>(null);
  const [isSosMode, setIsSosMode] = useState(false);

  const [declinedIds, setDeclinedIds] = useState<string[]>([]);
  const [availableSearch, setAvailableSearch] = useState<string>('');
  const [availablePerishableFilter, setAvailablePerishableFilter] = useState<'ALL' | 'PERISHABLE' | 'STANDARD'>('ALL');

  const state = appStore.getState();
  const profile = state.transporters.find(t => t.userId === currentUser.uid) || {
    userId: currentUser.uid,
    isAvailable: true,
    isVerified: true,
    drivingLicenseNumber: 'MH-12-2018-0048123',
    serviceDistricts: ['Pune', 'Satara', 'Solapur', 'Nashik'],
    ratingAverage: 4.9,
    totalRatingsCount: 38,
    completedDeliveriesCount: 42
  };

  const myVehicles = state.vehicles.filter(v => v.transporterId === currentUser.uid);

  // Deliveries available for acceptance (status == REQUESTED)
  const availableRequests = state.deliveries.filter(d => 
    d.status === 'REQUESTED' && !declinedIds.includes(d.id) && (!d.transporterId || d.transporterId === currentUser.uid)
  );

  const filteredAvailableRequests = availableRequests.filter(d => {
    const q = availableSearch.toLowerCase().trim();
    const matchesSearch = !q || 
      d.requestId.toLowerCase().includes(q) ||
      d.packageDetails.title.toLowerCase().includes(q) ||
      d.pickupLocation.villageOrCity.toLowerCase().includes(q) ||
      d.pickupLocation.district.toLowerCase().includes(q) ||
      d.deliveryLocation.villageOrCity.toLowerCase().includes(q) ||
      d.deliveryLocation.district.toLowerCase().includes(q);

    const matchesPerishable = 
      availablePerishableFilter === 'ALL' ||
      (availablePerishableFilter === 'PERISHABLE' && d.packageDetails.isPerishable) ||
      (availablePerishableFilter === 'STANDARD' && !d.packageDetails.isPerishable);

    return matchesSearch && matchesPerishable;
  });

  // My assigned active deliveries (ACCEPTED -> PICKUP_PENDING -> PICKED_UP -> IN_TRANSIT)
  const myActiveDeliveries = state.deliveries.filter(d => 
    d.transporterId === currentUser.uid && ['ACCEPTED', 'PICKUP_PENDING', 'PICKED_UP', 'IN_TRANSIT'].includes(d.status)
  );

  // My completed deliveries
  const myCompletedDeliveries = state.deliveries.filter(d => 
    d.transporterId === currentUser.uid && d.status === 'DELIVERED'
  );

  const totalEarnings = myCompletedDeliveries.reduce((sum, d) => sum + (d.finalPrice || d.estimatedPrice), 0);

  const handleToggleAvailability = () => {
    appStore.updateTransporterProfile(currentUser.uid, {
      isAvailable: !profile.isAvailable
    });
  };

  const handleAcceptRequest = (deliveryId: string) => {
    appStore.updateDelivery(deliveryId, {
      transporterId: currentUser.uid,
      transporterName: currentUser.name,
      transporterPhone: currentUser.phone,
      assignedVehicleId: myVehicles[0]?.vehicleId || 'veh_01'
    });
    appStore.updateDeliveryStatus(deliveryId, 'ACCEPTED', `Accepted by transporter ${currentUser.name}`, currentUser.uid);
    toast.success('Trip accepted and added to your active assignments!', 'Consignment Accepted');
    setActiveTab('active');
  };

  const handleDeclineRequest = (deliveryId: string) => {
    setDeclinedIds(prev => [...prev, deliveryId]);
    toast.info('Trip offer declined and removed from your list.', 'Offer Declined');
  };

  const handleAdvanceStatus = (delivery: DeliveryRequest) => {
    let nextStatus: DeliveryStatus = 'ACCEPTED';
    let note = '';

    if (delivery.status === 'ACCEPTED') {
      nextStatus = 'PICKUP_PENDING';
      note = 'Transporter arriving at farm pickup point.';
    } else if (delivery.status === 'PICKUP_PENDING') {
      nextStatus = 'PICKED_UP';
      note = 'Goods verified and securely loaded on vehicle.';
    } else if (delivery.status === 'PICKED_UP') {
      nextStatus = 'IN_TRANSIT';
      note = 'Started trip on highway towards destination.';
    } else if (delivery.status === 'IN_TRANSIT') {
      // Trigger POD modal
      setPodDelivery(delivery);
      return;
    }

    appStore.updateDeliveryStatus(delivery.id, nextStatus, note, currentUser.uid);
    toast.info(`Consignment updated to stage: ${nextStatus.replace(/_/g, ' ')}`, 'Highway Transit');
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    const newVeh: Vehicle = {
      id: `veh_${Date.now()}`,
      vehicleId: `VH-MH-${Math.floor(100 + Math.random() * 900)}`,
      transporterId: currentUser.uid,
      type: vehicleType,
      vehicleType,
      model: vehicleModel,
      registrationNumber: regNumber.toUpperCase(),
      capacityKg: Number(capacityKg),
      isRefrigerated: vehicleType === 'REFRIGERATED_VAN',
      isInsured: true,
      isActive: true
    };
    appStore.addVehicle(newVeh);
    toast.success(`Vehicle ${newVeh.registrationNumber} added to active fleet!`, 'Vehicle Registered');
    setShowVehicleModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Profile Banner */}
      <div className="bg-gradient-banner-peach border border-warm rounded-3xl p-6 sm:p-8 text-warm shadow-warm flex flex-wrap justify-between items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-warm-primary text-xs font-bold uppercase tracking-wider">
            <Truck className="w-4 h-4 text-warm-primary" />
            <span>Maharashtra Rural Transport Partner Network</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-warm flex items-center gap-3">
            {currentUser.name}
            {profile.isVerified && (
              <span className="text-xs bg-warm-surface text-warm border border-warm px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-warm-primary" /> Verified Carrier
              </span>
            )}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-muted pt-1">
            <span className="flex items-center text-warm font-bold">
              <Star className="w-3.5 h-3.5 fill-[var(--btn-bg)] text-[var(--btn-bg)] mr-1" />
              {profile.ratingAverage} ({profile.totalRatingsCount} reviews)
            </span>
            <span>•</span>
            <span>Completed Trips: <strong className="text-warm">{profile.completedDeliveriesCount}</strong></span>
            <span>•</span>
            <span>Total Earnings: <strong className="text-warm-primary font-mono">₹{totalEarnings.toLocaleString()}</strong></span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsMapsModalOpen(true)}
            className="px-3.5 py-2.5 bg-warm-surface hover:bg-warm-surface-3 text-warm rounded-xl text-xs font-bold transition-all shadow-warm-sm flex items-center gap-2 border border-warm"
            title="Explore Google Maps Grounded Facilities & Routes (gemini-3.8-flash)"
          >
            <MapPin className="w-4 h-4 text-warm-primary" />
            <span>{language === 'mr' ? 'मॅप्स लाइव्ह' : language === 'hi' ? 'मैप्स लाइव' : 'Maps Live'}</span>
          </button>

          <button
            onClick={() => setIsRouteOptimizerOpen(true)}
            className="px-4 py-2.5 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-2"
          >
            <Route className="w-4 h-4 text-[#FFFFFF]" />
            {getTranslation(language, 'optimizeRoute', 'Route Optimizer')}
          </button>

          <button
            onClick={() => {
              setIsSosMode(true);
              setSupportDelivery(myActiveDeliveries[0] || null);
            }}
            className="px-3.5 py-2.5 badge-sos hover:opacity-90 rounded-xl text-xs font-bold transition-all shadow-warm-sm flex items-center gap-1.5"
          >
            <LifeBuoy className="w-4 h-4" />
            {getTranslation(language, 'emergencySos', 'Emergency SOS')}
          </button>

          <button
            onClick={handleToggleAvailability}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-warm-sm border ${
              profile.isAvailable
                ? 'btn-brand-primary'
                : 'bg-warm-surface hover:bg-warm-surface-3 text-warm border-warm'
            }`}
          >
            <Power className="w-4 h-4" />
            {profile.isAvailable ? 'On Duty (Active)' : 'Off Duty (Paused)'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-warm gap-4 text-sm font-semibold overflow-x-auto">
        <button
          onClick={() => setActiveTab('active')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'active'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Clock className={`w-4 h-4 ${activeTab === 'active' ? 'text-warm-primary' : ''}`} />
          {getTranslation(language, 'myAssignedTrips', 'My Assigned Trips')} ({myActiveDeliveries.length})
        </button>

        <button
          onClick={() => setActiveTab('available')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'available'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Compass className={`w-4 h-4 ${activeTab === 'available' ? 'text-warm-primary' : ''}`} />
          {getTranslation(language, 'availableRequests', 'Available Trip Requests')} ({availableRequests.length})
        </button>

        <button
          onClick={() => setActiveTab('vehicles')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'vehicles'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Truck className={`w-4 h-4 ${activeTab === 'vehicles' ? 'text-warm-primary' : ''}`} />
          {getTranslation(language, 'registeredFleet', 'Registered Fleet')} ({myVehicles.length})
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'history'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <CheckCircle2 className={`w-4 h-4 ${activeTab === 'history' ? 'text-warm-primary' : ''}`} />
          {getTranslation(language, 'earningsHistory', 'Earnings & Trip History')} ({myCompletedDeliveries.length})
        </button>
      </div>

      {/* Tab 1: Active Assigned Trips */}
      {activeTab === 'active' && (
        <div className="space-y-4">
          
          {/* Quick Route Optimizer Banner if multiple active trips */}
          {myActiveDeliveries.length > 1 && (
            <div className="bg-warm-surface-2 border border-warm p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Route className="w-6 h-6 text-warm-primary" />
                <div>
                  <h4 className="font-bold text-xs text-warm">You have {myActiveDeliveries.length} active consignments on road</h4>
                  <p className="text-[11px] text-warm-muted">Use intelligent route sequencer to eliminate backtrack miles and save diesel.</p>
                </div>
              </div>
              <button
                onClick={() => setIsRouteOptimizerOpen(true)}
                className="px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold"
              >
                Sequence Highway Stops Now
              </button>
            </div>
          )}

          {myActiveDeliveries.length === 0 ? (
            <EmptyState
              icon={<Truck className="w-7 h-7 text-warm-primary" />}
              title="No Assigned Trips in Transit"
              description="Check the Available Trip Requests tab to accept farm bookings in your taluka."
              actionLabel="View Available Loads"
              onAction={() => setActiveTab('available')}
            />
          ) : (
            myActiveDeliveries.map(del => (
              <div key={del.id} className="bg-warm-surface rounded-2xl border border-warm shadow-warm-sm p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-warm">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm text-warm">{del.requestId}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold badge-pending">
                      {del.status.replace(/_/g, ' ')}
                    </span>
                    {del.deliveryType === 'EXPRESS' && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold badge-in-transit uppercase">
                        Express Transit
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-warm-muted">Trip Fare:</span>
                    <span className="text-base font-bold font-mono text-warm-primary">
                      ₹{(del.finalPrice || del.estimatedPrice).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <h4 className="font-bold text-warm text-sm">{del.packageDetails.title}</h4>
                    <p className="text-warm-muted mt-0.5">{del.packageDetails.weightKg} kg • {del.packageDetails.category.replace(/_/g, ' ')}</p>
                    {del.notes && <p className="text-[11px] text-warm bg-warm-surface-2 border border-warm p-1.5 rounded-md mt-1.5">{del.notes}</p>}
                  </div>

                  <div>
                    <div className="text-warm-muted text-[11px]">Route & Collection Point:</div>
                    <div className="font-semibold text-warm">
                      {del.pickupLocation.villageOrCity} ({del.pickupLocation.district}) → {del.deliveryLocation.villageOrCity} ({del.deliveryLocation.district})
                    </div>
                    <div className="text-warm-muted mt-0.5">{del.pickupLocation.addressLine}</div>
                  </div>

                  <div>
                    <div className="text-warm-muted text-[11px]">Customer Contact:</div>
                    <div className="font-semibold text-warm">{del.customerName}</div>
                    <a href={`tel:${del.customerPhone}`} className="text-warm-primary font-semibold hover:underline flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3" /> {del.customerPhone}
                    </a>
                  </div>
                </div>

                {/* Progress Status Bar */}
                <div className="bg-warm-surface-2 p-3 rounded-xl border border-warm flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-warm-muted">Next Action:</span>
                    <span className="font-bold text-warm">
                      {del.status === 'ACCEPTED' && 'Proceed to Pickup Location'}
                      {del.status === 'PICKUP_PENDING' && 'Verify Cargo & Confirm Loading'}
                      {del.status === 'PICKED_UP' && 'Depart on Highway towards Destination'}
                      {del.status === 'IN_TRANSIT' && 'Hand over to Recipient & Verify Delivery OTP'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenTracking(del)}
                      className="px-3 py-1.5 btn-terracotta-outline rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <Navigation className="w-3.5 h-3.5 text-warm-primary" />
                      Map Navigation
                    </button>

                    <button
                      onClick={() => handleAdvanceStatus(del)}
                      className="px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      {del.status === 'IN_TRANSIT' ? (
                        <>
                          <KeyRound className="w-4 h-4 text-[#FFFFFF]" />
                          Verify OTP & Complete Delivery
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Advance Status ({del.status === 'ACCEPTED' ? 'At Pickup' : del.status === 'PICKUP_PENDING' ? 'Loaded' : 'Start Highway Transit'})
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Available Trip Requests */}
      {activeTab === 'available' && (
        <div className="space-y-4">
          <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm flex flex-wrap gap-3 items-center justify-between">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-warm-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={availableSearch}
                onChange={e => setAvailableSearch(e.target.value)}
                placeholder="Search open loads by district (Pune, Baramati, Satara), crop or ID..."
                className="w-full pl-9 pr-4 py-2 bg-warm-surface-2 border border-warm rounded-xl text-xs focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-warm-muted" />
              <select
                value={availablePerishableFilter}
                onChange={e => setAvailablePerishableFilter(e.target.value as any)}
                className="px-3 py-2 bg-warm-surface-2 border border-warm rounded-xl text-xs font-semibold text-warm focus:outline-hidden"
              >
                <option value="ALL">All Cargo Types</option>
                <option value="PERISHABLE">Perishable Produce Only</option>
                <option value="STANDARD">Standard Cargo Only</option>
              </select>
            </div>
          </div>

          {filteredAvailableRequests.length === 0 ? (
            <EmptyState
              icon={<Compass className="w-7 h-7 text-warm-primary" />}
              title={availableSearch || availablePerishableFilter !== 'ALL' ? "No matching trip requests" : "No Open Requests in Your Districts"}
              description={availableSearch || availablePerishableFilter !== 'ALL' ? "Try clearing your search query or switching cargo filters." : "New rural agricultural loads will appear here in real-time as farmers submit bookings."}
              actionLabel={availableSearch || availablePerishableFilter !== 'ALL' ? "Reset Filters" : undefined}
              onAction={availableSearch || availablePerishableFilter !== 'ALL' ? () => { setAvailableSearch(''); setAvailablePerishableFilter('ALL'); } : undefined}
            />
          ) : (
            filteredAvailableRequests.map(del => (
              <div key={del.id} className="bg-warm-surface rounded-2xl border border-warm shadow-warm-sm hover:border-warm-primary transition-all p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-warm">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-warm">{del.requestId}</span>
                    <span className="text-[11px] bg-warm-surface-2 text-warm border border-warm px-2 py-0.5 rounded-md font-semibold">
                      {del.deliveryType}
                    </span>
                    {del.packageDetails.isPerishable && (
                      <span className="text-[10px] badge-pending px-2 py-0.5 rounded-md font-semibold">
                        Perishable Produce
                      </span>
                    )}
                  </div>

                  <div className="text-base font-bold font-mono text-warm-primary">
                    ₹{(del.finalPrice || del.estimatedPrice).toLocaleString()}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <h4 className="font-bold text-warm text-sm">{del.packageDetails.title}</h4>
                    <p className="text-warm-muted mt-0.5">{del.packageDetails.weightKg} kg payload</p>
                  </div>
                  <div>
                    <div className="text-warm-muted">Pickup Origin:</div>
                    <div className="font-semibold text-warm">{del.pickupLocation.villageOrCity}, {del.pickupLocation.district}</div>
                  </div>
                  <div>
                    <div className="text-warm-muted">Destination:</div>
                    <div className="font-semibold text-warm">{del.deliveryLocation.villageOrCity}, {del.deliveryLocation.district}</div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-warm">
                  <button
                    onClick={() => {
                      setDeclinedIds(prev => [...prev, del.id]);
                    }}
                    className="px-4 py-2 btn-terracotta-outline rounded-xl text-xs font-semibold"
                  >
                    Decline Load
                  </button>
                  <button
                    onClick={() => handleAcceptRequest(del.id)}
                    className="px-6 py-2 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Accept Trip & Lock Consignment
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Registered Fleet */}
      {activeTab === 'vehicles' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-warm">Your Registered Rural Transport Vehicles ({myVehicles.length})</h3>
            <button
              onClick={() => setShowVehicleModal(true)}
              className="px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              + Add Another Vehicle
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myVehicles.map(veh => (
              <div key={veh.id} className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-warm-surface-3 border border-warm flex items-center justify-center text-warm-primary">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-warm">{veh.model}</h4>
                      <div className="text-[11px] font-mono font-bold text-warm-primary">{veh.registrationNumber}</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-warm bg-warm-surface-2 border border-warm px-2.5 py-1 rounded-md">
                    {veh.capacityKg} kg
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-warm-muted pt-2 border-t border-warm">
                  <div>Type: <span className="font-medium text-warm">{(veh.type || veh.vehicleType || 'TATA_ACE_PICKUP').replace(/_/g, ' ')}</span></div>
                  <div>Insured: <span className="font-medium text-warm-success">Active RTO</span></div>
                </div>
              </div>
            ))}
          </div>

          {showVehicleModal && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-md p-6 space-y-4 border border-warm animate-in fade-in zoom-in-95">
                <h3 className="font-bold text-base text-warm">Register New Transport Vehicle</h3>
                <form onSubmit={handleAddVehicle} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-warm-muted mb-1">Vehicle Classification</label>
                    <select
                      value={vehicleType}
                      onChange={e => setVehicleType(e.target.value as VehicleType)}
                      className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                    >
                      {VEHICLE_TYPES.map(vt => (
                        <option key={vt.id} value={vt.id}>{vt.label} ({vt.capacity})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warm-muted mb-1">Make & Model</label>
                    <input
                      type="text"
                      value={vehicleModel}
                      onChange={e => setVehicleModel(e.target.value)}
                      placeholder="e.g. Mahindra Bolero Maxitruck"
                      className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warm-muted mb-1">RTO Registration Number</label>
                    <input
                      type="text"
                      value={regNumber}
                      onChange={e => setRegNumber(e.target.value)}
                      placeholder="MH-12-XX-1234"
                      className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden font-mono uppercase"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warm-muted mb-1">Max Payload Capacity (kg)</label>
                    <input
                      type="number"
                      value={capacityKg}
                      onChange={e => setCapacityKg(Number(e.target.value))}
                      className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden font-mono"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-warm">
                    <button
                      type="button"
                      onClick={() => setShowVehicleModal(false)}
                      className="px-4 py-2 btn-terracotta-outline rounded-xl text-xs font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 btn-brand-primary rounded-xl text-xs font-bold"
                    >
                      Save Vehicle
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Earnings & Trip History */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="bg-gradient-banner-peach border border-warm p-6 rounded-2xl text-warm shadow-warm-sm flex justify-between items-center">
            <div>
              <div className="text-xs text-warm-primary font-bold uppercase tracking-wider">Total Lifetime Earnings</div>
              <div className="text-3xl font-extrabold font-mono mt-1 text-warm">₹{totalEarnings.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-warm-muted font-semibold">Completed Deliveries</div>
              <div className="text-2xl font-bold font-mono text-warm">{myCompletedDeliveries.length} Trips</div>
            </div>
          </div>

          <div className="space-y-3">
            {myCompletedDeliveries.map(del => (
              <div key={del.id} className="bg-warm-surface p-4 rounded-xl border border-warm shadow-2xs flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-warm">{del.packageDetails.title}</div>
                  <div className="text-warm-muted mt-0.5">
                    {del.pickupLocation.villageOrCity} → {del.deliveryLocation.villageOrCity} • {new Date(del.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-bold text-warm-primary text-sm">
                    +₹{(del.finalPrice || del.estimatedPrice).toLocaleString()}
                  </div>
                  <div className="text-[10px] text-warm-success font-semibold">Settled</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sub-Modals */}
      <RouteOptimizerModal
        isOpen={isRouteOptimizerOpen}
        onClose={() => setIsRouteOptimizerOpen(false)}
        language={language}
        activeDeliveries={myActiveDeliveries}
      />

      <GoogleMapsGroundingModal
        isOpen={isMapsModalOpen}
        onClose={() => setIsMapsModalOpen(false)}
        language={language}
      />

      {podDelivery && (
        <ProofOfDeliveryModal
          isOpen={!!podDelivery}
          onClose={() => setPodDelivery(null)}
          language={language}
          delivery={podDelivery}
          currentUserId={currentUser.uid}
        />
      )}

      {supportDelivery && (
        <SupportSystemModal
          isOpen={!!supportDelivery}
          onClose={() => {
            setSupportDelivery(null);
            setIsSosMode(false);
          }}
          language={language}
          currentUser={currentUser}
          deliveries={myActiveDeliveries}
          initialSelectedDelivery={supportDelivery}
          isEmergencySosMode={isSosMode}
        />
      )}

    </div>
  );
};
