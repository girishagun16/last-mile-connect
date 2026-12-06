import React from 'react';
import { 
  X, 
  MapPin, 
  Truck, 
  Navigation, 
  Clock, 
  Phone, 
  ShieldCheck, 
  Battery, 
  Gauge,
  CheckCircle2
} from 'lucide-react';
import { DeliveryRequest } from '../types';

interface LiveTrackingModalProps {
  delivery: DeliveryRequest | null;
  onClose: () => void;
}

export const LiveTrackingModal: React.FC<LiveTrackingModalProps> = ({ delivery, onClose }) => {
  if (!delivery) return null;

  const currentCoords = delivery.currentTransporterLocation || {
    latitude: (delivery.pickupLocation.latitude + delivery.deliveryLocation.latitude) / 2,
    longitude: (delivery.pickupLocation.longitude + delivery.deliveryLocation.longitude) / 2,
    speedKmh: delivery.status === 'IN_TRANSIT' ? 48 : 0,
    updatedAt: new Date().toISOString()
  };

  const statusPipeline = [
    { key: 'REQUESTED', label: 'Order Placed', time: '08:30 AM' },
    { key: 'ACCEPTED', label: 'Transporter Assigned', time: '08:45 AM' },
    { key: 'PICKUP_PENDING', label: 'Arrived at Farm', time: '09:50 AM' },
    { key: 'PICKED_UP', label: 'Loaded & Sealed', time: '10:15 AM' },
    { key: 'IN_TRANSIT', label: 'On Highway Route', time: '10:30 AM' },
    { key: 'DELIVERED', label: 'Delivered', time: 'In Progress' }
  ];

  const currentIdx = statusPipeline.findIndex(s => s.key === delivery.status);

  return (
    <div className="fixed inset-0 z-50 bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface text-warm rounded-3xl max-w-2xl w-full border border-warm shadow-warm-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 border-b border-warm flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 text-[#FFFFFF] border border-white/25 flex items-center justify-center font-bold">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-base text-[#FFFFFF]">{delivery.requestId}</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/15 text-[#FFFFFF] border border-white/25">
                  {delivery.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-[#EFF6F6]/90">{delivery.packageDetails.title}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Visual Route Canvas Map Simulator */}
          <div className="relative h-48 rounded-2xl bg-gradient-banner-peach border border-warm p-4 flex flex-col justify-between overflow-hidden shadow-warm-sm">
            {/* Grid Pattern overlay */}
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#779DA5_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <div className="relative z-10 flex justify-between items-center gap-2">
              <div className="flex items-center space-x-2 bg-warm-surface/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-warm text-xs shadow-warm-sm">
                <MapPin className="w-3.5 h-3.5 text-warm-primary" />
                <span className="font-bold text-warm">
                  {delivery.pickupLocation.villageOrCity} ({delivery.pickupLocation.district})
                </span>
              </div>

              <div className="flex items-center space-x-2 bg-warm-surface/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-warm text-xs shadow-warm-sm">
                <MapPin className="w-3.5 h-3.5 text-warm-accent" />
                <span className="font-bold text-warm">
                  {delivery.deliveryLocation.villageOrCity} ({delivery.deliveryLocation.district})
                </span>
              </div>
            </div>

            {/* Simulated Animated Road Line & Truck */}
            <div className="relative z-10 my-auto py-2">
              <div className="relative w-full h-2 bg-warm-surface border border-warm rounded-full overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-gradient-warm-brand w-3/5 rounded-full"></div>
              </div>

              {/* Truck Icon moving */}
              <div className="absolute top-1/2 left-[60%] -translate-y-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="p-2 rounded-xl bg-[var(--btn-bg)] text-[#FFFFFF] font-bold shadow-warm animate-bounce">
                  <Truck className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-warm mt-1 bg-warm-surface px-2 py-0.5 rounded border border-warm shadow-warm-sm">
                  Live GPS Ping
                </span>
              </div>
            </div>

            {/* Telemetry bottom bar */}
            <div className="relative z-10 flex justify-between items-center text-xs text-warm">
              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1 font-semibold">
                  <Gauge className="w-3.5 h-3.5 text-warm-primary" />
                  <span>{currentCoords.speedKmh || 45} km/h</span>
                </span>
                <span className="flex items-center space-x-1 font-semibold">
                  <Battery className="w-3.5 h-3.5 text-warm-success" />
                  <span>88% Battery</span>
                </span>
              </div>
              <span className="text-[11px] font-mono text-warm-muted">
                Lat: {currentCoords.latitude.toFixed(4)}, Lng: {currentCoords.longitude.toFixed(4)}
              </span>
            </div>
          </div>

          {/* Assigned Transporter Info */}
          <div className="p-4 rounded-2xl bg-warm-surface-2 border border-warm flex justify-between items-center gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-warm-primary text-[#FFFFFF] font-bold flex items-center justify-center text-sm shadow-warm-sm">
                {delivery.transporterName ? delivery.transporterName.charAt(0) : 'T'}
              </div>
              <div>
                <p className="font-bold text-sm text-warm">{delivery.transporterName || 'Pending Driver'}</p>
                <p className="text-xs text-warm-muted">Verified Commercial Driver • {delivery.preferredVehicleType.replace(/_/g, ' ')}</p>
              </div>
            </div>

            {delivery.transporterPhone && (
              <a
                href={`tel:${delivery.transporterPhone}`}
                className="btn-brand-primary px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Driver</span>
              </a>
            )}
          </div>

          {/* Timestamped Status Timeline */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-warm-muted mb-3">
              Delivery Progress Milestones
            </h4>
            <div className="space-y-3">
              {statusPipeline.map((step, idx) => {
                const isPassed = currentIdx >= idx;
                const isCurrent = currentIdx === idx;

                return (
                  <div key={step.key} className="flex items-start space-x-3 text-xs">
                    <div className="pt-0.5">
                      {isPassed ? (
                        <CheckCircle2 className="w-4 h-4 text-warm-primary" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-warm"></div>
                      )}
                    </div>
                    <div className="flex-1 flex justify-between items-baseline">
                      <p className={`font-semibold ${isCurrent ? 'text-warm-primary font-bold' : isPassed ? 'text-warm' : 'text-warm-muted'}`}>
                        {step.label}
                      </p>
                      <span className="text-[10px] text-warm-muted">{step.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
