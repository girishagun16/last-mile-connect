import React, { useState } from 'react';
import { DeliveryRequest, AppLanguage } from '../types';
import { getTranslation } from '../utils/i18n';
import { 
  Search, 
  MapPin, 
  Truck, 
  Clock, 
  Phone, 
  CheckCircle2, 
  Package, 
  X, 
  KeyRound, 
  ShieldCheck, 
  FileText,
  AlertCircle
} from 'lucide-react';

interface TrackDeliveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  deliveries: DeliveryRequest[];
  initialTrackingId?: string;
  onOpenSos?: (delivery: DeliveryRequest) => void;
}

export const TrackDeliveryModal: React.FC<TrackDeliveryModalProps> = ({
  isOpen,
  onClose,
  language,
  deliveries,
  initialTrackingId = '',
  onOpenSos
}) => {
  const [searchId, setSearchId] = useState(initialTrackingId);
  const [searchedDelivery, setSearchedDelivery] = useState<DeliveryRequest | null>(() => {
    if (!initialTrackingId) return deliveries[0] || null;
    return deliveries.find(d => 
      d.requestId.toLowerCase() === initialTrackingId.toLowerCase() ||
      d.id.toLowerCase() === initialTrackingId.toLowerCase()
    ) || null;
  });

  if (!isOpen) return null;

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchId.trim().toLowerCase();
    if (!query) return;

    const found = deliveries.find(d => 
      d.requestId.toLowerCase() === query ||
      d.id.toLowerCase() === query ||
      d.packageDetails.title.toLowerCase().includes(query)
    );
    setSearchedDelivery(found || null);
  };

  const getStepProgress = (status: DeliveryRequest['status']) => {
    switch (status) {
      case 'REQUESTED': return 1;
      case 'ACCEPTED': return 2;
      case 'PICKUP_PENDING': return 2.5;
      case 'PICKED_UP': return 3;
      case 'IN_TRANSIT': return 4;
      case 'DELIVERED': return 5;
      default: return 0;
    }
  };

  const steps = [
    { label: 'Booking Placed', desc: 'Request broadcasted to local transporters' },
    { label: 'Transporter Assigned', desc: 'Driver confirmed trip & scheduled pickup' },
    { label: 'Cargo Loaded', desc: 'Inspected & sealed with tarpaulin' },
    { label: 'In Transit', desc: 'Live highway GPS tracking enabled' },
    { label: 'Delivered (POD)', desc: 'OTP verified & recipient signed off' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-3xl max-h-[90vh] flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <Search className="w-5 h-5 text-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                {getTranslation(language, 'trackTitle', 'Track by Delivery ID')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                {getTranslation(language, 'trackSubtitle', 'Enter your unique Last Mile Connect ID (e.g. LMC-2026-8941)')}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-[#FFFFFF] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar & Quick Suggestions */}
        <div className="p-4 bg-warm-surface-2 border-b border-warm">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Package className="w-4 h-4 text-warm-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchId}
                onChange={e => setSearchId(e.target.value)}
                placeholder="Enter Delivery ID (e.g. LMC-2026-8941, LMC-2026-8942)..."
                className="w-full pl-9 pr-4 py-2.5 bg-warm-surface border border-warm rounded-xl text-sm font-mono focus:outline-hidden text-warm"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 btn-brand-primary rounded-xl text-xs font-semibold transition-colors shadow-xs"
            >
              {getTranslation(language, 'trackButton', 'Track')}
            </button>
          </form>

          {/* Quick ID Chips */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-warm-muted">
            <span className="font-medium text-warm">Sample Active IDs:</span>
            {deliveries.slice(0, 3).map(del => (
              <button
                key={del.id}
                onClick={() => {
                  setSearchId(del.requestId);
                  setSearchedDelivery(del);
                }}
                className="px-2 py-0.5 bg-warm-surface hover:bg-warm-primary-soft text-warm border border-warm rounded-md font-mono text-[11px] transition-colors"
              >
                {del.requestId} ({del.packageDetails.title.substring(0, 16)}...)
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-warm-bg">
          {!searchedDelivery ? (
            <div className="py-12 text-center text-warm-muted">
              <Package className="w-12 h-12 mx-auto text-warm-muted opacity-40 mb-3" />
              <p className="font-semibold text-warm">No matching shipment found</p>
              <p className="text-xs text-warm-muted mt-1">Please verify the Tracking ID or select one of the active IDs above.</p>
            </div>
          ) : (
            <div className="space-y-6">

              {/* Status Header Card */}
              <div className="bg-warm-surface rounded-2xl border border-warm p-5 shadow-warm-sm flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base font-bold text-warm">
                      {searchedDelivery.requestId}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold badge-delivered">
                      {getTranslation(language, searchedDelivery.status, searchedDelivery.status.replace(/_/g, ' '))}
                    </span>
                    {searchedDelivery.deliveryType === 'EXPRESS' && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold badge-in-transit uppercase">
                        Express Transit
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-warm-muted mt-1">
                    {searchedDelivery.packageDetails.title}
                  </h3>
                </div>

                {/* Customer Verification OTP Badge */}
                {searchedDelivery.status !== 'DELIVERED' && searchedDelivery.deliveryOtp && (
                  <div className="bg-warm-primary-soft border border-warm-primary px-3 py-2 rounded-xl text-center">
                    <div className="text-[10px] font-semibold text-warm uppercase tracking-wider flex items-center gap-1 justify-center">
                      <KeyRound className="w-3 h-3 text-warm-primary" /> Delivery Verification OTP
                    </div>
                    <div className="text-lg font-mono font-black text-warm tracking-widest">
                      {searchedDelivery.deliveryOtp}
                    </div>
                    <div className="text-[10px] text-warm-muted">Share with driver only upon arrival</div>
                  </div>
                )}
              </div>

              {/* Progress Milestones */}
              <div className="bg-warm-surface p-5 rounded-2xl border border-warm">
                <div className="relative">
                  {/* Step bar */}
                  <div className="space-y-4">
                    {steps.map((st, i) => {
                      const currentProgress = getStepProgress(searchedDelivery.status);
                      const isComplete = currentProgress >= i + 1;
                      const isCurrent = Math.floor(currentProgress) === i + 1 || (currentProgress > i && currentProgress < i + 1);

                      return (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                              isComplete 
                                ? 'bg-[var(--btn-bg)] text-[#FFFFFF]' 
                                : isCurrent 
                                ? 'bg-[var(--warning)] text-[#FFFFFF] animate-pulse' 
                                : 'bg-warm-surface-3 text-warm-muted'
                            }`}>
                              {isComplete ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                            </div>
                            {i < steps.length - 1 && (
                              <div className={`w-0.5 h-6 mt-1 ${isComplete ? 'bg-[var(--btn-bg)]' : 'bg-[var(--border-color)]'}`} />
                            )}
                          </div>
                          <div>
                            <p className={`text-xs font-bold ${isComplete || isCurrent ? 'text-warm' : 'text-warm-muted'}`}>
                              {st.label}
                            </p>
                            <p className="text-[11px] text-warm-muted">{st.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Origin & Destination Locations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-warm-surface p-4 rounded-xl border border-warm shadow-warm-sm">
                  <div className="text-[11px] font-semibold text-warm-primary flex items-center gap-1.5 mb-1.5 uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" /> Pickup Point
                  </div>
                  <div className="font-bold text-warm text-sm">{searchedDelivery.pickupLocation.villageOrCity}, {searchedDelivery.pickupLocation.district}</div>
                  <div className="text-xs text-warm-muted mt-0.5">{searchedDelivery.pickupLocation.addressLine}</div>
                  {searchedDelivery.pickupLocation.hubName && (
                    <div className="mt-2 text-[11px] chip-pickup px-2 py-0.5 rounded-md inline-block font-medium">
                      Hub: {searchedDelivery.pickupLocation.hubName}
                    </div>
                  )}
                </div>

                <div className="bg-warm-surface p-4 rounded-xl border border-warm shadow-warm-sm">
                  <div className="text-[11px] font-semibold text-warm-accent flex items-center gap-1.5 mb-1.5 uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" /> Destination Drop
                  </div>
                  <div className="font-bold text-warm text-sm">{searchedDelivery.deliveryLocation.villageOrCity}, {searchedDelivery.deliveryLocation.district}</div>
                  <div className="text-xs text-warm-muted mt-0.5">{searchedDelivery.deliveryLocation.addressLine}</div>
                  {searchedDelivery.deliveryLocation.hubName && (
                    <div className="mt-2 text-[11px] chip-delivery px-2 py-0.5 rounded-md inline-block font-medium">
                      Hub: {searchedDelivery.deliveryLocation.hubName}
                    </div>
                  )}
                </div>
              </div>

              {/* Transporter Details */}
              {searchedDelivery.transporterName && (
                <div className="bg-warm-surface p-4 rounded-xl border border-warm shadow-warm-sm flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-warm-primary-soft flex items-center justify-center">
                      <Truck className="w-5 h-5 text-warm-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-warm-muted">Assigned Driver & Vehicle</div>
                      <div className="font-bold text-warm text-sm">{searchedDelivery.transporterName}</div>
                      <div className="text-xs text-warm-muted">
                        {searchedDelivery.preferredVehicleType.replace(/_/g, ' ')}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {searchedDelivery.transporterPhone && (
                      <a
                        href={`tel:${searchedDelivery.transporterPhone}`}
                        className="px-3 py-1.5 btn-terracotta-outline rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-warm-primary" /> Call Driver
                      </a>
                    )}
                    {onOpenSos && (
                      <button
                        onClick={() => onOpenSos(searchedDelivery)}
                        className="px-3 py-1.5 badge-danger rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-warm-danger" /> Help / SOS
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Proof of Delivery Card if completed */}
              {searchedDelivery.proofOfDelivery && (
                <div className="badge-delivered rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-warm-success font-bold text-xs uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-warm-success" /> Proof of Delivery (POD) Confirmed
                  </div>
                  <div className="text-xs text-warm space-y-1">
                    <div>Recipient: <strong>{searchedDelivery.proofOfDelivery.recipientName}</strong> ({searchedDelivery.proofOfDelivery.recipientPhone})</div>
                    <div>Delivered At: <strong>{new Date(searchedDelivery.proofOfDelivery.confirmedAt).toLocaleString()}</strong></div>
                    {searchedDelivery.proofOfDelivery.transporterNotes && (
                      <div className="text-warm-muted italic mt-1">&quot;{searchedDelivery.proofOfDelivery.transporterNotes}&quot;</div>
                    )}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-warm-surface-2 border-t border-warm flex items-center justify-between text-xs text-warm-muted">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-warm-primary" />
            <span>Real-time tracking updates every 60 seconds with rural carrier triangulation.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 btn-terracotta-outline rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
