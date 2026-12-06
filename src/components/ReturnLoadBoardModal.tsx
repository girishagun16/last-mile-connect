import React, { useState } from 'react';
import { 
  Truck, 
  X, 
  MapPin, 
  Calendar, 
  Clock, 
  Tag, 
  Phone, 
  Plus, 
  CheckCircle, 
  Sparkles, 
  Filter, 
  AlertCircle,
  TrendingDown,
  Navigation
} from 'lucide-react';
import { AppLanguage } from '../types';
import { getTranslation } from '../utils/i18n';

interface ReturnTripListing {
  id: string;
  driverName: string;
  driverPhone: string;
  vehicleNumber: string;
  vehicleType: string;
  origin: string;
  destination: string;
  departureTime: string;
  availableCapacityKg: number;
  discountPercentage: number;
  discountedFare: number;
  regularFare: number;
  verifiedDriver: boolean;
  notes: string;
}

interface ReturnLoadBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  onSelectReturnTrip?: (trip: ReturnTripListing) => void;
}

const INITIAL_BACKHAUL_TRIPS: ReturnTripListing[] = [
  {
    id: 'bh-101',
    driverName: 'Santosh Kulkarni',
    driverPhone: '+91 98221 44550',
    vehicleNumber: 'MH 12 QX 4821',
    vehicleType: 'Tata Ace (Chhota Hathi)',
    origin: 'Gultekdi Market Yard, Pune',
    destination: 'Baramati MIDC / Malegaon',
    departureTime: 'Today, 4:30 PM',
    availableCapacityKg: 650,
    discountPercentage: 40,
    discountedFare: 1450,
    regularFare: 2400,
    verifiedDriver: true,
    notes: 'Empty return after tomato drop. Clean bed, tarpaulin available.'
  },
  {
    id: 'bh-102',
    driverName: 'Ganesh Shinde',
    driverPhone: '+91 94220 88123',
    vehicleNumber: 'MH 11 AT 3190',
    vehicleType: 'Mahindra Bolero Maxi Truck',
    origin: 'Vashi APMC, Navi Mumbai',
    destination: 'Phaltan & Baramati Sugar Belt',
    departureTime: 'Tonight, 9:00 PM',
    availableCapacityKg: 1100,
    discountPercentage: 35,
    discountedFare: 3600,
    regularFare: 5500,
    verifiedDriver: true,
    notes: 'Returning from onion delivery. Can take fertilizers, machinery, or empty crates.'
  },
  {
    id: 'bh-103',
    driverName: 'Vikram Jadhav',
    driverPhone: '+91 98500 12349',
    vehicleNumber: 'MH 14 BN 7784',
    vehicleType: 'Ashok Leyland Dost+',
    origin: 'Hadapsar Grain Mandi, Pune',
    destination: 'Indapur & Solapur Highway',
    departureTime: 'Tomorrow, 7:00 AM',
    availableCapacityKg: 1400,
    discountPercentage: 45,
    discountedFare: 2100,
    regularFare: 3800,
    verifiedDriver: true,
    notes: 'Empty insulated reefer box. Ideal for dairy products, sweets, or seeds.'
  },
  {
    id: 'bh-104',
    driverName: 'Bapu Jagtap',
    driverPhone: '+91 97632 99014',
    vehicleNumber: 'MH 12 KP 5519',
    vehicleType: 'Piaggio Ape Extra',
    origin: 'Swargate Goods Shed, Pune',
    destination: 'Saswad & Jejuri Hub',
    departureTime: 'Today, 6:00 PM',
    availableCapacityKg: 400,
    discountPercentage: 35,
    discountedFare: 750,
    regularFare: 1150,
    verifiedDriver: true,
    notes: 'Quick parcel drop, FMCG boxes or hardware tools.'
  }
];

