import React, { useState, useEffect } from 'react';
import { AppLanguage } from '../types';
import { queryMapsGrounding, getUserLocation, GroundedPlace, MapsGroundingResponse } from '../services/mapsGrounding';
import { getTranslation } from '../utils/i18n';
import { 
  MapPin, 
  Search, 
  ExternalLink, 
  Sparkles, 
  Navigation, 
  Compass, 
  X, 
  Loader2, 
  Check, 
  Warehouse, 
  Fuel, 
  Clock, 
  ShieldCheck, 
  AlertTriangle,
  Send,
  LocateFixed,
  Copy,
  Info
} from 'lucide-react';

interface GoogleMapsGroundingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  initialQuery?: string;
  onSelectPlaceAsLocation?: (place: GroundedPlace) => void;
}

export const GoogleMapsGroundingModal: React.FC<GoogleMapsGroundingModalProps> = ({
  isOpen,
  onClose,
  language,
  initialQuery = '',
  onSelectPlaceAsLocation
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('mandi');
  const [userCoords, setUserCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MapsGroundingResponse | null>(null);
  const [copiedUri, setCopiedUri] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (!userCoords) {
        handleDetectLocation();
      }
      if (initialQuery && !result) {
        setQuery(initialQuery);
        handleSearch(initialQuery);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDetectLocation = async () => {
    setIsDetectingLocation(true);
    try {
      const coords = await getUserLocation();
      setUserCoords(coords);
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const handleSearch = async (queryText?: string) => {
    const textToSubmit = queryText || query;
    if (!textToSubmit.trim()) return;

    setIsLoading(true);
    try {
      const res = await queryMapsGrounding(textToSubmit, userCoords, language, selectedCategory);
      setResult(res);
    } catch (err) {
      console.error('Failed to query maps grounding:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const quickScenarios = [
    {
      category: 'mandi',
      icon: Warehouse,
      title: language === 'mr' ? 'जवळची बाजार समिती (APMC)' : language === 'hi' ? 'निकटतम मंडी' : 'Nearest APMC Mandi',
      prompt: language === 'mr' 
        ? 'माझ्या जवळील किंवा बारामती परिसरातील मुख्य कृषी उत्पन्न बाजार समिती (APMC) आणि लिलावाच्या वेळा सांगा.'
        : 'Find active APMC vegetable and fruit mandis near Pune & Baramati with auction timing and gate access.'
    },
    {
      category: 'cold_storage',
      icon: Sparkles,
      title: language === 'mr' ? 'शीतगृह व पॅकहाऊस' : language === 'hi' ? 'कोल्ड स्टोरेज' : 'Cold Storage Hubs',
      prompt: language === 'mr'
        ? 'द्राक्षे, डाळिंब व भाजीपाला साठवण्यासाठी इंदापूर व नाशिक परिसरातील प्रमाणित शीतगृहे (Cold Storage) दाखवा.'
        : 'Find agro cold storage units and pre-cooling hubs along NH65 Pune-Solapur and Nashik grape belt.'
    },
    {
      category: 'route',
      icon: Navigation,
      title: language === 'mr' ? 'घाट व महामार्ग स्थिती' : language === 'hi' ? 'घाट व हाईवे स्थिति' : 'Highway & Ghat Route',
      prompt: language === 'mr'
        ? 'रत्नागिरी ते मुंबई वाशी APMC दरम्यान बोरघाट व कशेडी घाटातील मालवाहतुकीसाठी सध्याची स्थिती व मार्गदर्शक काय आहे?'
        : 'Check current highway route, Bhor Ghat precautions and transit time for cargo truck from Pune to Mumbai APMC.'
    },
    {
      category: 'fuel',
      icon: Fuel,
      title: language === 'mr' ? '२४/७ डिझेल व वजनकाटा' : language === 'hi' ? 'धर्मकांटा व डीजल पंप' : '24/7 Fuel & Weighbridge',
      prompt: language === 'mr'
        ? 'NH65 व NH48 महामार्गावर २४ तास चालू असणारे डिझेल पंप आणि अधिकृत वजनकाटा (धर्मकांटा) सांगा.'
        : 'Find 24/7 commercial diesel pumps with computerized weighbridges (dharmkanta) along NH48 / NH65 in Maharashtra.'
    }
  ];

  const handleCopyLink = (uri: string) => {
    navigator.clipboard.writeText(uri);
    setCopiedUri(uri);
    setTimeout(() => setCopiedUri(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-warm-surface rounded-3xl shadow-warm-lg w-full max-w-4xl max-h-[92vh] flex flex-col border border-warm overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center border border-white/25 shadow-inner">
              <MapPin className="w-6 h-6 text-[#EFF6F6]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                  {language === 'mr' 
                    ? 'Google Maps लाइव्ह कृषी वाहतूक मार्गदर्शक' 
                    : language === 'hi' 
                    ? 'गूगल मैप्स लाइव कृषि परिवहन सलाहकार' 
                    : 'Google Maps Live Logistics & Places'}
                </h2>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/15 text-[#FFFFFF] border border-white/25 uppercase tracking-wider">
                  gemini-3.8-flash • googleMaps tool
                </span>
              </div>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                {language === 'mr'
                  ? 'थेट Google Maps डेटाने प्रमाणित बाजार समित्या, शीतगृहे, महामार्ग घाट आणि वजनकाटे शोधा'
                  : 'Up-to-date verified Mandis, cold storages, ghat highway conditions & transporter stops in Maharashtra'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-[#FFFFFF] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 bg-warm-bg">

          {/* Location & Quick Scenario Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-warm-surface p-3.5 rounded-2xl border border-warm shadow-warm-sm">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-warm flex items-center gap-1.5">
                <LocateFixed className="w-4 h-4 text-warm-primary" />
                {language === 'mr' ? 'सध्याचे स्थान (GPS):' : language === 'hi' ? 'वर्तमान स्थान (GPS):' : 'Grounding Location:'}
              </span>
              {userCoords ? (
                <span className="font-mono text-warm bg-warm-primary-soft px-2 py-0.5 rounded-md border border-warm text-[11px] font-semibold">
                  {userCoords.latitude.toFixed(4)}° N, {userCoords.longitude.toFixed(4)}° E (Maharashtra)
                </span>
              ) : (
                <span className="text-warm-muted italic">Not detected</span>
              )}
            </div>

            <button
              onClick={handleDetectLocation}
              disabled={isDetectingLocation}
              className="btn-terracotta-outline px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              {isDetectingLocation ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-warm-primary" />
              ) : (
                <Compass className="w-3.5 h-3.5 text-warm-primary" />
              )}
              <span>{language === 'mr' ? 'स्थान रीफ्रेश करा' : 'Refresh Live GPS'}</span>
            </button>
          </div>

          {/* Quick Scenario Buttons */}
          <div>
            <div className="text-xs font-bold text-warm-muted mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-warm-primary" />
              <span>{language === 'mr' ? 'त्वरित Google Maps शोध (क्लिक करा):' : 'Quick Maps Grounding Queries (Click to run):'}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
              {quickScenarios.map((sc, idx) => {
                const IconComponent = sc.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setQuery(sc.prompt);
                      setSelectedCategory(sc.category);
                      handleSearch(sc.prompt);
                    }}
                    className="p-3 rounded-2xl bg-warm-surface border border-warm hover:border-warm-primary hover:bg-warm-primary-soft text-left transition-all shadow-warm-sm group"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="p-1 rounded-lg bg-warm-primary-soft text-warm-primary group-hover:bg-[var(--btn-bg)] group-hover:text-[#FFFFFF] transition-colors">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-warm">{sc.title}</span>
                    </div>
                    <p className="text-[11px] text-warm-muted line-clamp-2 leading-relaxed">
                      {sc.prompt}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Box */}
          <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm space-y-3">
            <label className="block text-xs font-bold text-warm">
              {language === 'mr' 
                ? 'कोणतेही गाव, बाजारपेठ, महामार्ग किंवा सेवा शोधा:' 
                : 'Search any location, APMC market, highway condition or transporter amenity:'}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-warm-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleSearch();
                }}
                placeholder={language === 'mr' 
                  ? 'उदा. बारामती जवळील फळे व भाजीपाला बाजार किंवा पुणे ते नाशिक महामार्ग रस्ता स्थिती...'
                  : 'e.g. Find vegetable APMC mandis near Indapur, or check ghat route from Ratnagiri to Mumbai...'}
                className="w-full pl-9 pr-24 py-2.5 bg-warm-surface-2 border border-warm rounded-xl text-xs sm:text-sm focus:outline-hidden"
              />
              <button
                onClick={() => handleSearch()}
                disabled={isLoading || !query.trim()}
                className="btn-brand-primary absolute right-1.5 top-1.5 bottom-1.5 px-4 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
              >
                {isLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>{language === 'mr' ? 'शोधा' : 'Ground'}</span>
              </button>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="py-12 bg-warm-surface rounded-2xl border border-warm text-center space-y-3 shadow-warm-sm">
              <div className="w-12 h-12 rounded-2xl bg-warm-primary-soft text-warm-primary flex items-center justify-center mx-auto animate-bounce">
                <MapPin className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-warm">
                Grounding with Google Maps via Gemini 3.8 Flash...
              </p>
              <p className="text-xs text-warm-muted max-w-md mx-auto">
                Retrieving verified places, highway status, operating hours, and live map coordinates across Maharashtra.
              </p>
            </div>
          )}

          {/* Results View */}
          {result && !isLoading && (
            <div className="space-y-4 animate-in fade-in duration-200">
              
              {/* Provider Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-warm-primary-soft rounded-2xl border border-warm text-xs">
                <div className="flex items-center gap-2 text-warm font-medium">
                  <span className="w-2 h-2 rounded-full bg-[var(--btn-bg)] animate-pulse" />
                  <span className="font-bold">Model: {result.model || 'gemini-3.8-flash'}</span>
                  <span className="text-warm-muted">•</span>
                  <span>Tool: googleMaps</span>
                </div>
                {result.places && result.places.length > 0 && (
                  <span className="bg-[var(--btn-bg)] text-[#FFFFFF] px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                    ✓ {result.places.length} Verified Google Maps Places Grounded
                  </span>
                )}
              </div>

              {/* Verified Google Maps Places Cards */}
              {result.places && result.places.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-warm uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-warm-primary" />
                      {language === 'mr' ? 'प्रमाणित Google Maps ठिकाणे (थेट लिंक्स):' : 'Verified Google Maps Places (Direct Links):'}
                    </h3>
                    <span className="text-[11px] text-warm-muted">
                      Click link to open in Google Maps navigation
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {result.places.map((place, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-warm-surface rounded-2xl border border-warm hover:border-warm-primary transition-all shadow-warm-sm flex flex-col justify-between group"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-bold text-warm text-xs sm:text-sm group-hover:text-warm-primary transition-colors flex items-center gap-1.5">
                              <span className="w-5 h-5 rounded-full bg-warm-primary-soft text-warm-primary text-[10px] font-bold flex items-center justify-center shrink-0">
                                {idx + 1}
                              </span>
                              <span>{place.title}</span>
                            </h4>
                          </div>

                          {place.address && (
                            <p className="text-[11px] text-warm-muted flex items-start gap-1">
                              <MapPin className="w-3 h-3 text-warm-primary shrink-0 mt-0.5" />
                              <span>{place.address}</span>
                            </p>
                          )}

                          {place.sourceSnippets && place.sourceSnippets.length > 0 && (
                            <div className="pt-1">
                              {place.sourceSnippets.map((snip, sIdx) => (
                                <p key={sIdx} className="text-[11px] text-warm-muted italic bg-warm-surface-2 p-1.5 rounded-lg border border-warm">
                                  &quot;{snip}&quot;
                                </p>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-3 mt-2 border-t border-warm flex items-center justify-between gap-2">
                          <a
                            href={place.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-warm-primary-soft text-warm hover:bg-[var(--btn-bg)] hover:text-[#FFFFFF] border border-warm text-xs font-bold transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>{language === 'mr' ? 'मॅप उघडा' : 'Open in Google Maps ↗'}</span>
                          </a>

                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleCopyLink(place.uri)}
                              title="Copy Google Maps Link"
                              className="p-1.5 rounded-lg border border-warm text-warm-muted hover:bg-warm-surface-2 transition-colors"
                            >
                              {copiedUri === place.uri ? (
                                <Check className="w-3.5 h-3.5 text-warm-success" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>

                            {onSelectPlaceAsLocation && (
                              <button
                                onClick={() => {
                                  onSelectPlaceAsLocation(place);
                                  onClose();
                                }}
                                className="btn-brand-primary px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors"
                              >
                                {language === 'mr' ? 'वापर करा' : 'Use as Stop'}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Markdown Content Section */}
              <div className="bg-warm-surface rounded-2xl border border-warm p-5 shadow-warm-sm space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-warm text-xs font-bold text-warm uppercase tracking-wider">
                  <Compass className="w-4 h-4 text-warm-primary" />
                  <span>{language === 'mr' ? 'तपशीलवार मार्ग व सुविधा विश्लेषण' : 'Detailed Route & Facility Insights'}</span>
                </div>

                <div className="prose prose-sm max-w-none text-xs sm:text-sm text-warm-muted leading-relaxed space-y-2 whitespace-pre-wrap">
                  {result.markdown}
                </div>
              </div>

              {/* Web search queries grounding info */}
              {result.searchQueries && result.searchQueries.length > 0 && (
                <div className="p-3 bg-warm-surface-2 rounded-2xl text-[11px] text-warm-muted flex flex-wrap items-center gap-1.5 border border-warm">
                  <span className="font-semibold text-warm">Grounding Searches:</span>
                  {result.searchQueries.map((q, i) => (
                    <span key={i} className="px-2 py-0.5 bg-warm-surface rounded-md border border-warm text-warm-muted font-mono">
                      {q}
                    </span>
                  ))}
                </div>
              )}

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-warm-surface-2 border-t border-warm flex flex-wrap items-center justify-between gap-3 text-xs text-warm-muted">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-warm-primary shrink-0" />
            <span>
              {language === 'mr'
                ? 'सर्व स्थाने Google Maps डेटाद्वारे थेट नकाशावरून अचूक माहिती देतात.'
                : 'Maps Grounding uses gemini-3.8-flash with googleMaps tool for accurate place navigation.'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="btn-terracotta-outline px-4 py-1.5 rounded-xl font-semibold transition-colors"
          >
            {getTranslation(language, 'common.close', 'Close')}
          </button>
        </div>

      </div>
    </div>
  );
};
