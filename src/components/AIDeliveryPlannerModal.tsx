import React, { useState } from 'react';
import { AIDeliveryPlanResult, AppLanguage } from '../types';
import { requestAIDeliveryPlan } from '../services/aiPlanner';
import { queryMapsGrounding, GroundedPlace } from '../services/mapsGrounding';
import { getTranslation } from '../utils/i18n';
import { 
  Sparkles, 
  X, 
  Send, 
  Clock, 
  IndianRupee, 
  Truck, 
  MapPin, 
  AlertTriangle, 
  ShieldCheck, 
  CheckCircle2, 
  Lightbulb, 
  Compass,
  Loader2,
  ExternalLink,
  Navigation
} from 'lucide-react';

interface AIDeliveryPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  onApplyPlanToForm?: (plan: AIDeliveryPlanResult, promptText: string) => void;
}

export const AIDeliveryPlannerModal: React.FC<AIDeliveryPlannerModalProps> = ({
  isOpen,
  onClose,
  language,
  onApplyPlanToForm
}) => {
  const [prompt, setPrompt] = useState('');
  const [originDistrict, setOriginDistrict] = useState('Pune');
  const [destDistrict, setDestDistrict] = useState('Mumbai');
  const [isLoading, setIsLoading] = useState(false);
  const [isGroundingMaps, setIsGroundingMaps] = useState(false);
  const [planResult, setPlanResult] = useState<AIDeliveryPlanResult | null>(null);
  const [groundedPlaces, setGroundedPlaces] = useState<GroundedPlace[]>([]);
  const [provider, setProvider] = useState<string>('');

  if (!isOpen) return null;

  const quickPrompts = [
    'I have 35 crates of Alphonso Mangoes from Ratnagiri that need to reach Vashi APMC Mumbai early tomorrow morning.',
    'Need to transport 40 gunny sacks of Red Onions (800kg) from Niphad, Nashik to Gultekdi Market Yard, Pune.',
    'Transporting 300 litres of fresh cow milk in chilled cans from Baramati to Daund cold processing plant.',
    'Sending urgent tractor hydraulic pump spare parts from Kolhapur to a farm near Karad.'
  ];

  const handleGenerate = async (queryText?: string) => {
    const textToSubmit = queryText || prompt;
    if (!textToSubmit.trim()) return;

    setIsLoading(true);
    try {
      const res = await requestAIDeliveryPlan(textToSubmit, originDistrict, destDistrict, language);
      setPlanResult(res.plan);
      setProvider(res.provider);

      // Auto-ground with Google Maps data for verified APMC hubs and routes
      try {
        const mapsQuery = `Find verified APMC mandis, cold chain hubs and route from ${originDistrict} to ${destDistrict} in Maharashtra.`;
        const mapsRes = await queryMapsGrounding(mapsQuery, null, language);
        if (mapsRes.places && mapsRes.places.length > 0) {
          setGroundedPlaces(mapsRes.places);
        }
      } catch (mErr) {
        console.warn('Background maps grounding lookup note:', mErr);
      }
    } catch (err) {
      console.error('Failed to get plan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplicitMapsGrounding = async () => {
    setIsGroundingMaps(true);
    try {
      const q = `Verify live route, highway conditions, and APMC depot from ${originDistrict} to ${destDistrict} for: ${prompt || 'agricultural cargo'}`;
      const res = await queryMapsGrounding(q, null, language);
      if (res.places) {
        setGroundedPlaces(res.places);
      }
    } finally {
      setIsGroundingMaps(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-3xl max-h-[90vh] flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <Sparkles className="w-5 h-5 text-[#EFF6F6] animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                {getTranslation(language, 'aiPlannerTitle', 'Gemini AI Rural Delivery Planner')}
                <span className="text-[10px] bg-white/15 text-[#FFFFFF] px-2 py-0.5 rounded-full border border-white/25 uppercase tracking-wider font-semibold">
                  Intelligent Route & Cargo Advisor
                </span>
              </h2>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                {getTranslation(language, 'aiPlannerSubtitle', 'Describe your rural shipment needs in simple words')}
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
        <div className="p-6 overflow-y-auto flex-1 space-y-5 bg-warm-bg">

          {/* Quick Prompt Chips */}
          <div>
            <label className="text-xs font-semibold text-warm-muted mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-warm-primary" />
              Quick Rural Cargo Scenarios (Click to test):
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {quickPrompts.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPrompt(q);
                    handleGenerate(q);
                  }}
                  className="text-left text-xs p-2.5 rounded-xl border border-warm bg-warm-surface hover:border-warm-primary hover:bg-warm-primary-soft text-warm transition-all shadow-warm-sm"
                >
                  &quot;{q}&quot;
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input Box */}
          <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-warm-muted mb-1">Origin District / Area</label>
                <input
                  type="text"
                  value={originDistrict}
                  onChange={e => setOriginDistrict(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                  placeholder="e.g. Ratnagiri / Indapur"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-warm-muted mb-1">Destination Market</label>
                <input
                  type="text"
                  value={destDistrict}
                  onChange={e => setDestDistrict(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                  placeholder="e.g. Vashi APMC / Pune"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-warm mb-1">
                Describe your produce, package count, weight or timing:
              </label>
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder={getTranslation(language, 'aiPromptPlaceholder', 'e.g. I need to send 3 crates of Alphonso mangoes and 20kg turmeric from Ratnagiri to Mumbai tomorrow morning...')}
                rows={3}
                className="w-full text-sm p-3 border border-warm rounded-xl focus:outline-hidden"
              />
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => handleGenerate()}
                disabled={isLoading || !prompt.trim()}
                className="btn-brand-primary px-5 py-2.5 text-xs font-semibold rounded-xl transition-all flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing Rural Routes & Vehicles...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {getTranslation(language, 'askAiButton', 'Generate AI Logistics Plan')}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Result Card */}
          {planResult && (
            <div className="bg-warm-surface rounded-2xl border border-warm-primary shadow-warm p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center justify-between pb-3 border-b border-warm">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-warm-primary-soft text-warm-primary">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="font-bold text-warm text-sm">
                      {planResult.suggestedOption}
                    </h3>
                    <p className="text-[11px] text-warm-muted">
                      AI Generated Logistics Blueprint ({provider || 'Gemini 3.7 Flash'}) • Confidence: {planResult.confidenceScore}%
                    </p>
                  </div>
                </div>

                <span className="badge-in-transit text-[11px] px-2 py-0.5 rounded-md font-semibold">
                  Estimate Only
                </span>
              </div>

              {/* Core Metric Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-warm-primary-soft p-3 rounded-xl border border-warm">
                  <div className="text-[11px] text-warm-primary font-medium flex items-center gap-1">
                    <IndianRupee className="w-3.5 h-3.5" />
                    Estimated Fare Range
                  </div>
                  <div className="text-base font-bold text-warm mt-0.5">
                    {planResult.estimatedCostRange}
                  </div>
                </div>

                <div className="bg-warm-surface-2 p-3 rounded-xl border border-warm">
                  <div className="text-[11px] text-warm-muted font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-warm-primary" />
                    Estimated Transit Time
                  </div>
                  <div className="text-base font-bold text-warm mt-0.5">
                    {planResult.approximateDeliveryTimeHours}
                  </div>
                </div>

                <div className="bg-warm-accent-soft p-3 rounded-xl border border-warm">
                  <div className="text-[11px] text-warm-muted font-medium flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-warm-primary" />
                    Recommended Vehicle
                  </div>
                  <div className="text-sm font-bold text-warm mt-0.5">
                    {planResult.vehicleRecommended.replace(/_/g, ' ')}
                  </div>
                </div>
              </div>

              {/* Suggested Pickup Point & Route */}
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-warm-surface-2 rounded-xl border border-warm">
                  <div className="font-semibold text-warm flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-warm-primary" />
                    Suggested Nearest Pickup / Staging Depot:
                  </div>
                  <p className="text-warm-muted">{planResult.suggestedPickupPoint}</p>
                </div>

                <div className="p-3 bg-warm-surface-2 rounded-xl border border-warm">
                  <div className="font-semibold text-warm flex items-center gap-1.5 mb-1">
                    <Compass className="w-3.5 h-3.5 text-warm-primary" />
                    Optimal Highway Route & Ghat Precaution:
                  </div>
                  <p className="text-warm-muted">{planResult.suggestedRoute}</p>
                  {planResult.bestDepartureTime && (
                    <div className="mt-1 text-warm-primary font-medium text-[11px]">
                      ⏰ Recommended Departure: {planResult.bestDepartureTime}
                    </div>
                  )}
                </div>
              </div>

              {/* Google Maps Grounded Places Section */}
              <div className="p-3.5 bg-warm-primary-soft rounded-xl border border-warm space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-warm">
                    <MapPin className="w-4 h-4 text-warm-primary" />
                    <span>Google Maps Grounded Places ({groundedPlaces.length} verified)</span>
                  </div>
                  <button
                    onClick={handleExplicitMapsGrounding}
                    disabled={isGroundingMaps}
                    className="btn-terracotta-outline text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
                  >
                    {isGroundingMaps ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Navigation className="w-3 h-3" />
                    )}
                    <span>{language === 'mr' ? 'मॅपवर तपासा' : 'Verify on Google Maps'}</span>
                  </button>
                </div>

                {groundedPlaces.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {groundedPlaces.map((pl, i) => (
                      <div key={i} className="p-2.5 bg-warm-surface rounded-lg border border-warm shadow-warm-sm space-y-1">
                        <div className="font-bold text-xs text-warm line-clamp-1">{pl.title}</div>
                        {pl.address && <div className="text-[10px] text-warm-muted line-clamp-1">{pl.address}</div>}
                        <a
                          href={pl.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-warm-primary hover:underline pt-0.5"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Open in Google Maps ↗</span>
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-warm-muted italic">
                    Click &quot;Verify on Google Maps&quot; to fetch real-world mandi and highway coordinates using gemini-3.8-flash with Google Maps tool.
                  </p>
                )}
              </div>

              {/* Important Considerations */}
              {planResult.importantConsiderations && planResult.importantConsiderations.length > 0 && (
                <div className="p-3 bg-warm-surface-2 rounded-xl border border-warm">
                  <div className="font-semibold text-warm flex items-center gap-1.5 mb-1.5 text-xs">
                    <AlertTriangle className="w-3.5 h-3.5 text-warm-warning" />
                    Rural Logistics & Packaging Guidelines:
                  </div>
                  <ul className="space-y-1 text-xs text-warm-muted">
                    {planResult.importantConsiderations.map((note, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-warm-primary font-bold">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              {onApplyPlanToForm && (
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      onApplyPlanToForm(planResult, prompt);
                      onClose();
                    }}
                    className="btn-brand-primary w-full sm:w-auto px-5 py-2.5 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Apply this AI Plan to Delivery Booking Form
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-warm-surface-2 border-t border-warm flex items-center justify-between text-xs text-warm-muted">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-warm-primary" />
            <span>AI plans calculate road conditions, seasonal weather, and APMC market timings across Maharashtra.</span>
          </div>
          <button
            onClick={onClose}
            className="btn-terracotta-outline px-4 py-1.5 rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
