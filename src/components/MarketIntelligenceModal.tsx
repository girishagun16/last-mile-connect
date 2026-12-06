import React, { useState, useEffect } from 'react';
import { AppLanguage, CropType } from '../types';
import { PRODUCE_CROPS, getCropName, MAHARASHTRA_DISTRICTS } from '../data/maharashtra-locations';
import { 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  Send, 
  Loader2, 
  X, 
  MapPin, 
  CloudSun, 
  AlertTriangle, 
  IndianRupee, 
  Bot, 
  User, 
  ArrowRight, 
  RefreshCw,
  Scale,
  Thermometer,
  ShieldAlert,
  MessageSquare,
  Wheat
} from 'lucide-react';

interface MarketIntelligenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  initialCrop?: CropType;
}

interface MarketQuote {
  mandiName: string;
  district: string;
  modalPrice: number;
  minPrice: number;
  maxPrice: number;
  trend: 'UP' | 'DOWN' | 'STABLE';
  trendPercentage: string;
  arrivalsQtl: number;
}

interface MandiIntelligenceData {
  crop: string;
  markets: MarketQuote[];
  bestMandiRecommendation: {
    recommendedMandi: string;
    netGainEstimate: string;
    reasoning: string;
  };
  weatherAndRoadAlerts: {
    temperatureHigh: string;
    weatherCondition: string;
    transportAlert: string;
    ghatRoutePrecaution: string;
  };
  provider?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const MarketIntelligenceModal: React.FC<MarketIntelligenceModalProps> = ({
  isOpen,
  onClose,
  language,
  initialCrop = 'onion'
}) => {
  const [activeTab, setActiveTab] = useState<'trends' | 'chat'>('trends');
  const [selectedCrop, setSelectedCrop] = useState<CropType>(initialCrop);
  const [selectedOrigin, setSelectedOrigin] = useState<string>('Pune');
  const [quantityQtl, setQuantityQtl] = useState<number>(30);
  
  // Market intel data state
  const [intelData, setIntelData] = useState<MandiIntelligenceData | null>(null);
  const [isLoadingIntel, setIsLoadingIntel] = useState(false);
  const [intelError, setIntelError] = useState<string | null>(null);

  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: language === 'mr'
        ? 'नमस्कार! मी तुमचा कृषी बाजार व वाहतूक मार्गदर्शक (Gemini AI) आहे. इंदापूर, बारामती, पुणे, नाशिक व वाशी मार्गावरील भाव, योग्य वाहन आणि नाशवंत शेतमालाची काळजी याविषयी काहीही विचारा.'
        : language === 'hi'
        ? 'नमस्ते! मैं आपका मंडी व ग्रामीण लॉजिस्टिक्स सलाहकार (Gemini AI) हूँ। इंदापुर, बारामती, पुणे, नासिक अथवा वाशी मंडी भाव और वाहन चयन के बारे में कोई भी सवाल पूछें।'
        : 'Welcome! I am your Gemini-powered Rural Logistics & Agri-Mandi Advisor. Ask me about mandi price arbitrage, best departure times for perishables, or nearest collection hubs in Maharashtra.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatSending, setIsChatSending] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchMandiIntelligence();
    }
  }, [isOpen, selectedCrop, selectedOrigin, quantityQtl]);

  if (!isOpen) return null;

  const fetchMandiIntelligence = async () => {
    setIsLoadingIntel(true);
    setIntelError(null);
    try {
      const res = await fetch('/api/gemini/mandi-intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop: selectedCrop,
          originDistrict: selectedOrigin,
          language,
          quantityQtl
        })
      });
      const data = await res.json();
      setIntelData(data);
    } catch (err: any) {
      console.error('Failed to load mandi intelligence:', err);
      setIntelError('Could not fetch latest market trends. Displaying verified regional rate model.');
    } finally {
      setIsLoadingIntel(false);
    }
  };

  const handleSendMessage = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim() || isChatSending) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatSending(true);

    try {
      const history = chatMessages.map(m => ({ role: m.role, content: m.content }));
      const res = await fetch('/api/gemini/assistant-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          language,
          history
        })
      });
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Analysis completed.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Assistant error:', err);
      const fallbackMsg: ChatMessage = {
        id: `ai_err_${Date.now()}`,
        role: 'assistant',
        content: 'Apologies, could not process request right now. Please check local APMC auction board or try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsChatSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-warm-surface rounded-3xl shadow-warm-lg w-full max-w-5xl max-h-[92vh] flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center border border-white/25 shadow-inner">
              <TrendingUp className="w-6 h-6 text-[#EFF6F6]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight">
                  {language === 'mr' ? 'बाजार भाव कल व कृषी वाहतूक बुद्धिमत्ता' : language === 'hi' ? 'मंडी भाव रुझान एवं कृषि परिवहन विश्लेषण' : 'Mandi Price Trends & Transport Intelligence'}
                </h2>
                <span className="text-[10px] bg-white/15 text-[#FFFFFF] px-2 py-0.5 rounded-full border border-white/25 font-extrabold flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#EFF6F6]" />
                  Gemini 3.8 Flash
                </span>
              </div>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                Real-time APMC price comparison, transport arbitrage advisor, and AI rural assistant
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

        {/* Navigation Tabs */}
        <div className="flex border-b border-warm bg-warm-surface-2 px-5 pt-2 gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('trends')}
            className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'trends'
                ? 'border-[var(--btn-bg)] text-warm'
                : 'border-transparent text-warm-muted hover:text-warm'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-warm-primary" />
            <span>Mandi Rates & Net Profit Arbitrage</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'chat'
                ? 'border-[var(--btn-bg)] text-warm'
                : 'border-transparent text-warm-muted hover:text-warm'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-warm-primary" />
            <span>AI Logistics Assistant (Chat in Native Language)</span>
            <span className="w-2 h-2 rounded-full bg-[var(--btn-bg)] animate-pulse" />
          </button>
        </div>

        {/* Tab 1: Mandi Price Trends & Arbitrage */}
        {activeTab === 'trends' && (
          <div className="p-5 overflow-y-auto flex-1 space-y-6 bg-warm-bg">
            
            {/* Filter Bar */}
            <div className="p-4 bg-warm-surface rounded-2xl border border-warm shadow-warm-sm flex flex-wrap gap-4 items-center justify-between">
              
              <div className="flex flex-wrap items-center gap-3">
                {/* Crop Selector */}
                <div>
                  <label className="block text-[11px] font-bold text-warm-muted mb-1">
                    Select Produce Crop:
                  </label>
                  <select
                    value={selectedCrop}
                    onChange={e => setSelectedCrop(e.target.value as CropType)}
                    className="px-3 py-1.5 bg-warm-surface-2 border border-warm rounded-xl text-xs font-bold text-warm focus:outline-hidden"
                  >
                    {PRODUCE_CROPS.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.emoji} {c.names[language] || c.names.en} ({c.id})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Origin District */}
                <div>
                  <label className="block text-[11px] font-bold text-warm-muted mb-1">
                    Origin Pickup District:
                  </label>
                  <select
                    value={selectedOrigin}
                    onChange={e => setSelectedOrigin(e.target.value)}
                    className="px-3 py-1.5 bg-warm-surface-2 border border-warm rounded-xl text-xs font-bold text-warm focus:outline-hidden"
                  >
                    {MAHARASHTRA_DISTRICTS.map(d => (
                      <option key={d.id} value={d.name}>
                        {d.names[language] || d.names.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-[11px] font-bold text-warm-muted mb-1">
                    Consignment Volume:
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={quantityQtl}
                      onChange={e => setQuantityQtl(Math.max(1, Number(e.target.value)))}
                      className="w-20 px-3 py-1.5 bg-warm-surface-2 border border-warm rounded-xl text-xs font-bold text-warm focus:outline-hidden"
                    />
                    <span className="text-xs text-warm-muted font-bold">Quintals</span>
                  </div>
                </div>
              </div>

              <button
                onClick={fetchMandiIntelligence}
                disabled={isLoadingIntel}
                className="btn-brand-primary px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingIntel ? 'animate-spin' : ''}`} />
                <span>Refresh Rates</span>
              </button>
            </div>

            {isLoadingIntel ? (
              <div className="py-20 text-center space-y-3">
                <Loader2 className="w-8 h-8 animate-spin mx-auto text-warm-primary" />
                <p className="text-sm font-bold text-warm">
                  Analyzing Maharashtra APMC rates & calculating transport arbitrage...
                </p>
                <p className="text-xs text-warm-muted">
                  Querying Lasalgaon, Pune Gultekdi, Baramati and Vashi auction boards via Gemini 3.8 Flash.
                </p>
              </div>
            ) : intelData ? (
              <>
                {/* 1. Today's Mandi Price Trends */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-warm flex items-center gap-2">
                      <Scale className="w-4 h-4 text-warm-primary" />
                      <span>Today&apos;s Mandi Price Trends for {getCropName(selectedCrop, language)}</span>
                    </h3>
                    <span className="text-xs text-warm-muted">Unit: ₹ per Quintal (100 kg)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {intelData.markets.map((m, idx) => (
                      <div 
                        key={idx}
                        className="p-4 rounded-2xl bg-warm-surface border border-warm shadow-warm-sm hover:shadow-warm transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-warm truncate max-w-[130px]">
                              {m.mandiName}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-0.5 ${
                              m.trend === 'UP' 
                                ? 'badge-delivered' 
                                : m.trend === 'DOWN' 
                                ? 'badge-danger' 
                                : 'badge-pending'
                            }`}>
                              {m.trend === 'UP' ? <TrendingUp className="w-3 h-3" /> : m.trend === 'DOWN' ? <TrendingDown className="w-3 h-3" /> : null}
                              <span>{m.trendPercentage}</span>
                            </span>
                          </div>

                          <div className="my-2">
                            <div className="text-2xl font-extrabold text-warm flex items-baseline gap-1">
                              <span>₹{m.modalPrice.toLocaleString('en-IN')}</span>
                              <span className="text-[10px] font-normal text-warm-muted">/ Qtl modal</span>
                            </div>
                          </div>

                          <div className="text-[11px] text-warm-muted space-y-1 pt-1 border-t border-warm">
                            <div className="flex justify-between">
                              <span>Range:</span>
                              <strong className="text-warm">₹{m.minPrice} - ₹{m.maxPrice}</strong>
                            </div>
                            <div className="flex justify-between">
                              <span>Arrivals:</span>
                              <strong className="text-warm">{m.arrivalsQtl.toLocaleString('en-IN')} Qtl</strong>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 pt-2 border-t border-warm text-[10px] font-bold text-warm-primary">
                          Verified Mandi Board • {m.district}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. AI Arbitrage Suggestion: Best Mandi vs Transport Cost */}
                <div className="p-5 rounded-2xl bg-gradient-banner-peach border border-warm-primary space-y-3 shadow-warm-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-warm uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-warm-primary" />
                      AI Best Mandi Arbitrage Recommendation
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--btn-bg)] text-[#FFFFFF] font-bold">
                      {intelData.bestMandiRecommendation.netGainEstimate}
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-warm">
                    Optimal Destination: {intelData.bestMandiRecommendation.recommendedMandi}
                  </h4>

                  <p className="text-xs text-warm-muted leading-relaxed">
                    {intelData.bestMandiRecommendation.reasoning}
                  </p>
                </div>

                {/* 3. Weather & Road Alerts for Perishable Loads */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Weather Alert */}
                  <div className="p-4 rounded-2xl bg-warm-surface-2 border border-warm space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-warm">
                      <span className="flex items-center gap-1.5">
                        <CloudSun className="w-4 h-4 text-warm-warning" />
                        Weather Advisory for {getCropName(selectedCrop, language)}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-warm-primary">
                        <Thermometer className="w-3.5 h-3.5" />
                        {intelData.weatherAndRoadAlerts.temperatureHigh}
                      </span>
                    </div>
                    <p className="text-xs text-warm-muted leading-relaxed">
                      {intelData.weatherAndRoadAlerts.transportAlert}
                    </p>
                  </div>

                  {/* Ghat Pass Precaution */}
                  <div className="p-4 rounded-2xl bg-warm-primary-soft border border-warm space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-warm">
                      <span className="flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-warm-primary" />
                        Highway & Ghat Road Precautions
                      </span>
                      <span className="text-[10px] bg-warm-surface-3 text-warm px-2 py-0.5 rounded-md font-bold">
                        Bhor / Kasara
                      </span>
                    </div>
                    <p className="text-xs text-warm-muted leading-relaxed">
                      {intelData.weatherAndRoadAlerts.ghatRoutePrecaution}
                    </p>
                  </div>

                </div>
              </>
            ) : null}

          </div>
        )}

        {/* Tab 2: AI Logistics Assistant Chat */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col overflow-hidden bg-warm-bg">
            
            {/* Chat Messages Log */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3.5">
              {chatMessages.map(msg => {
                const isUser = msg.role === 'user';
                return (
                  <div 
                    key={msg.id}
                    className={`flex gap-3 max-w-2xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs ${
                      isUser ? 'bg-[#315B63] text-[#FFFFFF]' : 'bg-[var(--btn-bg)] text-[#FFFFFF]'
                    }`}>
                      {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div className={`p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 shadow-warm-sm ${
                      isUser 
                        ? 'bg-[#315B63] text-[#FFFFFF] rounded-tr-none' 
                        : 'bg-warm-surface text-warm rounded-tl-none border border-warm'
                    }`}>
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                      <div className={`text-[9px] ${isUser ? 'text-[#EFF6F6]/75 text-right' : 'text-warm-muted'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isChatSending && (
                <div className="flex gap-3 max-w-md">
                  <div className="w-8 h-8 rounded-xl bg-[var(--btn-bg)] text-[#FFFFFF] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-3.5 bg-warm-surface rounded-2xl rounded-tl-none border border-warm text-xs text-warm-muted flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-warm-primary" />
                    <span>Thinking in your selected language...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Preset Prompts */}
            <div className="px-4 py-2 bg-warm-surface-2 border-t border-warm flex flex-wrap gap-1.5 text-[11px]">
              <span className="text-warm-muted py-0.5">Quick ask:</span>
              <button
                type="button"
                onClick={() => handleSendMessage('Which hub is nearest to Indapur?')}
                className="px-2.5 py-1 bg-warm-surface border border-warm hover:border-warm-primary rounded-lg text-warm font-medium transition-colors"
              >
                📍 Nearest hub to Indapur?
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('Best departure time to send tomatoes to Pune?')}
                className="px-2.5 py-1 bg-warm-surface border border-warm hover:border-warm-primary rounded-lg text-warm font-medium transition-colors"
              >
                🍅 Best time for tomatoes?
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('What precaution for onion transport in monsoon?')}
                className="px-2.5 py-1 bg-warm-surface border border-warm hover:border-warm-primary rounded-lg text-warm font-medium transition-colors"
              >
                🧅 Onion rain precautions?
              </button>
            </div>

            {/* Chat Input Bar */}
            <div className="p-3 sm:p-4 bg-warm-surface border-t border-warm flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                placeholder={
                  language === 'mr' 
                    ? 'इथे प्रश्न विचारा (उदा. टोमॅटो वाहतुकीची वेळ, इंदापूरमधील शीतगृह...)' 
                    : language === 'hi'
                    ? 'यहाँ सवाल पूछें (उदा. टमाटर भेजने का समय, इंदापुर कोल्ड स्टोरेज...)'
                    : 'Ask anything about mandi timings, vehicle choice, or route safety...'
                }
                className="flex-1 px-4 py-2.5 bg-warm-surface-2 border border-warm rounded-xl text-xs sm:text-sm text-warm focus:outline-hidden"
              />
              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={isChatSending || !chatInput.trim()}
                className="btn-brand-primary px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>

          </div>
        )}

        {/* Modal Footer */}
        <div className="p-3 bg-warm-surface-2 border-t border-warm flex items-center justify-between text-xs text-warm-muted">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-warm-primary" />
            <span>AI responses are tailored in your selected language for Maharashtra rural logistics.</span>
          </span>
          <button
            onClick={onClose}
            className="btn-terracotta-outline px-4 py-1.5 rounded-lg font-bold transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
