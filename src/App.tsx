import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CustomerPortal } from './components/CustomerPortal';
import { TransporterPortal } from './components/TransporterPortal';
import { AdminPortal } from './components/AdminPortal';
import { LiveTrackingModal } from './components/LiveTrackingModal';
import { TrackDeliveryModal } from './components/TrackDeliveryModal';
import { UserProfileModal } from './components/UserProfileModal';
import { SupportSystemModal } from './components/SupportSystemModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { FirebaseConfigModal } from './components/FirebaseConfigModal';
import { AuthModal } from './components/AuthModal';
import { GoogleMapsGroundingModal } from './components/GoogleMapsGroundingModal';
import { LandingHeroSection } from './components/LandingHeroSection';
import { RateEstimatorModal } from './components/RateEstimatorModal';
import { ReturnLoadBoardModal } from './components/ReturnLoadBoardModal';
import { SavedHistoryModal } from './components/SavedHistoryModal';
import { AboutFaqModal } from './components/AboutFaqModal';
import { FeedbackModal } from './components/FeedbackModal';
import { ShareModal } from './components/ShareModal';
import { MarketIntelligenceModal } from './components/MarketIntelligenceModal';
import { PickupDropPointsModal } from './components/PickupDropPointsModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { ThemeSwitcherModal } from './components/ThemeSwitcherModal';
import { ToastProvider, toast } from './utils/toast';
import { appStore } from './services/store';
import { AppUser, UserRole, DeliveryRequest, AppLanguage } from './types';
import { isFirebaseConfigured } from './services/firebase';
import { getInitialTheme, applyTheme, ThemeMode, setupSystemThemeListener } from './utils/theme';
import { localHistoryService } from './utils/localHistory';
import { getTranslation } from './utils/i18n';
import { 
  Sparkles, 
  MapPin, 
  HeartHandshake, 
  ShieldCheck, 
  Share2, 
  MessageSquare, 
  HelpCircle, 
  Calculator, 
  RotateCcw, 
  Bookmark,
  Truck,
  Keyboard
} from 'lucide-react';

