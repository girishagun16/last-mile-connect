import React, { useState } from 'react';
import { 
  Info, 
  X, 
  HelpCircle, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Truck, 
  Sparkles, 
  HeartHandshake,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { AppLanguage } from '../types';
import { getTranslation } from '../utils/i18n';

interface AboutFaqModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  initialTab?: 'about' | 'faq' | 'privacy' | 'policy';
}

const FAQ_ITEMS = [
  {
    q: "How does Last Mile Connect calculate rural freight rates?",
    a: "Rates are determined transparently based on vehicle category (Piaggio Ape, Tata Ace, Bolero Maxi, Ashok Leyland Dost), exact route distance in kilometers, highway Fastag tolls (NH-48, NH-65, etc.), and cargo type. Load consolidation offers up to 30% discounts by pairing compatible consignments along the same route."
  },
  {
    q: "How are perishable farm goods protected during transit?",
    a: "Drivers in our network are trained in rural cargo handling. For perishables (such as table grapes, tomatoes, strawberries, leafy vegetables, and milk cans), drivers provide tarpaulin cover, ventilated crate stacking, and ice-pack cushioning to prevent transit heat spoilage."
  },
  {
    q: "How does the Return-Trip ('Backhaul') board work?",
    a: "Mini-trucks that deliver agricultural produce to Pune (Gultekdi) or Mumbai (Vashi APMC) often return to rural talukas empty. The Backhaul board lets drivers list their return availability at 30% to 45% lower prices, allowing farmers and rural businesses to book low-cost return transit."
  },
  {
    q: "How do you handle APMC Mandi gate entry and cess passes?",
    a: "All registered transporters carry valid APMC driver credentials and vehicle fitness documents. Receipts for APMC gate toll and mandi user fees are transparently attached to the digital consignment record."
  },
  {
    q: "What happens if a vehicle breaks down in a remote village?",
    a: "Last Mile Connect maintains regional backup hubs in Baramati, Indapur, Hadapsar, Satara, and Shirwal. If a vehicle breaks down, an automated alert summons a nearby network mini-truck within 45 minutes to transfer the consignment."
  },
  {
    q: "How does payment release work upon delivery?",
    a: "Consignments utilize a secure 4-digit recipient OTP. Once the goods reach the recipient at the destination or mandi stall, the recipient inspects the load and provides the OTP to the driver, immediately releasing payment."
  }
];