export const ReturnLoadBoardModal: React.FC<ReturnLoadBoardModalProps> = ({
  isOpen,
  onClose,
  language,
  onSelectReturnTrip
}) => {
  const [trips, setTrips] = useState<ReturnTripListing[]>(INITIAL_BACKHAUL_TRIPS);
  const [searchFilter, setSearchFilter] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);
  const [claimedTripId, setClaimedTripId] = useState<string | null>(null);

  // New post state
  const [newOrigin, setNewOrigin] = useState('');
  const [newDestination, setNewDestination] = useState('');
  const [newVehicle, setNewVehicle] = useState('Tata Ace');
  const [newCapacity, setNewCapacity] = useState('750');
  const [newDiscountedFare, setNewDiscountedFare] = useState('1500');
  const [newDeparture, setNewDeparture] = useState('Today, 5:00 PM');
  const [newDriverName, setNewDriverName] = useState('');
  const [newDriverPhone, setNewDriverPhone] = useState('');

  if (!isOpen) return null;

  const filteredTrips = trips.filter(t => 
    t.origin.toLowerCase().includes(searchFilter.toLowerCase()) ||
    t.destination.toLowerCase().includes(searchFilter.toLowerCase()) ||
    t.driverName.toLowerCase().includes(searchFilter.toLowerCase()) ||
    t.vehicleType.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const handlePostTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrigin || !newDestination || !newDriverName || !newDriverPhone) return;

    const post: ReturnTripListing = {
      id: 'bh-' + Date.now(),
      driverName: newDriverName,
      driverPhone: newDriverPhone,
      vehicleNumber: 'MH ' + Math.floor(10 + Math.random() * 40) + ' XX ' + Math.floor(1000 + Math.random() * 9000),
      vehicleType: newVehicle,
      origin: newOrigin,
      destination: newDestination,
      departureTime: newDeparture,
      availableCapacityKg: Number(newCapacity) || 500,
      discountPercentage: 40,
      discountedFare: Number(newDiscountedFare) || 1200,
      regularFare: Math.round((Number(newDiscountedFare) || 1200) * 1.6),
      verifiedDriver: true,
      notes: 'Driver posted live backhaul run.'
    };

    setTrips([post, ...trips]);
    setShowPostForm(false);
    // Reset
    setNewOrigin('');
    setNewDestination('');
    setNewDriverName('');
    setNewDriverPhone('');
  };

  const handleClaim = (trip: ReturnTripListing) => {
    setClaimedTripId(trip.id);
    if (onSelectReturnTrip) {
      onSelectReturnTrip(trip);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backhaul-title"
    >
      <div className="bg-warm-surface text-warm w-full max-w-4xl rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center shadow-inner">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 id="backhaul-title" className="text-base font-bold text-[#FFFFFF] flex items-center gap-2">
                {getTranslation(language, 'backhaul.title', 'Return-Trip "Backhaul" Board')}
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[#FFFFFF]">
                  30% - 45% Off
                </span>
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                {getTranslation(language, 'backhaul.subtitle', 'Eliminate empty truck miles between Pune / Mumbai mandis and rural talukas')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar & Search */}
        <div className="p-4 sm:px-6 border-b border-warm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-warm-surface-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              placeholder="Filter by city, route, or driver (e.g. Pune, Baramati, Phaltan)..."
              className="w-full text-xs pl-9 pr-4 py-2 bg-warm-surface border border-warm rounded-xl outline-none text-warm"
            />
            <Filter className="w-4 h-4 text-warm-muted absolute left-3 top-2.5" />
          </div>

          <button
            type="button"
            onClick={() => setShowPostForm(!showPostForm)}
            className="flex items-center justify-center space-x-1.5 px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>{showPostForm ? 'Hide Form' : getTranslation(language, 'backhaul.postReturn', 'Post Empty Return Trip')}</span>
          </button>
        </div>

        {/* Collapsible Post Empty Return Form */}
        {showPostForm && (
          <form onSubmit={handlePostTrip} className="p-5 bg-warm-primary-soft border-b border-warm animate-fade-in">
            <h3 className="text-xs font-bold text-warm uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-warm-primary" />
              Transporter: Post Your Available Return Capacity
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mb-3">
              <div>
                <label className="text-warm-muted block mb-1">Driver Name</label>
                <input
                  type="text"
                  required
                  value={newDriverName}
                  onChange={e => setNewDriverName(e.target.value)}
                  placeholder="e.g. Ramesh Patil"
                  className="w-full px-3 py-1.5 bg-warm-surface border border-warm rounded-lg text-warm"
                />
              </div>
              <div>
                <label className="text-warm-muted block mb-1">WhatsApp / Phone</label>
                <input
                  type="tel"
                  required
                  value={newDriverPhone}
                  onChange={e => setNewDriverPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3 py-1.5 bg-warm-surface border border-warm rounded-lg text-warm"
                />
              </div>
              <div>
                <label className="text-warm-muted block mb-1">Vehicle Type</label>
                <select
                  value={newVehicle}
                  onChange={e => setNewVehicle(e.target.value)}
                  className="w-full px-3 py-1.5 bg-warm-surface border border-warm rounded-lg text-warm"
                >
                  <option value="Tata Ace (Chhota Hathi)">Tata Ace (Chhota Hathi)</option>
                  <option value="Mahindra Bolero Maxi">Mahindra Bolero Maxi</option>
                  <option value="Piaggio Ape Extra">Piaggio Ape Extra</option>
                  <option value="Ashok Leyland Dost+">Ashok Leyland Dost+</option>
                  <option value="Eicher 14ft">Eicher 14ft</option>
                </select>
              </div>
              <div>
                <label className="text-warm-muted block mb-1">Empty From (Origin)</label>
                <input
                  type="text"
                  required
                  value={newOrigin}
                  onChange={e => setNewOrigin(e.target.value)}
                  placeholder="e.g. Pune Market Yard"
                  className="w-full px-3 py-1.5 bg-warm-surface border border-warm rounded-lg text-warm"
                />
              </div>
              <div>
                <label className="text-warm-muted block mb-1">Returning To (Destination)</label>
                <input
                  type="text"
                  required
                  value={newDestination}
                  onChange={e => setNewDestination(e.target.value)}
                  placeholder="e.g. Baramati Taluka"
                  className="w-full px-3 py-1.5 bg-warm-surface border border-warm rounded-lg text-warm"
                />
              </div>
              <div>
                <label className="text-warm-muted block mb-1">Discounted Return Fare (₹)</label>
                <input
                  type="number"
                  required
                  value={newDiscountedFare}
                  onChange={e => setNewDiscountedFare(e.target.value)}
                  placeholder="e.g. 1400"
                  className="w-full px-3 py-1.5 bg-warm-surface border border-warm rounded-lg text-warm font-mono"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowPostForm(false)}
                className="px-3 py-1.5 text-xs text-warm-muted hover:text-warm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 btn-brand-primary rounded-lg text-xs font-bold"
              >
                Publish to Backhaul Board
              </button>
            </div>
          </form>
        )}

        {/* Trips List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3 bg-warm-bg">
          {filteredTrips.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-warm bg-warm-surface">
              <AlertCircle className="w-10 h-10 text-warm-muted mx-auto mb-2" />
              <p className="text-sm font-semibold text-warm">No return trips found matching "{searchFilter}"</p>
              <p className="text-xs text-warm-muted mt-1">Try clearing your search or post your own return truck availability.</p>
              <button
                type="button"
                onClick={() => setSearchFilter('')}
                className="mt-3 px-3 py-1.5 btn-terracotta-outline text-xs font-medium rounded-lg"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            filteredTrips.map(trip => {
              const isClaimed = claimedTripId === trip.id;
              return (
                <div
                  key={trip.id}
                  className="p-4 rounded-2xl border border-warm hover:border-warm-primary bg-warm-surface transition-all shadow-warm-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-warm flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-warm-primary" />
                        {trip.vehicleType}
                      </span>
                      <span className="text-[10px] bg-warm-surface-2 text-warm-muted border border-warm px-2 py-0.5 rounded-md font-mono">
                        {trip.vehicleNumber}
                      </span>
                      {trip.verifiedDriver && (
                        <span className="text-[10px] badge-delivered px-2 py-0.5 rounded-md font-semibold flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> {getTranslation(language, 'backhaul.verifiedTransporter', 'Verified Transporter')}
                        </span>
                      )}
                    </div>

                    {/* Route */}
                    <div className="flex items-center space-x-2 text-xs font-semibold text-warm">
                      <div className="flex items-center space-x-1 text-warm-muted">
                        <MapPin className="w-3.5 h-3.5 text-warm-danger shrink-0" />
                        <span className="truncate max-w-[160px] sm:max-w-none">{trip.origin}</span>
                      </div>
                      <span className="text-warm-primary font-bold">→</span>
                      <div className="flex items-center space-x-1 text-warm-success">
                        <Navigation className="w-3.5 h-3.5 text-warm-success shrink-0" />
                        <span className="truncate max-w-[160px] sm:max-w-none">{trip.destination}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-warm-muted">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-warm-muted" /> {trip.departureTime}
                      </span>
                      <span>•</span>
                      <span>{getTranslation(language, 'backhaul.availableCapacity', 'Available Payload')}: <strong className="text-warm">{trip.availableCapacityKg} kg</strong></span>
                      <span>•</span>
                      <span>{getTranslation(language, 'common.driver', 'Driver')}: {trip.driverName}</span>
                    </div>

                    {trip.notes && (
                      <p className="text-[11px] text-warm-muted italic bg-warm-surface-2 border border-warm px-2.5 py-1 rounded-lg">
                        "{trip.notes}"
                      </p>
                    )}
                  </div>

                  {/* Pricing and Action */}
                  <div className="flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 pt-3 md:pt-0 border-warm shrink-0 gap-2">
                    <div className="text-left md:text-right">
                      <div className="flex items-center md:justify-end gap-1.5">
                        <span className="text-lg font-extrabold text-warm-primary font-mono">
                          ₹{trip.discountedFare.toLocaleString()}
                        </span>
                        <span className="text-xs text-warm-muted line-through">
                          ₹{trip.regularFare.toLocaleString()}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold badge-delivered px-1.5 py-0.5 rounded">
                        Save {trip.discountPercentage}%
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <a
                        href={`tel:${trip.driverPhone}`}
                        className="p-2 btn-terracotta-outline rounded-xl transition-colors"
                        title={getTranslation(language, 'backhaul.callDriver', 'Call Driver')}
                        aria-label={getTranslation(language, 'backhaul.callDriver', 'Call Driver')}
                      >
                        <Phone className="w-4 h-4 text-warm-primary" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleClaim(trip)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs ${
                          isClaimed
                            ? 'bg-[var(--success)] text-[#FFFFFF]'
                            : 'btn-brand-primary'
                        }`}
                      >
                        {isClaimed ? 'Slot Reserved ✓' : getTranslation(language, 'backhaul.bookLoad', 'Book Return Trip Load')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-warm bg-warm-surface-2 flex items-center justify-between text-xs text-warm-muted">
          <p>Verified returns reduce agricultural transport carbon & empty highway runs.</p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 btn-terracotta-outline rounded-xl font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