export default function App() {
  const [storeState, setStoreState] = useState(appStore.getState());
  const [activeRole, setActiveRole] = useState<UserRole>('customer');
  const [trackingDelivery, setTrackingDelivery] = useState<DeliveryRequest | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showFirebaseConfig, setShowFirebaseConfig] = useState(false);
  const [showQuickTrack, setShowQuickTrack] = useState(false);
  const [showMapsGrounding, setShowMapsGrounding] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);

  // New Upgrade Modals State
  const [showRateEstimator, setShowRateEstimator] = useState(false);
  const [showReturnLoadBoard, setShowReturnLoadBoard] = useState(false);
  const [showSavedHistory, setShowSavedHistory] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState<{ open: boolean; tab: 'about' | 'faq' | 'privacy' }>({
    open: false,
    tab: 'about'
  });
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showMarketIntel, setShowMarketIntel] = useState(false);
  const [showAllHubsModal, setShowAllHubsModal] = useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);

  // Theme Mode (Light / Dark / System)
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'register' }>({
    open: false,
    mode: 'login'
  });

  useEffect(() => {
    applyTheme(theme);
    const cleanup = setupSystemThemeListener(() => {
      if (theme === 'system') {
        applyTheme('system');
      }
    });
    return cleanup;
  }, [theme]);

  useEffect(() => {
    const unsubscribe = appStore.subscribe(() => {
      const state = appStore.getState();
      setStoreState(state);
      if (state.currentUser && state.currentUser.role !== activeRole) {
        setActiveRole(state.currentUser.role);
      }
    });
    return () => unsubscribe();
  }, [activeRole]);

  const currentUser = storeState.currentUser;
  const language = storeState.currentLanguage;
  const isLiveFirebase = isFirebaseConfigured();

  const unreadNotifications = storeState.notifications.filter(
    n => !n.read && (n.recipientId === currentUser?.uid || !n.recipientId)
  );

  const handleRoleChange = (newRole: UserRole) => {
    setActiveRole(newRole);
    const matchingUser = storeState.users.find(u => u.role === newRole);
    if (matchingUser) {
      appStore.setCurrentUser(matchingUser);
    }
  };

  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUseEstimate = (data: {
    origin: string;
    destination: string;
    weight: number;
    vehicle: string;
    estimatedCost: number;
  }) => {
    // Save to search history
    localHistoryService.addRecentSearch(`${data.origin} to ${data.destination}`);
    if (!currentUser) {
      setAuthModal({ open: true, mode: 'login' });
    } else {
      setActiveRole('customer');
    }
  };

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if (e.key === 'Escape') {
        setShowShortcutsModal(false);
        setShowThemeModal(false);
        setShowQuickTrack(false);
        setShowRateEstimator(false);
        setShowReturnLoadBoard(false);
        setShowSavedHistory(false);
        setShowAboutModal({ open: false, tab: 'about' });
        setShowFeedbackModal(false);
        setShowShareModal(false);
        setShowMarketIntel(false);
        setShowAllHubsModal(false);
        setShowMapsGrounding(false);
        setShowProfileModal(false);
        setShowSupportModal(false);
        setShowNotifications(false);
        setShowFirebaseConfig(false);
        setAuthModal(prev => ({ ...prev, open: false }));
        setTrackingDelivery(null);
        return;
      }

      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowQuickTrack(true);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setActiveRole('customer');
        toast.info('Switched to customer booking portal', 'Quick Action');
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleToggleTheme();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setShowThemeModal(true);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        setShowShareModal(true);
      } else if (e.key === '?' && (e.shiftKey || !isInput)) {
        e.preventDefault();
        setShowShortcutsModal(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ToastProvider>
      <div 
        dir={language === 'ur' ? 'rtl' : 'ltr'}
        className="min-h-screen bg-warm-bg text-warm flex flex-col font-sans selection:bg-[var(--accent-primary)] selection:text-[#315B63] transition-colors duration-200"
      >
      
      {/* Top Header */}
      <Header
        currentUser={currentUser}
        unreadCount={unreadNotifications.length}
        language={language}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenThemeModal={() => setShowThemeModal(true)}
        onOpenNotifications={() => setShowNotifications(true)}
        onOpenFirebaseConfig={() => setShowFirebaseConfig(true)}
        onOpenQuickTrack={() => setShowQuickTrack(true)}
        onOpenMapsGrounding={() => setShowMapsGrounding(true)}
        onOpenMarketIntel={() => setShowMarketIntel(true)}
        onOpenAllHubs={() => setShowAllHubsModal(true)}
        onOpenEstimator={() => setShowRateEstimator(true)}
        onOpenBackhaul={() => setShowReturnLoadBoard(true)}
        onOpenSavedHistory={() => setShowSavedHistory(true)}
        onOpenShare={() => setShowShareModal(true)}
        onOpenAbout={() => setShowAboutModal({ open: true, tab: 'about' })}
        onOpenFeedback={() => setShowFeedbackModal(true)}
        onOpenProfile={() => setShowProfileModal(true)}
        onOpenSupport={() => setShowSupportModal(true)}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onLogout={() => appStore.setCurrentUser(null)}
        activeRole={activeRole}
        onChangeRole={handleRoleChange}
        isLiveFirebase={isLiveFirebase}
        isSimulatedOffline={storeState.isOfflineSimulated}
        offlineQueue={storeState.offlineQueue}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Landing Hero Section (Headline, Value Prop, CTAs & 3-Step How It Works) */}
        <LandingHeroSection
          language={language}
          isAuthenticated={!!currentUser}
          onBookNow={() => {
            if (currentUser) {
              setActiveRole('customer');
            } else {
              setAuthModal({ open: true, mode: 'register' });
            }
          }}
          onOpenEstimator={() => setShowRateEstimator(true)}
          onOpenBackhaul={() => setShowReturnLoadBoard(true)}
          onOpenMapsGrounding={() => setShowMapsGrounding(true)}
        />

        {/* Role Portal Content */}
        {currentUser ? (
          <div className="space-y-6">
            {activeRole === 'customer' && (
              <CustomerPortal
                currentUser={currentUser}
                language={language}
                onOpenTracking={(del) => setTrackingDelivery(del)}
              />
            )}

            {activeRole === 'transporter' && (
              <TransporterPortal
                currentUser={currentUser}
                language={language}
                onOpenTracking={(del) => setTrackingDelivery(del)}
              />
            )}

            {activeRole === 'admin' && (
              <AdminPortal
                currentUser={currentUser}
                language={language}
                onOpenTracking={(del) => setTrackingDelivery(del)}
              />
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-warm-surface rounded-3xl border border-warm shadow-warm max-w-xl mx-auto p-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-warm-surface-3 text-warm flex items-center justify-center mx-auto text-2xl font-bold border border-warm">
              LMC
            </div>
            <h2 className="text-xl font-bold text-warm">
              Ready to Dispatch or Drive?
            </h2>
            <p className="text-xs text-warm-muted leading-relaxed">
              Sign in to manage active consignments, book return loads, receive live GPS updates, and access fair freight rates across Maharashtra.
            </p>
            <div className="flex justify-center space-x-3 pt-2">
              <button
                onClick={() => setAuthModal({ open: true, mode: 'login' })}
                className="px-5 py-2.5 btn-terracotta-outline rounded-xl text-xs font-bold shadow-warm-sm transition-all"
              >
                Log In
              </button>
              <button
                onClick={() => setAuthModal({ open: true, mode: 'register' })}
                className="px-5 py-2.5 btn-brand-primary rounded-xl text-xs font-bold shadow-warm-sm transition-all"
              >
                Register Business / Mini-Truck
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Upgraded Professional Trust & Growth Footer */}
      <footer className="bg-[var(--footer-bg)] border-t border-[#5F8790]/40 py-10 text-xs text-[var(--footer-text)] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Column 1: Brand & Regional Scope */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-warm-brand flex items-center justify-center text-[#FFFFFF] shadow-warm-sm border border-[#BBD5D9]/30">
                  <Truck className="w-4 h-4" />
                </div>
                <span className="font-extrabold text-[#FFFFFF] text-base">
                  {getTranslation(language, 'common.appName', 'Last Mile Connect')}
                </span>
              </div>
              <p className="text-xs text-[#EFF6F6]/85 leading-relaxed">
                {getTranslation(language, 'landing.subheadline', 'Decentralized rural logistics grid connecting growers, local agribusinesses, and verified mini-truck fleets across western Maharashtra.')}
              </p>
              <div className="flex items-center space-x-2 pt-1 text-[11px] text-[#DDECEF] font-semibold">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-[#BBD5D9]" />
                <span>{getTranslation(language, 'nav.districtsServed', 'Baramati • Pune • Satara • Kolhapur • Nashik • Solapur')}</span>
              </div>
            </div>

            {/* Column 2: Logistics Tools */}
            <div className="space-y-2.5">
              <h4 className="font-bold text-[#FFFFFF] uppercase tracking-wider text-[11px]">
                {getTranslation(language, 'footer.freightTools', 'Freight & Fleet Tools')}
              </h4>
              <ul className="space-y-2 text-[#EFF6F6]/90">
                <li>
                  <button
                    onClick={() => setShowRateEstimator(true)}
                    className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1.5"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#BBD5D9]" />
                    <span>{getTranslation(language, 'estimator.title', 'Freight & Highway Toll Estimator')}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowReturnLoadBoard(true)}
                    className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#BBD5D9]" />
                    <span>{getTranslation(language, 'backhaul.title', 'Backhaul / Return-Trip Board (-40%)')}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowSavedHistory(true)}
                    className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1.5"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-[#BBD5D9]" />
                    <span>{getTranslation(language, 'saved.title', 'Saved Routes & Quote History')}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowQuickTrack(true)}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {getTranslation(language, 'trackModal.title', 'Track Consignment by ID')}
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Trust, Support & Community */}
            <div className="space-y-2.5">
              <h4 className="font-bold text-[#FFFFFF] uppercase tracking-wider text-[11px]">
                {getTranslation(language, 'footer.trustSupport', 'Trust & Support')}
              </h4>
              <ul className="space-y-2 text-[#EFF6F6]/90">
                <li>
                  <button
                    onClick={() => setShowAboutModal({ open: true, tab: 'about' })}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {getTranslation(language, 'footer.aboutLink', 'About Last Mile Connect')}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowAboutModal({ open: true, tab: 'faq' })}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {getTranslation(language, 'footer.faqLink', 'FAQs & Mandi Gate Passes')}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowFeedbackModal(true)}
                    className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#BBD5D9]" />
                    <span>{getTranslation(language, 'footer.feedbackLink', 'Contact / Feedback Desk')}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#BBD5D9]" />
                    <span>{getTranslation(language, 'footer.shareLink', 'Share on WhatsApp & X')}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Privacy & Technology */}
            <div className="space-y-2.5">
              <h4 className="font-bold text-[#FFFFFF] uppercase tracking-wider text-[11px]">
                {getTranslation(language, 'footer.privacyCredits', 'Privacy & Credits')}
              </h4>
              <ul className="space-y-2 text-[#EFF6F6]/90">
                <li>
                  <button
                    onClick={() => setShowAboutModal({ open: true, tab: 'privacy' })}
                    className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#BBD5D9]" />
                    <span>{getTranslation(language, 'footer.privacyLink', 'Privacy Policy & Offline Cache')}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowFirebaseConfig(true)}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {getTranslation(language, 'footer.firebaseLink', 'Cloud & Firebase Setup')}
                  </button>
                </li>
                <li className="pt-1">
                  <div className="p-2.5 rounded-xl bg-white/10 border border-[#BBD5D9]/25 text-[11px] space-y-1">
                    <p className="font-bold text-[#FFFFFF] flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#DDECEF]" />
                      {getTranslation(language, 'footer.geminiCredits', 'Powered by Gemini 3.8 Flash')}
                    </p>
                    <p className="text-[10px] text-[#EFF6F6]/85">
                      {getTranslation(language, 'footer.mapsCredits', 'Google Maps Live Grounding for route optimization and mandi facilities.')}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          <div className="border-t border-[#BBD5D9]/25 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#EFF6F6]/90">
            <p>{getTranslation(language, 'footer.allRightsReserved', '© 2026 Last Mile Connect. All rights reserved. Supporting rural farmers & local fleets across Maharashtra.')}</p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowShortcutsModal(true)}
                className="hover:bg-white/20 transition-colors flex items-center gap-1 font-medium bg-white/10 px-2 py-1 rounded-md border border-[#BBD5D9]/30 text-[#FFFFFF]"
                title="Keyboard Shortcuts Cheat Sheet"
              >
                <Keyboard className="w-3.5 h-3.5 text-[#DDECEF]" />
                <span>Shortcuts</span>
                <kbd className="text-[9px] px-1 bg-[#1F3F45] text-[#FFFFFF] rounded border border-[#BBD5D9]/30 font-mono">?</kbd>
              </button>
              <span>•</span>
              <span>{getTranslation(language, 'footer.fastagVerified', 'Fastag Verified')}</span>
              <span>•</span>
              <span>{getTranslation(language, 'footer.otpSecurity', '4-Digit Recipient OTP Security')}</span>
              <span>•</span>
              <span className="font-mono text-[#DDECEF] font-semibold">{getTranslation(language, 'footer.version', 'v2.4 Production')}</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Modals & Drawers */}
      <RateEstimatorModal
        isOpen={showRateEstimator}
        onClose={() => setShowRateEstimator(false)}
        language={language}
        onUseEstimate={handleUseEstimate}
      />

      <ReturnLoadBoardModal
        isOpen={showReturnLoadBoard}
        onClose={() => setShowReturnLoadBoard(false)}
        language={language}
        onSelectReturnTrip={(trip) => {
          localHistoryService.addRecentSearch(`${trip.origin} to ${trip.destination}`);
          setShowReturnLoadBoard(false);
          if (currentUser) {
            setActiveRole('customer');
          } else {
            setAuthModal({ open: true, mode: 'login' });
          }
        }}
      />

      <SavedHistoryModal
        isOpen={showSavedHistory}
        onClose={() => setShowSavedHistory(false)}
        language={language}
        onSelectBookmark={(bm) => {
          localHistoryService.addRecentSearch(`${bm.pickupLocation} to ${bm.dropLocation}`);
          if (currentUser) {
            setActiveRole('customer');
          } else {
            setAuthModal({ open: true, mode: 'login' });
          }
        }}
      />

      <AboutFaqModal
        isOpen={showAboutModal.open}
        initialTab={showAboutModal.tab}
        onClose={() => setShowAboutModal({ open: false, tab: 'about' })}
        language={language}
      />

      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        language={language}
        currentUser={currentUser}
      />

      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        language={language}
      />

      <LiveTrackingModal
        delivery={trackingDelivery}
        onClose={() => setTrackingDelivery(null)}
      />

      <TrackDeliveryModal
        isOpen={showQuickTrack}
        onClose={() => setShowQuickTrack(false)}
        language={language}
        deliveries={storeState.deliveries}
        onSelectForLiveMap={(del) => {
          setShowQuickTrack(false);
          setTrackingDelivery(del);
        }}
      />

      <GoogleMapsGroundingModal
        isOpen={showMapsGrounding}
        onClose={() => setShowMapsGrounding(false)}
        language={language}
      />

      <UserProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        language={language}
        currentUser={currentUser}
      />

      <SupportSystemModal
        isOpen={showSupportModal}
        onClose={() => setShowSupportModal(false)}
        language={language}
        currentUser={currentUser}
        deliveries={storeState.deliveries}
      />

      <NotificationsDrawer
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={storeState.notifications}
        userId={currentUser?.uid || ''}
      />

      <FirebaseConfigModal
        isOpen={showFirebaseConfig}
        onClose={() => setShowFirebaseConfig(false)}
        isLive={isLiveFirebase}
      />

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ ...authModal, open: false })}
        onSuccess={(user) => {
          setActiveRole(user.role);
          setAuthModal({ ...authModal, open: false });
        }}
      />

      <MarketIntelligenceModal
        isOpen={showMarketIntel}
        onClose={() => setShowMarketIntel(false)}
        language={language}
      />

      <PickupDropPointsModal
        isOpen={showAllHubsModal}
        onClose={() => setShowAllHubsModal(false)}
        language={language}
      />

      <KeyboardShortcutsModal
        isOpen={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
        language={language}
      />

      <ThemeSwitcherModal
        isOpen={showThemeModal}
        onClose={() => setShowThemeModal(false)}
        currentMode={theme}
        onSelectThemeMode={(m) => setTheme(m)}
      />
    </div>
  </ToastProvider>
  );
}