export const AboutFaqModal: React.FC<AboutFaqModalProps> = ({
  isOpen,
  onClose,
  language,
  initialTab = 'about'
}) => {
  const [activeTab, setActiveTab] = useState<'about' | 'faq' | 'privacy'>(initialTab);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-faq-title"
      dir={language === 'ur' ? 'rtl' : 'ltr'}
    >
      <div className="bg-warm-surface text-warm w-full max-w-3xl rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center shadow-inner">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h2 id="about-faq-title" className="text-base font-bold text-[#FFFFFF]">
                {getTranslation(language, 'aboutModal.tabAbout', 'About Last Mile Connect')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                {getTranslation(language, 'common.appName', 'Last Mile Connect')} • {getTranslation(language, 'common.appTagline', 'Rural Maharashtra Logistics Network')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-warm px-6 bg-warm-surface-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'about'
                ? 'border-[var(--btn-bg)] text-warm'
                : 'border-transparent text-warm-muted hover:text-warm'
            }`}
          >
            {getTranslation(language, 'aboutModal.tabAbout', 'About Last Mile Connect')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('faq')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'faq'
                ? 'border-[var(--btn-bg)] text-warm'
                : 'border-transparent text-warm-muted hover:text-warm'
            }`}
          >
            {getTranslation(language, 'aboutModal.tabFaq', 'FAQs & Mandi Passes')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'privacy'
                ? 'border-[var(--btn-bg)] text-warm'
                : 'border-transparent text-warm-muted hover:text-warm'
            }`}
          >
            {getTranslation(language, 'aboutModal.tabPrivacy', 'Privacy & Offline Policy')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('policy')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'policy'
                ? 'border-[var(--btn-bg)] text-warm'
                : 'border-transparent text-warm-muted hover:text-warm'
            }`}
          >
            Cancellation & Refunds
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-warm-bg">
          {activeTab === 'about' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-warm-primary-soft border border-warm-primary">
                <h3 className="text-sm font-bold text-warm mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-warm-primary" />
                  {getTranslation(language, 'aboutModal.aboutHeading', "Empowering Rural Maharashtra's Agricultural Logistics")}
                </h3>
                <p className="text-xs text-warm leading-relaxed">
                  {getTranslation(language, 'aboutModal.aboutText1', 'Last Mile Connect is built specifically to address the first-mile and last-mile friction faced by farmers, rural producers, and small business owners in Western Maharashtra.')}
                </p>
                <p className="text-xs text-warm leading-relaxed mt-2">
                  {getTranslation(language, 'aboutModal.aboutText2', 'By pairing empty return trips, providing transparent Fastag toll breakdowns, and using 4-digit recipient OTP releases, we create economic value for both farmers and local mini-truck owners.')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-warm bg-warm-surface space-y-2 shadow-warm-sm">
                  <div className="flex items-center space-x-2 text-warm-primary text-xs font-bold">
                    <Truck className="w-4 h-4" />
                    <span>{getTranslation(language, 'footer.freightTools', 'Freight & Fleet Tools')}</span>
                  </div>
                  <p className="text-xs text-warm-muted leading-relaxed">
                    {getTranslation(language, 'backhaul.subtitle', 'Save up to 45% on empty return trips between APMC Mandis & rural talukas')}
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-warm bg-warm-surface space-y-2 shadow-warm-sm">
                  <div className="flex items-center space-x-2 text-warm-primary text-xs font-bold">
                    <HeartHandshake className="w-4 h-4" />
                    <span>{getTranslation(language, 'footer.trustSupport', 'Trust & Support')}</span>
                  </div>
                  <p className="text-xs text-warm-muted leading-relaxed">
                    {getTranslation(language, 'landing.subheadline', 'Transparent rates, live GPS routing, and return loads across Maharashtra.')}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-warm uppercase tracking-wider mb-2">
                  {getTranslation(language, 'nav.districtsServed', 'Baramati • Pune • Satara • Kolhapur • Nashik • Solapur')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Baramati Agro Cluster', 'Gultekdi APMC (Pune)', 'Indapur Dairy Corridor', 'Phaltan Sugar Belt', 'Satara Fruit Center', 'Vashi APMC (Navi Mumbai)', 'Nashik Onion Mandi', 'Solapur Pomegranate Hub'].map((h, i) => (
                    <span key={i} className="text-xs px-3 py-1 bg-warm-surface border border-warm text-warm rounded-full font-medium">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-warm uppercase tracking-wider mb-2">
                {getTranslation(language, 'aboutModal.faqTitle', 'Frequently Asked Questions')}
              </h3>
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="border border-warm bg-warm-surface rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full text-left p-4 flex items-center justify-between text-xs font-bold text-warm hover:bg-warm-surface-2 transition-colors"
                    >
                      <span className="flex items-center gap-2 pr-2">
                        <HelpCircle className="w-4 h-4 text-warm-primary shrink-0" />
                        {item.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-warm-muted shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-warm-muted shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-2 text-xs text-warm-muted border-t border-warm leading-relaxed animate-fade-in bg-warm-surface-2">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4 text-xs text-warm-muted leading-relaxed">
              <div className="p-4 rounded-2xl bg-warm-surface border border-warm space-y-2">
                <div className="flex items-center space-x-2 text-warm font-bold">
                  <ShieldCheck className="w-4 h-4 text-warm-primary" />
                  <span>{getTranslation(language, 'aboutModal.privacyTitle', 'Data Privacy & Offline Local Storage')}</span>
                </div>
                <p>
                  {getTranslation(language, 'aboutModal.privacyText', "Your booking drafts, saved search routes, and cached trip history remain stored privately inside your browser's local storage. We do not sell or track personal farm information.")}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-warm">
                  {getTranslation(language, 'footer.otpSecurity', '4-Digit Recipient OTP Security')}
                </h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>{getTranslation(language, 'footer.fastagVerified', 'Fastag Verified')}</li>
                  <li>{getTranslation(language, 'footer.otpSecurity', '4-Digit Recipient OTP Security')}</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'policy' && (
            <div className="space-y-5 text-xs text-warm-muted">
              <div className="p-4 rounded-2xl bg-warm-primary-soft border border-warm-primary text-warm space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-warm-primary" />
                  <span>Fair Transit Cancellation & Refund Policy</span>
                </div>
                <p>
                  We recognize that agricultural produce harvest and APMC mandi operations face unexpected rain, harvest delays, and market fluctuations. Our cancellation terms are designed to be fair to both farmers and mini-truck drivers.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl border border-warm bg-warm-surface space-y-1">
                  <h4 className="font-bold text-warm">1. Cancellation Before Driver Dispatches (Full Refund)</h4>
                  <p>If you cancel the consignment before the transporter marks &quot;Accepted / En Route to Farm&quot;, 100% of any prepaid freight or deposit is refunded immediately to your original UPI or Bank Account.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-warm bg-warm-surface space-y-1">
                  <h4 className="font-bold text-warm">2. Cancellation After Driver Reaches Farm (Mobilization Fee)</h4>
                  <p>If the mini-truck has already arrived at your farm gate or collection hub and the trip is cancelled, a flat driver fuel mobilization fee of ₹120 - ₹180 applies. The remaining balance is refunded.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-warm bg-warm-surface space-y-1">
                  <h4 className="font-bold text-warm">3. Unseasonal Weather & Perishable Spoilage Guarantee</h4>
                  <p>In case of flash flooding, severe ghat road blockades (e.g., Bhor Ghat), or unseasonal heavy rains affecting perishable produce, our 24/7 support automatically reroutes your cargo to the nearest APMC cold storage at zero extra markup.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-warm bg-warm-surface space-y-1">
                  <h4 className="font-bold text-warm">4. Refund Processing Timeline</h4>
                  <p>UPI and Kisan Credit Card refunds are initiated within 15 minutes and reflect in your bank account in 2-4 hours. Contact our 24/7 Maharashtra rural hotline: <strong>+91 98221 55667</strong> or WhatsApp for instant status.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-warm bg-warm-surface-2 flex items-center justify-between text-xs text-warm-muted">
          <span>{getTranslation(language, 'footer.allRightsReserved', '© 2026 Last Mile Connect. All rights reserved. Supporting rural farmers & local fleets across Maharashtra.')}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 btn-brand-primary rounded-xl font-bold shadow-xs transition-colors"
          >
            {getTranslation(language, 'common.close', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
