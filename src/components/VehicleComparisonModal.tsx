import React from 'react';
import { AppLanguage, VehicleType } from '../types';
import { VEHICLE_TYPES, getVehicleName } from '../data/maharashtra-locations';
import { getTranslation } from '../utils/i18n';
import { Truck, Snowflake, Check, AlertTriangle, X, ShieldCheck, Clock, Gauge } from 'lucide-react';

interface VehicleComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  totalWeightKg: number;
  distanceKm: number;
  isPerishable: boolean;
  selectedVehicle: VehicleType;
  onSelectVehicle: (v: VehicleType) => void;
}

export const VehicleComparisonModal: React.FC<VehicleComparisonModalProps> = ({
  isOpen,
  onClose,
  language,
  totalWeightKg,
  distanceKm,
  isPerishable,
  selectedVehicle,
  onSelectVehicle
}) => {
  if (!isOpen) return null;

  const weightInQuintals = Math.max(0.1, totalWeightKg / 100);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-3xl shadow-warm-lg w-full max-w-4xl border border-warm overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <Truck className="w-5 h-5 text-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                {language === 'mr' ? 'वाहनांची तुलना (भाडे व क्षमता)' : language === 'hi' ? 'वाहनों की तुलना (किराया एवं क्षमता)' : 'Side-by-Side Vehicle Comparison'}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                {language === 'mr' 
                  ? `मार्ग अंतर: ${distanceKm} किमी • एकूण भार: ${totalWeightKg} किलो (${weightInQuintals.toFixed(1)} क्विंटल)`
                  : language === 'hi'
                  ? `मार्ग दूरी: ${distanceKm} किमी • कुल भार: ${totalWeightKg} किलो (${weightInQuintals.toFixed(1)} क्विंटल)`
                  : `Route distance: ${distanceKm} km • Consignment load: ${totalWeightKg} kg (${weightInQuintals.toFixed(1)} Qtl)`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center text-[#FFFFFF] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Table / Cards */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          <div className="text-xs text-warm-muted mb-2">
            {language === 'mr'
              ? 'खालीलपैकी तुमच्या शेतीमालासाठी सर्वात किफायतशीर व सुरक्षित वाहन निवडा:'
              : language === 'hi'
              ? 'अपनी कृषि उपज के लिए सबसे किफायती और सुरक्षित वाहन चुनें:'
              : 'Compare freight cost, cost-per-quintal, and deck fit to choose the best transport:'}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {VEHICLE_TYPES.map(v => {
              const fits = v.capacityKg >= totalWeightKg;
              const utilization = Math.min(100, Math.round((totalWeightKg / v.capacityKg) * 100));
              const isSelected = selectedVehicle === v.id;
              
              // Estimated price for this vehicle
              const baseFare = 120;
              const distCost = Math.round(distanceKm * v.ratePerKm);
              const reeferCost = v.isRefrigerated ? 350 : 0;
              const preTax = (baseFare + distCost + Math.max(0, totalWeightKg - 50) * 0.8) * (v.multiplier * 0.85) + reeferCost;
              const estFare = Math.round(Math.max(250, preTax * 1.05));
              const costPerQuintal = Math.round(estFare / weightInQuintals);
              const estTimeHours = Math.max(1, Math.round((distanceKm / 42) * 10) / 10);

              return (
                <div
                  key={v.id}
                  onClick={() => {
                    onSelectVehicle(v.id);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-warm-primary bg-warm-primary-soft ring-2 ring-[#BBD5D9]'
                      : 'border-warm bg-warm-surface hover:border-warm-primary'
                  }`}
                >
                  {/* Selected / Recommendation Tag */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-warm flex items-center gap-1.5">
                      {v.isRefrigerated ? (
                        <Snowflake className="w-4 h-4 text-warm-accent animate-spin" />
                      ) : (
                        <Truck className="w-4 h-4 text-warm-primary" />
                      )}
                      <span>{getVehicleName(v.id, language)}</span>
                    </span>

                    {isSelected && (
                      <span className="bg-[var(--btn-bg)] text-[#FFFFFF] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Selected
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] text-warm-muted space-y-1 mb-3">
                    <div className="flex justify-between">
                      <span>Max Payload:</span>
                      <strong className="text-warm">{v.capacity}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Deck Dimensions:</span>
                      <span className="text-warm font-mono text-[10px]">{v.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Transit ETA:</span>
                      <span className="text-warm flex items-center gap-1">
                        <Clock className="w-3 h-3 text-warm-primary" />
                        ~{estTimeHours} hrs
                      </span>
                    </div>
                  </div>

                  {/* Load Utilization Bar */}
                  <div className="space-y-1 py-2 border-t border-warm mb-3">
                    <div className="flex justify-between text-[10px] font-semibold">
                      <span className="text-warm-muted">Payload Fill:</span>
                      <span className={fits ? 'text-warm-success' : 'text-warm-danger'}>
                        {utilization}% ({fits ? 'Capacity OK' : 'Overweight!'})
                      </span>
                    </div>
                    <div className="w-full bg-warm-surface-2 h-2 rounded-full overflow-hidden border border-warm">
                      <div
                        className={`h-full rounded-full transition-all ${
                          !fits ? 'bg-[var(--danger)]' : utilization > 85 ? 'bg-[var(--warning)]' : 'bg-[var(--btn-bg)]'
                        }`}
                        style={{ width: `${Math.min(100, utilization)}%` }}
                      />
                    </div>
                  </div>

                  {/* Price Breakdown Footer */}
                  <div className="pt-2 border-t border-warm flex items-end justify-between">
                    <div>
                      <div className="text-[10px] text-warm-muted">Total Fare:</div>
                      <div className="text-lg font-extrabold text-warm">
                        ₹{estFare.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-warm-muted">Rate / Quintal:</div>
                      <div className="text-xs font-bold text-warm-primary">
                        ₹{costPerQuintal}/Qtl
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectVehicle(v.id);
                      onClose();
                    }}
                    className={`mt-3 w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                      isSelected
                        ? 'btn-brand-primary'
                        : 'btn-terracotta-outline'
                    }`}
                  >
                    {isSelected ? 'Currently Selected' : 'Choose This Vehicle'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-warm-surface-2 p-4 border-t border-warm flex items-center justify-between text-xs text-warm-muted">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-warm-primary" />
            <span>All vehicles are verified with RTO commercial permits & Fastag toll clearance.</span>
          </div>
          <button
            onClick={onClose}
            className="btn-brand-primary px-5 py-2 rounded-xl font-bold text-xs"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
