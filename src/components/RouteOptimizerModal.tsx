import React, { useState, useMemo } from 'react';
import { DeliveryRequest, AppLanguage } from '../types';
import { optimizeDeliverySequence, RouteOptimizationResult } from '../utils/routeOptimizer';
import { queryMapsGrounding, GroundedPlace } from '../services/mapsGrounding';
import { getTranslation } from '../utils/i18n';
import { 
  Navigation, 
  X, 
  Fuel, 
  IndianRupee, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Package, 
  TrendingUp, 
  ArrowDown, 
  Sparkles, 
  Phone,
  Layers,
  ExternalLink,
  Loader2,
  Compass
} from 'lucide-react';

interface RouteOptimizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  activeDeliveries: DeliveryRequest[];
  onApplyRouteSequence?: (result: RouteOptimizationResult) => void;
}

export const RouteOptimizerModal: React.FC<RouteOptimizerModalProps> = ({
  isOpen,
  onClose,
  language,
  activeDeliveries,
  onApplyRouteSequence
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => activeDeliveries.map(d => d.id));
  const [isCheckingMaps, setIsCheckingMaps] = useState(false);
  const [groundedRoutePlaces, setGroundedRoutePlaces] = useState<GroundedPlace[]>([]);
  const [mapsRouteNotes, setMapsRouteNotes] = useState<string>('');

  const deliveriesToOptimize = useMemo(() => {
    return activeDeliveries.filter(d => selectedIds.includes(d.id));
  }, [activeDeliveries, selectedIds]);

  const optimizationResult = useMemo(() => {
    return optimizeDeliverySequence(deliveriesToOptimize);
  }, [deliveriesToOptimize]);

  if (!isOpen) return null;

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-4xl max-h-[90vh] flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <Navigation className="w-5 h-5 text-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                {getTranslation(language, 'routeOptimizationTitle', 'Intelligent Multi-Stop Route Sequencer')}
                <span className="text-[10px] bg-white/15 text-[#FFFFFF] px-2.5 py-0.5 rounded-full border border-white/25 font-semibold uppercase">
                  AI Rural Logistics Engine
                </span>
              </h2>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                Calculates the most efficient pickup-to-drop sequence to minimize deadhead kilometers, diesel consumption, and transit time.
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-warm-bg">

          {/* Active Shipments Selector */}
          <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm">
            <label className="text-xs font-bold text-warm mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-warm-primary" />
                Select Assigned Deliveries to Consolidate into Route:
              </span>
              <span className="text-warm-muted font-normal">
                {selectedIds.length} of {activeDeliveries.length} Selected
              </span>
            </label>

            {activeDeliveries.length === 0 ? (
              <p className="text-xs text-warm-muted italic py-2">No active shipments currently assigned to optimize.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                {activeDeliveries.map(del => {
                  const isSelected = selectedIds.includes(del.id);
                  return (
                    <div
                      key={del.id}
                      onClick={() => toggleSelect(del.id)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 text-xs ${
                        isSelected 
                          ? 'border-warm-primary bg-warm-primary-soft text-warm shadow-warm-sm' 
                          : 'border-warm bg-warm-surface text-warm-muted opacity-70 hover:opacity-100'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}}
                        className="mt-0.5 rounded accent-[#779DA5]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold flex items-center justify-between text-warm">
                          <span>{del.requestId}</span>
                          <span className="font-mono text-warm-primary">₹{del.estimatedPrice}</span>
                        </div>
                        <div className="text-[11px] truncate text-warm mt-0.5">{del.packageDetails.title}</div>
                        <div className="text-[10px] text-warm-muted flex items-center gap-1 mt-1">
                          <span>{del.pickupLocation.villageOrCity}</span>
                          <span>→</span>
                          <span>{del.deliveryLocation.villageOrCity}</span>
                          <span className="ml-auto font-medium">{del.packageDetails.weightKg} kg</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Efficiency & Fuel Savings KPI Banner */}
          {optimizationResult.orderedStops.length > 0 && (
            <div className="bg-gradient-modal-rose text-[#FFFFFF] rounded-2xl p-5 shadow-warm">
              <div className="flex items-center justify-between pb-3 border-b border-white/20">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#EFF6F6] animate-pulse" />
                  <span className="font-bold text-sm tracking-wide">Optimized Route Efficiency Metrics</span>
                </div>
                <span className="text-xs bg-white/15 border border-white/25 px-2.5 py-0.5 rounded-full font-bold text-[#FFFFFF]">
                  {optimizationResult.efficiencyScore}% Optimization Score
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-center">
                <div className="bg-white/10 p-3 rounded-xl backdrop-blur-xs border border-white/15">
                  <div className="text-[11px] text-[#EFF6F6]/90 font-medium flex items-center justify-center gap-1">
                    <Navigation className="w-3.5 h-3.5" /> Total Distance
                  </div>
                  <div className="text-lg font-bold mt-0.5">{optimizationResult.totalDistanceKm} km</div>
                  <div className="text-[10px] text-[#EFF6F6]/85 mt-0.5">
                    Saved: <strong>{optimizationResult.distanceSavedKm} km</strong>
                  </div>
                </div>

                <div className="bg-white/10 p-3 rounded-xl backdrop-blur-xs border border-white/15">
                  <div className="text-[11px] text-[#EFF6F6]/90 font-medium flex items-center justify-center gap-1">
                    <Fuel className="w-3.5 h-3.5" /> Diesel Fuel Saved
                  </div>
                  <div className="text-lg font-bold mt-0.5">{optimizationResult.fuelSavedLitres} Litres</div>
                  <div className="text-[10px] text-[#EFF6F6]/85 mt-0.5">@ ₹92/L diesel</div>
                </div>

                <div className="bg-white/10 p-3 rounded-xl backdrop-blur-xs border border-white/15">
                  <div className="text-[11px] text-[#EFF6F6]/90 font-medium flex items-center justify-center gap-1">
                    <IndianRupee className="w-3.5 h-3.5" /> Direct Cost Savings
                  </div>
                  <div className="text-lg font-bold mt-0.5">₹{optimizationResult.costSavedInr}</div>
                  <div className="text-[10px] text-[#EFF6F6]/85 mt-0.5">Retained in profit</div>
                </div>

                <div className="bg-white/10 p-3 rounded-xl backdrop-blur-xs border border-white/15">
                  <div className="text-[11px] text-[#EFF6F6]/90 font-medium flex items-center justify-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Time Saved
                  </div>
                  <div className="text-lg font-bold mt-0.5">{optimizationResult.timeSavedMinutes} mins</div>
                  <div className="text-[10px] text-[#EFF6F6]/85 mt-0.5">Faster turnaround</div>
                </div>
              </div>
            </div>
          )}

          {/* Sequential Waypoint Checklist */}
          <div className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-4">
            <h3 className="font-bold text-warm text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-warm-primary" />
              Recommended Waypoint Stop Sequence ({optimizationResult.orderedStops.length} Stops)
            </h3>

            {optimizationResult.orderedStops.length === 0 ? (
              <p className="text-xs text-warm-muted py-4 text-center">Select at least one delivery above to generate an optimized route plan.</p>
            ) : (
              <div className="space-y-3">
                {optimizationResult.orderedStops.map((stop, index) => (
                  <div key={stop.id} className="relative">
                    <div className="flex items-start gap-3 p-3.5 rounded-xl border border-warm bg-warm-surface-2 hover:bg-warm-primary-soft transition-colors">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                        stop.type === 'PICKUP' 
                          ? 'chip-pickup' 
                          : 'badge-delivered'
                      }`}>
                        #{stop.sequenceIndex}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                            stop.type === 'PICKUP' ? 'chip-pickup' : 'badge-delivered'
                          }`}>
                            {stop.type === 'PICKUP' ? '📦 Pickup Load' : '📍 Drop-off Consignment'}
                          </span>
                          <span className="font-mono text-xs font-bold text-warm">{stop.requestId}</span>
                          {stop.isPerishable && (
                            <span className="badge-danger text-[10px] px-1.5 py-0.5 rounded-md font-semibold">
                              Perishable
                            </span>
                          )}
                          <span className="ml-auto text-[11px] text-warm-muted font-medium">
                            + {stop.distanceFromPreviousKm.toFixed(1)} km (~{stop.estimatedArrivalMin} min)
                          </span>
                        </div>

                        <div className="text-xs font-bold text-warm mt-1">
                          {stop.locationName} ({stop.district})
                        </div>
                        <div className="text-[11px] text-warm-muted truncate">{stop.address}</div>

                        <div className="mt-2 flex items-center justify-between text-[11px] text-warm-muted bg-warm-surface p-2 rounded-lg border border-warm">
                          <div className="flex items-center gap-1.5">
                            <Package className="w-3.5 h-3.5 text-warm-primary" />
                            <span>{stop.packageTitle} ({stop.packageWeight} kg)</span>
                          </div>
                          {stop.contactPhone && (
                            <a
                              href={`tel:${stop.contactPhone}`}
                              className="text-warm-primary font-semibold hover:underline flex items-center gap-1"
                            >
                              <Phone className="w-3 h-3" /> {stop.contactName || 'Contact'}: {stop.contactPhone}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {index < optimizationResult.orderedStops.length - 1 && (
                      <div className="flex justify-center my-1">
                        <ArrowDown className="w-3.5 h-3.5 text-warm-muted" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Google Maps Grounded Live Route & Ghat Verification */}
          <div className="bg-warm-primary-soft p-4 rounded-2xl border border-warm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[var(--btn-bg)] text-[#FFFFFF]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-warm">
                    Live Google Maps Route & Ghat Grounding (Gemini 3.8 Flash)
                  </h4>
                  <p className="text-[11px] text-warm-muted">
                    Verifies highway conditions, ghat bypasses, toll plazas, and APMC gates with live Google Maps data.
                  </p>
                </div>
              </div>

              <button
                onClick={async () => {
                  setIsCheckingMaps(true);
                  try {
                    const stopsSummary = optimizationResult.orderedStops
                      .map(s => `${s.villageOrCity}, ${s.district}`)
                      .join(' -> ');
                    const prompt = `Verify live highway conditions, ghat road safety, tolls, and 24/7 truck fuel stops for route: ${stopsSummary || 'Pune to Mumbai via NH48'}`;
                    const res = await queryMapsGrounding(prompt, null, language);
                    setGroundedRoutePlaces(res.places || []);
                    setMapsRouteNotes(res.markdown || '');
                  } catch (e) {
                    console.error('Maps route check error:', e);
                  } finally {
                    setIsCheckingMaps(false);
                  }
                }}
                disabled={isCheckingMaps}
                className="btn-terracotta-outline px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                {isCheckingMaps ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Compass className="w-3.5 h-3.5 text-warm-primary" />
                )}
                <span>Check Route on Google Maps</span>
              </button>
            </div>

            {/* Places Grounded from Google Maps */}
            {groundedRoutePlaces.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-warm">
                <span className="text-[11px] font-bold text-warm block">
                  Verified Locations Grounded on Google Maps:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {groundedRoutePlaces.map((pl, i) => (
                    <div key={i} className="p-2.5 bg-warm-surface rounded-xl border border-warm shadow-warm-sm space-y-1">
                      <div className="font-bold text-xs text-warm line-clamp-1">{pl.title}</div>
                      {pl.address && <div className="text-[10px] text-warm-muted line-clamp-1">{pl.address}</div>}
                      <a
                        href={pl.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-warm-primary hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Open in Google Maps ↗</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Markdown Advice */}
            {mapsRouteNotes && (
              <div className="p-3 bg-warm-surface rounded-xl border border-warm text-xs text-warm-muted whitespace-pre-wrap leading-relaxed">
                {mapsRouteNotes}
              </div>
            )}
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-warm-surface-2 border-t border-warm flex items-center justify-between">
          <button
            onClick={onClose}
            className="btn-terracotta-outline px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          
          <button
            onClick={() => {
              if (onApplyRouteSequence) onApplyRouteSequence(optimizationResult);
              onClose();
            }}
            disabled={optimizationResult.orderedStops.length === 0}
            className="btn-brand-primary px-6 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Activate Optimized Highway Route
          </button>
        </div>

      </div>
    </div>
  );
};
