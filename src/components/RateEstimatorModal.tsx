import React, { useState } from 'react';
import { 
  Calculator, 
  X, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  ArrowRight, 
  Bookmark, 
  CheckCircle, 
  TrendingDown, 
  Sparkles,
  Info
} from 'lucide-react';
import { AppLanguage } from '../types';
import { localHistoryService } from '../utils/localHistory';
import { getTranslation } from '../utils/i18n';

interface RateEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  onUseEstimate?: (data: {
    origin: string;
    destination: string;
    weight: number;
    vehicle: string;
    estimatedCost: number;
  }) => void;
}

const VEHICLE_OPTIONS = [
  { id: 'ape', name: 'Piaggio Ape Extra (3-Wheeler)', capacityKg: 500, baseFare: 450, ratePerKm: 16, icon: '🛺' },
  { id: 'ace', name: 'Tata Ace (Chhota Hathi)', capacityKg: 750, baseFare: 650, ratePerKm: 22, icon: '🛻' },
  { id: 'bolero', name: 'Mahindra Bolero Maxi Truck', capacityKg: 1200, baseFare: 950, ratePerKm: 28, icon: '🚚' },
  { id: 'dost', name: 'Ashok Leyland Dost+', capacityKg: 1500, baseFare: 1100, ratePerKm: 32, icon: '🚛' },
  { id: 'eicher', name: 'Eicher Pro 14ft (Heavy Consignment)', capacityKg: 3500, baseFare: 2200, ratePerKm: 48, icon: '🚜' }
];

const ROUTE_PRESETS = [
  { origin: 'Baramati Agro Market, MIDC', destination: 'Market Yard (Gultekdi), Pune', km: 104, toll: 120 },
  { origin: 'Indapur Milk Chilling Centre', destination: 'Hadapsar Processing Unit, Pune', km: 132, toll: 180 },
  { origin: 'Phaltan Sugar Belt', destination: 'Vashi APMC Navi Mumbai', km: 248, toll: 460 },
  { origin: 'Satara Strawberry Hub', destination: 'Gultekdi Mandi, Pune', km: 112, toll: 130 },
  { origin: 'Nashik Onion Mandi', destination: 'Kalyan Wholesale Market', km: 145, toll: 210 },
  { origin: 'Solapur Pomegranate Center', destination: 'Pune Swargate Depot', km: 245, toll: 380 }
];

