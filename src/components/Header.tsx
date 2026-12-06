import React, { useState, useRef, useEffect } from 'react';
import { 
  Truck, 
  Bell, 
  UserCheck, 
  ShieldAlert, 
  Flame, 
  CheckCircle2, 
  RefreshCw,
  LogOut,
  MapPin,
  Sparkles,
  Globe,
  Search,
  User,
  LifeBuoy,
  ChevronDown,
  Check,
  Sun,
  Moon,
  Palette,
  Calculator,
  RotateCcw,
  Bookmark,
  Share2,
  Menu,
  X,
  TrendingUp,
  Warehouse
} from 'lucide-react';
import { AppUser, UserRole, AppLanguage, OfflineQueueItem } from '../types';
import { appStore } from '../services/store';
import { getTranslation, SUPPORTED_LANGUAGES_LIST } from '../utils/i18n';
import { OfflineSyncBadge } from './OfflineSyncBadge';
import { ThemeMode } from '../utils/theme';

interface HeaderProps {
  currentUser: AppUser | null;
  unreadCount: number;
  language: AppLanguage;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenThemeModal?: () => void;
  onOpenNotifications: () => void;
  onOpenFirebaseConfig: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenQuickTrack: () => void;
  onOpenMapsGrounding?: () => void;
  onOpenMarketIntel?: () => void;
  onOpenAllHubs?: () => void;
  onOpenEstimator: () => void;
  onOpenBackhaul: () => void;
  onOpenSavedHistory: () => void;
  onOpenShare: () => void;
  onOpenAbout: () => void;
  onOpenFeedback: () => void;
  onOpenProfile: () => void;
  onOpenSupport: () => void;
  onLogout: () => void;
  activeRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  isLiveFirebase: boolean;
  isSimulatedOffline: boolean;
  offlineQueue: OfflineQueueItem[];
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  unreadCount,
  language,
  theme,
  onToggleTheme,
  onOpenThemeModal,
  onOpenNotifications,
  onOpenFirebaseConfig,
  onOpenAuth,
  onOpenQuickTrack,
  onOpenMapsGrounding,
  onOpenMarketIntel,
  onOpenAllHubs,
  onOpenEstimator,
  onOpenBackhaul,
  onOpenSavedHistory,
  onOpenShare,
  onOpenAbout,
  onOpenFeedback,
  onOpenProfile,
  onOpenSupport,
  onLogout,
  activeRole,
  onChangeRole,
  isLiveFirebase,
  isSimulatedOffline,
  offlineQueue
}) => {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const roleMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setShowLangMenu(false);
      }
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target as Node)) {
        setShowRoleMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const state = appStore.getState();

  const handleSwitchUserToRole = (role: UserRole) => {
    const userForRole = state.users.find(u => u.role === role);
    if (userForRole) {
      appStore.setCurrentUser(userForRole);
    }
    onChangeRole(role);
    setShowRoleMenu(false);
  };

  const handleSelectLanguage = (lang: AppLanguage) => {
    appStore.setLanguage(lang);
    setShowLangMenu(false);
  };

  const getLanguageLabel = (lang: AppLanguage) => {
    const item = SUPPORTED_LANGUAGES_LIST.find(l => l.code === lang);
    return item ? item.nativeName : 'English';
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-warm-header border-b border-warm text-warm shadow-warm-sm backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">
          
          {/* Brand Logo & Tag */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-warm-surface hover:bg-warm-surface-3 text-warm border border-warm transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-warm-brand flex items-center justify-center shadow-warm-sm">
              <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-[#FFFFFF]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sm sm:text-base lg:text-lg tracking-tight text-warm whitespace-nowrap">
                  Last Mile Connect
                </span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-warm-surface text-warm border border-warm shadow-2xs">
                  <MapPin className="w-3 h-3 mr-1 text-warm-primary" />
                  {getTranslation(language, 'common.maharashtra', 'Maharashtra')}
                </span>
              </div>
              <p className="text-[10px] text-warm-muted hidden xl:block">
                {getTranslation(language, 'common.appTagline', 'Rural Maharashtra Logistics & Transport Network')}
              </p>
            </div>
          </div>

          {/* Center Navigation Tools (Desktop & Tablet) */}
          <div className="hidden lg:flex items-center space-x-1.5">
            {/* Quick Rate & Toll Estimator */}
            <button
              onClick={onOpenEstimator}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-xs font-semibold text-warm transition-colors shadow-2xs"
              title="Estimate Freight & Highway Fastag Tolls"
            >
              <Calculator className="w-3.5 h-3.5 text-warm-primary" />
              <span>Estimator</span>
            </button>

            {/* Backhaul Return Loads */}
            <button
              onClick={onOpenBackhaul}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-xs font-semibold text-warm transition-colors shadow-2xs"
              title="View Empty Return Trips (-40% Discount)"
            >
              <RotateCcw className="w-3.5 h-3.5 text-warm-primary" />
              <span>Return Loads</span>
              <span className="text-[9px] bg-[var(--accent-primary)]/40 text-warm px-1 rounded font-bold">-40%</span>
            </button>

            {/* Saved History */}
            <button
              onClick={onOpenSavedHistory}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-xs font-semibold text-warm transition-colors shadow-2xs"
              title="Locally Saved Bookmarks & History"
            >
              <Bookmark className="w-3.5 h-3.5 text-warm-primary" />
              <span>Saved</span>
            </button>

            {/* Mandi Intelligence & AI Advisor */}
            {onOpenMarketIntel && (
              <button
                onClick={onOpenMarketIntel}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-[var(--accent-primary)] text-xs text-warm transition-all shadow-2xs"
                title="Mandi Price Trends, Arbitrage & AI Assistant (gemini-3.8-flash)"
              >
                <TrendingUp className="w-3.5 h-3.5 text-warm-primary" />
                <span className="font-bold">{language === 'mr' ? 'बाजार भाव' : language === 'hi' ? 'मंडी भाव' : 'Mandi Intel'}</span>
                <span className="text-[9px] bg-[var(--btn-bg)] text-[#FFFFFF] px-1 py-0.2 rounded font-mono font-bold">AI</span>
              </button>
            )}

            {/* Hubs & Mandis Map Directory */}
            {onOpenAllHubs && (
              <button
                onClick={onOpenAllHubs}
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-xs text-warm transition-colors shadow-2xs"
                title="Verified APMC Mandis, Hubs & Cold Storages"
              >
                <Warehouse className="w-3.5 h-3.5 text-warm-primary" />
                <span>{language === 'mr' ? 'हब व शीतगृहे' : language === 'hi' ? 'हब व शीतगृह' : 'Hubs & Mandis'}</span>
              </button>
            )}

            {/* Google Maps Live Grounding */}
            {onOpenMapsGrounding && (
              <button
                onClick={onOpenMapsGrounding}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-[var(--accent-primary)] text-xs text-warm transition-all shadow-2xs"
                title="Explore Google Maps Grounded Facilities & Routes (gemini-3.8-flash)"
              >
                <MapPin className="w-3.5 h-3.5 text-warm-primary animate-pulse" />
                <span className="font-bold">{language === 'mr' ? 'मॅप्स' : language === 'hi' ? 'मैप्स' : 'Maps Live'}</span>
                <span className="text-[9px] bg-[var(--btn-bg)] text-[#FFFFFF] px-1 py-0.2 rounded font-mono font-semibold">AI</span>
              </button>
            )}

            {/* Quick Tracking Button */}
            <button
              onClick={onOpenQuickTrack}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-xs text-warm transition-colors shadow-2xs"
              title="Track by Consignment ID"
            >
              <Search className="w-3.5 h-3.5 text-warm-primary" />
              <span className="hidden xl:inline">{getTranslation(language, 'nav.trackByDeliveryId', 'Track ID')}</span>
            </button>
          </div>

          {/* Role Switcher */}
          <div className="flex items-center bg-warm-surface p-1 rounded-xl border border-warm shadow-2xs">
            <button
              id="role-btn-customer"
              onClick={() => handleSwitchUserToRole('customer')}
              className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all ${
                activeRole === 'customer'
                  ? 'bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm'
                  : 'text-warm-muted hover:text-warm hover:bg-warm-surface-2'
              }`}
            >
              {language === 'mr' ? 'शेतकरी' : language === 'hi' ? 'ग्राहक' : 'Customer'}
            </button>

            <button
              id="role-btn-transporter"
              onClick={() => handleSwitchUserToRole('transporter')}
              className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all ${
                activeRole === 'transporter'
                  ? 'bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm'
                  : 'text-warm-muted hover:text-warm hover:bg-warm-surface-2'
              }`}
            >
              {language === 'mr' ? 'वाहतूक' : language === 'hi' ? 'ट्रांसपोर्ट' : 'Transporter'}
            </button>

            <button
              id="role-btn-admin"
              onClick={() => handleSwitchUserToRole('admin')}
              className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all ${
                activeRole === 'admin'
                  ? 'bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm'
                  : 'text-warm-muted hover:text-warm hover:bg-warm-surface-2'
              }`}
            >
              {language === 'mr' ? 'व्यवस्था' : language === 'hi' ? 'प्रशासक' : 'Admin'}
            </button>
          </div>

          {/* Right Actions: Dark Mode, Language, Share, Notifications, User */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            
            {/* Dark/Light Mode Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-warm-primary transition-colors shadow-2xs"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-warm" />}
            </button>

            {/* Warm Theme Switcher (Light / Dark / System) */}
            {onOpenThemeModal && (
              <button
                onClick={onOpenThemeModal}
                className="p-2 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-warm-primary transition-colors shadow-2xs"
                title="Powder Blue & Cream Theme Switcher (Light / Dark / System)"
                aria-label="Open theme switcher"
              >
                <Palette className="w-4 h-4" />
              </button>
            )}

            {/* Share Button */}
            <button
              onClick={onOpenShare}
              className="hidden sm:flex p-2 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-warm transition-colors shadow-2xs"
              title="Share Last Mile Connect"
              aria-label="Share platform"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Offline Mode Sync Badge */}
            <div className="hidden sm:block">
              <OfflineSyncBadge
                language={language}
                isSimulatedOffline={isSimulatedOffline}
                offlineQueue={offlineQueue}
              />
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative" ref={langMenuRef}>
              <button
                id="language-selector-dropdown-btn"
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-xs font-semibold text-warm transition-all shadow-2xs"
                title="Change Language"
                aria-expanded={showLangMenu}
              >
                <Globe className="w-3.5 h-3.5 text-warm-primary" />
                <span className="text-warm font-bold">{getLanguageLabel(language)}</span>
                <ChevronDown className={`w-3 h-3 text-warm-muted transition-transform ${showLangMenu ? 'rotate-180' : ''}`} />
              </button>

              {showLangMenu && (
                <div 
                  id="language-selector-menu"
                  className="absolute right-0 mt-2 w-48 max-h-80 overflow-y-auto rounded-2xl bg-warm-surface border border-warm shadow-warm-lg py-1.5 z-50 animate-in fade-in zoom-in-95 backdrop-blur-md divide-y divide-[var(--border-color)]"
                >
                  <div className="px-3 py-1.5 text-[10px] font-bold text-warm-muted uppercase tracking-wider">
                    {getTranslation(language, 'nav.selectLanguage', 'Select Language')}
                  </div>
                  <div className="py-1">
                    {SUPPORTED_LANGUAGES_LIST.map((langItem) => {
                      const isSelected = language === langItem.code;
                      return (
                        <button
                          key={langItem.code}
                          onClick={() => handleSelectLanguage(langItem.code)}
                          dir={langItem.dir}
                          className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between transition-colors ${
                            isSelected 
                              ? 'bg-warm-surface-3 text-warm font-bold' 
                              : 'text-warm hover:bg-warm-surface-2'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">{langItem.nativeName}</span>
                            <span className="text-[10px] text-warm-muted font-normal">({langItem.label})</span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-warm-primary shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <button
              id="notifications-trigger-btn"
              onClick={onOpenNotifications}
              aria-label="View notifications"
              className="relative p-2 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-warm transition-colors shadow-2xs"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.2 min-w-4 h-4 rounded-full bg-[var(--btn-bg)] text-[#FFFFFF] text-[10px] font-bold flex items-center justify-center ring-2 ring-[var(--card-bg)]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth */}
            {currentUser ? (
              <div className="relative" ref={roleMenuRef}>
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  className="flex items-center space-x-1.5 p-1.5 rounded-xl bg-warm-surface hover:bg-warm-surface-3 border border-warm text-xs shadow-2xs"
                >
                  <div className="w-6 h-6 rounded-full bg-[var(--btn-bg)] text-[#FFFFFF] font-bold flex items-center justify-center text-xs">
                    {currentUser.name.charAt(0)}
                  </div>
                  <ChevronDown className="w-3 h-3 text-warm-muted" />
                </button>

                {showRoleMenu && (
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-warm-surface border border-warm shadow-warm-lg py-2 z-50">
                    <div className="px-4 py-2 border-b border-warm">
                      <p className="text-xs font-semibold text-warm">{currentUser.name}</p>
                      <p className="text-[11px] text-warm-muted">{currentUser.email}</p>
                      <p className="text-[11px] text-warm-primary font-semibold mt-0.5">{currentUser.phone}</p>
                      <p className="text-[10px] text-warm-muted mt-0.5">{currentUser.villageOrCity}, {currentUser.district}</p>
                    </div>

                    <div className="px-2 py-1">
                      <button
                        onClick={() => {
                          onOpenProfile();
                          setShowRoleMenu(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-warm hover:bg-warm-surface-2 flex items-center gap-2"
                      >
                        <User className="w-3.5 h-3.5 text-warm-primary" />
                        <span>Profile & Details</span>
                      </button>
                    </div>

                    <div className="px-2 py-1 border-t border-warm">
                      <p className="text-[10px] font-semibold uppercase text-warm-muted px-2 py-1">
                        Switch Test Account (Demo)
                      </p>
                      {state.users.map(u => (
                        <button
                          key={u.uid}
                          onClick={() => {
                            appStore.setCurrentUser(u);
                            onChangeRole(u.role);
                            setShowRoleMenu(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                            u.uid === currentUser.uid ? 'bg-warm-surface-3 text-warm font-bold' : 'text-warm hover:bg-warm-surface-2'
                          }`}
                        >
                          <span className="truncate">{u.name}</span>
                          <span className="text-[10px] uppercase font-mono text-warm-muted ml-2">{u.role}</span>
                        </button>
                      ))}
                    </div>

                    <div className="border-t border-warm pt-1 px-2">
                      <button
                        onClick={() => {
                          onLogout();
                          setShowRoleMenu(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-warm-danger hover:bg-warm-surface-2 flex items-center space-x-2 font-semibold"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => onOpenAuth('login')}
                  className="px-2.5 py-1.5 text-xs font-semibold btn-terracotta-outline rounded-xl"
                >
                  Log In
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  className="px-2.5 py-1.5 text-xs font-semibold btn-brand-primary rounded-xl"
                >
                  Register
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-warm bg-warm-surface/95 backdrop-blur-md px-4 py-3 space-y-2 animate-fade-in">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => {
                onOpenEstimator();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 p-2 rounded-xl bg-warm-surface-2 border border-warm text-warm font-medium"
            >
              <Calculator className="w-4 h-4 text-warm-primary" />
              <span>Freight Estimator</span>
            </button>
            <button
              onClick={() => {
                onOpenBackhaul();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 p-2 rounded-xl bg-warm-surface-2 border border-warm text-warm font-medium"
            >
              <RotateCcw className="w-4 h-4 text-warm-primary" />
              <span>Return Loads (-40%)</span>
            </button>
            <button
              onClick={() => {
                onOpenSavedHistory();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 p-2 rounded-xl bg-warm-surface-2 border border-warm text-warm font-medium"
            >
              <Bookmark className="w-4 h-4 text-warm-primary" />
              <span>Saved Quotes</span>
            </button>
            <button
              onClick={() => {
                onOpenQuickTrack();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 p-2 rounded-xl bg-warm-surface-2 border border-warm text-warm font-medium"
            >
              <Search className="w-4 h-4 text-warm-primary" />
              <span>Track ID</span>
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-warm text-xs">
            <button
              onClick={() => {
                onOpenAbout();
                setMobileMenuOpen(false);
              }}
              className="text-warm-muted hover:text-warm"
            >
              About & FAQs
            </button>
            <button
              onClick={() => {
                onOpenFeedback();
                setMobileMenuOpen(false);
              }}
              className="text-warm-muted hover:text-warm"
            >
              Contact / Feedback
            </button>
            <button
              onClick={() => {
                onOpenShare();
                setMobileMenuOpen(false);
              }}
              className="text-warm-primary font-semibold"
            >
              Share App
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