export const RateEstimatorModal: React.FC<RateEstimatorModalProps> = ({
  isOpen,
  onClose,
  language,
  onUseEstimate
}) => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customOrigin, setCustomOrigin] = useState(ROUTE_PRESETS[0].origin);
  const [customDestination, setCustomDestination] = useState(ROUTE_PRESETS[0].destination);
  const [distanceKm, setDistanceKm] = useState(ROUTE_PRESETS[0].km);
  const [tollFee, setTollFee] = useState(ROUTE_PRESETS[0].toll);
  const [cargoWeightKg, setCargoWeightKg] = useState(500);
  const [vehicleId, setVehicleId] = useState('ace');
  const [isPerishable, setIsPerishable] = useState(true);
  const [isConsolidated, setIsConsolidated] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const currentVehicle = VEHICLE_OPTIONS.find(v => v.id === vehicleId) || VEHICLE_OPTIONS[1];

  // Price calculations
  const baseRate = currentVehicle.baseFare;
  const distanceFare = Math.round(distanceKm * currentVehicle.ratePerKm);
  const weightSurcharge = cargoWeightKg > currentVehicle.capacityKg 
    ? Math.round((cargoWeightKg - currentVehicle.capacityKg) * 3.5) 
    : 0;
  const perishableSurcharge = isPerishable ? Math.round(distanceFare * 0.15) : 0;
  const subtotal = baseRate + distanceFare + weightSurcharge + perishableSurcharge + tollFee;
  
  // Shared load / consolidation saving (30% discount on transport component)
  const consolidationSavings = isConsolidated ? Math.round((distanceFare + baseRate) * 0.30) : 0;
  const finalEstimate = subtotal - consolidationSavings;

  const handleApplyPreset = (index: number) => {
    setSelectedPresetIndex(index);
    const p = ROUTE_PRESETS[index];
    setCustomOrigin(p.origin);
    setCustomDestination(p.destination);
    setDistanceKm(p.km);
    setTollFee(p.toll);
    setSavedSuccess(false);
  };

  const handleSaveToBookmarks = () => {
    localHistoryService.saveBookmark({
      title: `${customOrigin.split(',')[0]} to ${customDestination.split(',')[0]}`,
      pickupLocation: customOrigin,
      dropLocation: customDestination,
      cargoType: isPerishable ? 'Fresh Farm Produce (Perishable)' : 'Standard Rural Freight',
      approxWeightKg: cargoWeightKg,
      vehicleType: currentVehicle.name,
      estimatedPrice: finalEstimate
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rate-estimator-title"
      dir={language === 'ur' ? 'rtl' : 'ltr'}
    >
      <div className="bg-warm-surface text-warm w-full max-w-3xl rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center shadow-inner">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 id="rate-estimator-title" className="text-base font-bold text-[#FFFFFF] flex items-center gap-2">
                {getTranslation(language, 'estimator.title', 'Freight & Highway Toll Estimator')}
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[#FFFFFF]">
                  Fastag
                </span>
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                {getTranslation(language, 'estimator.subtitle', 'Real-time transparent freight calculator with Fastag highway toll estimates')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close estimator"
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 bg-warm-bg">
          {/* Quick Route Presets */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-warm-muted block mb-2">
              {getTranslation(language, 'estimator.selectPreset', 'Select Pre-configured Route')}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ROUTE_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(idx)}
                  className={`text-left p-2.5 rounded-xl border text-xs transition-all ${
                    selectedPresetIndex === idx
                      ? 'border-warm-primary bg-warm-primary-soft text-warm font-semibold shadow-warm-sm'
                      : 'border-warm hover:border-warm-primary bg-warm-surface text-warm'
                  }`}
                >
                  <p className="truncate font-medium">{p.origin.split(',')[0]} → {p.destination.split(',')[0]}</p>
                  <p className="text-[10px] text-warm-muted">{p.km} km • ₹{p.toll} Toll</p>
                </button>
              ))}
            </div>
          </div>

          {/* Route Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-warm-surface p-4 rounded-2xl border border-warm">
            <div>
              <label className="text-xs font-medium text-warm flex items-center gap-1.5 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-warm-primary" />
                {getTranslation(language, 'estimator.pickupMandi', 'Pickup Location / Mandi')}
              </label>
              <input
                type="text"
                value={customOrigin}
                onChange={e => setCustomOrigin(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-xl outline-none text-warm"
                placeholder="e.g. Baramati Grape Cluster"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-warm flex items-center gap-1.5 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-warm-danger" />
                {getTranslation(language, 'estimator.dropMandi', 'Drop Destination')}
              </label>
              <input
                type="text"
                value={customDestination}
                onChange={e => setCustomDestination(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-xl outline-none text-warm"
                placeholder="e.g. Gultekdi Mandi, Pune"
              />
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-1">
                <label className="text-xs font-medium text-warm block mb-1">
                  {getTranslation(language, 'estimator.distance', 'Distance (km)')}
                </label>
                <input
                  type="number"
                  min="5"
                  max="1000"
                  value={distanceKm}
                  onChange={e => setDistanceKm(Math.max(1, Number(e.target.value)))}
                  className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-xl outline-none text-warm font-mono"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs font-medium text-warm block mb-1">
                  {getTranslation(language, 'estimator.tollFee', 'Fastag Highway Toll (₹)')}
                </label>
                <input
                  type="number"
                  min="0"
                  max="3000"
                  value={tollFee}
                  onChange={e => setTollFee(Math.max(0, Number(e.target.value)))}
                  className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-xl outline-none text-warm font-mono"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-warm block mb-1">
                {getTranslation(language, 'estimator.weight', 'Cargo Weight (kg)')}: <span className="font-bold text-warm-primary">{cargoWeightKg} kg</span>
              </label>
              <input
                type="range"
                min="50"
                max="4000"
                step="50"
                value={cargoWeightKg}
                onChange={e => setCargoWeightKg(Number(e.target.value))}
                className="w-full accent-[var(--btn-bg)] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-warm-muted">
                <span>50 kg</span>
                <span>1,000 kg</span>
                <span>2,500 kg</span>
                <span>4,000 kg</span>
              </div>
            </div>
          </div>

          {/* Vehicle Type Selection */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-warm-muted block mb-2">
              {getTranslation(language, 'estimator.vehicleClass', 'Select Vehicle Class')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {VEHICLE_OPTIONS.map(v => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVehicleId(v.id)}
                  className={`text-left p-3 rounded-2xl border transition-all flex items-start space-x-2.5 ${
                    vehicleId === v.id
                      ? 'border-warm-primary bg-warm-primary-soft ring-1 ring-[var(--btn-bg)]'
                      : 'border-warm hover:border-warm-primary bg-warm-surface'
                  }`}
                >
                  <span className="text-2xl">{v.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-warm truncate">{v.name}</p>
                    <p className="text-[11px] text-warm-muted">
                      {getTranslation(language, 'delivery.weightKg', 'Weight')} &le; {v.capacityKg} kg
                    </p>
                    <p className="text-[11px] font-semibold text-warm-primary mt-0.5">
                      ₹{v.baseFare} + ₹{v.ratePerKm}/km
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Toggles: Perishable Cold Transit & Load Consolidation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-center justify-between p-3 rounded-2xl border border-warm bg-warm-surface cursor-pointer hover:border-warm-primary">
              <div className="pr-3">
                <p className="text-xs font-bold text-warm">
                  {getTranslation(language, 'delivery.perishable', 'Perishable (Requires Ventilation / Cold-Chain)')}
                </p>
                <p className="text-[10px] text-warm-muted">
                  {getTranslation(language, 'delivery.perishableCharge', 'Perishable Handling Surcharge')} (+15%)
                </p>
              </div>
              <input
                type="checkbox"
                checked={isPerishable}
                onChange={e => setIsPerishable(e.target.checked)}
                className="w-4 h-4 rounded accent-[var(--btn-bg)]"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl border border-warm-primary bg-warm-primary-soft cursor-pointer">
              <div className="pr-3">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-bold text-warm">
                    {getTranslation(language, 'estimator.sharedDiscount', 'Consolidation Shared Load Discount (-30%)')}
                  </p>
                </div>
                <p className="text-[10px] text-warm-muted">
                  {getTranslation(language, 'landing.statSavingsSub', 'Via load consolidation')}
                </p>
              </div>
              <input
                type="checkbox"
                checked={isConsolidated}
                onChange={e => setIsConsolidated(e.target.checked)}
                className="w-4 h-4 rounded accent-[var(--btn-bg)]"
              />
            </label>
          </div>

          {/* Pricing Calculation Summary Box */}
          <div className="bg-gradient-modal-rose text-[#FFFFFF] rounded-3xl p-5 shadow-warm-lg border border-white/15">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/20 pb-4">
              <div>
                <p className="text-xs text-[#EFF6F6]/80 uppercase tracking-wider font-semibold">
                  {getTranslation(language, 'estimator.totalFreight', 'Total Estimated Freight')}
                </p>
                <div className="flex items-baseline space-x-2 mt-0.5">
                  <span className="text-3xl font-extrabold text-[#FFFFFF] font-mono">₹{finalEstimate.toLocaleString()}</span>
                  {isConsolidated && (
                    <span className="text-xs text-[#EFF6F6]/70 line-through">₹{subtotal.toLocaleString()}</span>
                  )}
                </div>
              </div>
              {isConsolidated && (
                <div className="flex items-center space-x-2 px-3 py-1.5 bg-white/15 border border-white/25 rounded-xl text-[#FFFFFF] text-xs">
                  <TrendingDown className="w-4 h-4" />
                  <span>{getTranslation(language, 'landing.statSavings', 'Farmer Freight Savings')}: <strong>₹{consolidationSavings.toLocaleString()}</strong></span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs">
              <div>
                <p className="text-[#EFF6F6]/80 text-[10px]">{getTranslation(language, 'estimator.baseFreight', 'Base Freight')}</p>
                <p className="font-semibold font-mono text-[#FFFFFF]">₹{baseRate}</p>
              </div>
              <div>
                <p className="text-[#EFF6F6]/80 text-[10px]">{getTranslation(language, 'estimator.distanceTransit', 'Distance Transit Charge')} ({distanceKm} km)</p>
                <p className="font-semibold font-mono text-[#FFFFFF]">₹{distanceFare}</p>
              </div>
              <div>
                <p className="text-[#EFF6F6]/80 text-[10px]">{getTranslation(language, 'estimator.tolls', 'Estimated Highway Tolls')}</p>
                <p className="font-semibold font-mono text-[#FFFFFF]">₹{tollFee}</p>
              </div>
              <div>
                <p className="text-[#EFF6F6]/80 text-[10px]">{getTranslation(language, 'delivery.perishableCharge', 'Perishable Surcharge')}</p>
                <p className="font-semibold font-mono text-[#FFFFFF]">₹{perishableSurcharge}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:px-6 border-t border-warm bg-warm-surface-2 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSaveToBookmarks}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl btn-terracotta-outline text-xs font-semibold transition-colors"
          >
            {savedSuccess ? (
              <>
                <CheckCircle className="w-4 h-4 text-warm-success" />
                <span className="text-warm-success font-bold">{getTranslation(language, 'common.copied', 'Saved!')}</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4 text-warm-muted" />
                <span>{getTranslation(language, 'estimator.saveHistory', 'Save to Route History')}</span>
              </>
            )}
          </button>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-medium text-warm-muted hover:text-warm"
            >
              {getTranslation(language, 'common.close', 'Close')}
            </button>
            <button
              type="button"
              onClick={() => {
                if (onUseEstimate) {
                  onUseEstimate({
                    origin: customOrigin,
                    destination: customDestination,
                    weight: cargoWeightKg,
                    vehicle: currentVehicle.name,
                    estimatedCost: finalEstimate
                  });
                }
                onClose();
              }}
              className="flex items-center space-x-2 px-5 py-2.5 btn-brand-primary rounded-xl text-xs font-bold transition-all"
            >
              <span>{getTranslation(language, 'estimator.applyBooking', 'Apply to Booking Form')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
