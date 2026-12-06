import React, { useState } from 'react';
import { 
  Truck, 
  ArrowRight, 
  Calculator, 
  RotateCcw, 
  ShieldCheck, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Navigation,
  ChevronDown,
  ChevronUp,
  Layers,
  Users
} from 'lucide-react';
import { AppLanguage } from '../types';
import { getTranslation } from '../utils/i18n';

interface LandingHeroSectionProps {
  language: AppLanguage;
  onBookNow: () => void;
  onOpenEstimator: () => void;
  onOpenBackhaul: () => void;
  onOpenMapsGrounding?: () => void;
  isAuthenticated: boolean;
}

export const LandingHeroSection: React.FC<LandingHeroSectionProps> = ({
  language,
  onBookNow,
  onOpenEstimator,
  onOpenBackhaul,
  onOpenMapsGrounding,
  isAuthenticated
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <section className="mb-8 rounded-3xl overflow-hidden border border-warm bg-gradient-warm-hero text-warm shadow-warm relative transition-all">
      {/* Decorative ambient background blur */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--accent-primary)]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[var(--bg-secondary)]/35 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Bar */}
      <div className="px-6 py-2.5 border-b border-warm flex items-center justify-between text-xs text-warm bg-warm-surface/75 backdrop-blur-xs">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[var(--btn-bg)] animate-pulse" />
          <span className="font-semibold text-[11px] sm:text-xs tracking-wide text-warm">
            {getTranslation(language, 'landing.activeCorridor', 'Maharashtra Rural Corridor Active • Baramati • Pune • Satara • Kolhapur • Nashik • Solapur')}
          </span>
        </div>
        {isAuthenticated && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center space-x-1 text-[11px] font-semibold text-warm-muted hover:text-warm transition-colors"
            aria-label={collapsed ? "Expand Overview" : "Collapse Overview"}
          >
            <span>{collapsed ? getTranslation(language, 'landing.showOverview', 'Show Overview') : getTranslation(language, 'landing.minimize', 'Minimize')}</span>
            {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {!collapsed && (
        <div className="p-6 sm:p-10 lg:p-12 relative z-10 space-y-10">
          {/* Main Hero Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-warm-surface/90 border border-warm text-warm text-xs font-semibold shadow-2xs backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-warm-primary" />
              <span>{getTranslation(language, 'landing.badge', 'Decentralized Rural Freight & APMC Dispatch')}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-warm leading-tight">
              {getTranslation(language, 'landing.headline', 'Reliable Last-Mile Dispatch from Farm Gate to APMC Mandis')}
            </h1>

            <p className="text-sm sm:text-base text-warm-muted leading-relaxed font-medium max-w-2xl">
              {getTranslation(language, 'landing.subheadline', 'Connecting rural growers, small businesses, and verified mini-truck fleets with instant transparent pricing, live GPS routing, and deadhead return-load savings across rural Maharashtra.')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onBookNow}
                className="flex items-center space-x-2 px-6 py-3.5 btn-brand-primary font-bold text-xs sm:text-sm rounded-2xl transition-all hover:scale-[1.02] active:scale-95"
              >
                <span>{isAuthenticated ? getTranslation(language, 'landing.ctaBook', 'Book Consignment') : getTranslation(language, 'landing.ctaGetStarted', 'Get Started Now')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenEstimator}
                className="flex items-center space-x-2 px-5 py-3.5 bg-warm-surface hover:bg-warm-surface-3 text-warm font-semibold text-xs sm:text-sm rounded-2xl border border-warm transition-all shadow-warm-sm"
              >
                <Calculator className="w-4 h-4 text-warm-primary" />
                <span>{getTranslation(language, 'landing.ctaEstimator', 'Freight & Toll Estimator')}</span>
              </button>

              <button
                type="button"
                onClick={onOpenBackhaul}
                className="flex items-center space-x-2 px-5 py-3.5 bg-warm-surface hover:bg-warm-surface-3 text-warm font-semibold text-xs sm:text-sm rounded-2xl border border-[var(--accent-primary)] transition-all shadow-warm-sm"
              >
                <RotateCcw className="w-4 h-4 text-warm-primary" />
                <span>{getTranslation(language, 'landing.ctaReturnLoads', 'Return Loads (-40%)')}</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2 border-t border-warm">
            <div className="p-3.5 rounded-2xl bg-warm-surface/90 border border-warm shadow-warm-sm backdrop-blur-xs">
              <p className="text-[10px] uppercase font-bold text-warm-muted tracking-wider">
                {getTranslation(language, 'landing.statFleet', 'Active Fleet')}
              </p>
              <p className="text-lg sm:text-2xl font-black text-warm font-mono mt-0.5">
                {getTranslation(language, 'landing.statFleetValue', '240+ Trucks')}
              </p>
              <p className="text-[10px] text-warm-primary font-semibold">
                {getTranslation(language, 'landing.statFleetSub', 'Tata Ace, Ape & Dost')}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-warm-surface/90 border border-warm shadow-warm-sm backdrop-blur-xs">
              <p className="text-[10px] uppercase font-bold text-warm-muted tracking-wider">
                {getTranslation(language, 'landing.statMandis', 'APMC Mandis Covered')}
              </p>
              <p className="text-lg sm:text-2xl font-black text-warm font-mono mt-0.5">
                {getTranslation(language, 'landing.statMandisValue', '14 Hubs')}
              </p>
              <p className="text-[10px] text-warm-primary font-semibold">
                {getTranslation(language, 'landing.statMandisSub', 'Pune, Vashi, Solapur')}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-warm-surface/90 border border-warm shadow-warm-sm backdrop-blur-xs">
              <p className="text-[10px] uppercase font-bold text-warm-muted tracking-wider">
                {getTranslation(language, 'landing.statMatchTime', 'Avg. Match Time')}
              </p>
              <p className="text-lg sm:text-2xl font-black text-warm font-mono mt-0.5">
                {getTranslation(language, 'landing.statMatchTimeValue', '18 Mins')}
              </p>
              <p className="text-[10px] text-warm-primary font-semibold">
                {getTranslation(language, 'landing.statMatchTimeSub', 'Direct WhatsApp sync')}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-warm-surface/90 border border-warm shadow-warm-sm backdrop-blur-xs">
              <p className="text-[10px] uppercase font-bold text-warm-muted tracking-wider">
                {getTranslation(language, 'landing.statSavings', 'Farmer Freight Savings')}
              </p>
              <p className="text-lg sm:text-2xl font-black text-warm-primary font-mono mt-0.5">
                {getTranslation(language, 'landing.statSavingsValue', 'Up to 35%')}
              </p>
              <p className="text-[10px] text-warm-muted">
                {getTranslation(language, 'landing.statSavingsSub', 'Via load consolidation')}
              </p>
            </div>
          </div>

          {/* How It Works - 3 Steps Section */}
          <div className="pt-4 border-t border-warm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-warm-primary">
                  {getTranslation(language, 'landing.howTitle', 'How Last Mile Connect Works')}
                </h2>
                <p className="text-xs text-warm-muted mt-0.5">
                  {getTranslation(language, 'landing.howSubtitle', 'Streamlined, transparent 3-step logistics for rural entrepreneurs & transporters')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Step 1 */}
              <div className="p-5 rounded-2xl bg-warm-surface/95 border border-warm shadow-warm-sm backdrop-blur-xs relative group hover:border-warm-primary transition-all">
                <div className="w-8 h-8 rounded-xl bg-[var(--btn-bg)] text-[#FFFFFF] font-black text-sm flex items-center justify-center mb-3 shadow-2xs">
                  1
                </div>
                <h3 className="text-sm font-bold text-warm mb-1">
                  {getTranslation(language, 'landing.step1Title', '1. Book Cargo & Set Farm Coordinates')}
                </h3>
                <p className="text-xs text-warm-muted leading-relaxed">
                  {getTranslation(language, 'landing.step1Desc', 'Enter your pickup taluka, cargo weight (grapes, onions, milk, dairy, poultry), and destination mandi. Select standard or shared load consolidation.')}
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-5 rounded-2xl bg-warm-surface/95 border border-warm shadow-warm-sm backdrop-blur-xs relative group hover:border-warm-primary transition-all">
                <div className="w-8 h-8 rounded-xl bg-[var(--btn-bg)] text-[#FFFFFF] font-black text-sm flex items-center justify-center mb-3 shadow-2xs">
                  2
                </div>
                <h3 className="text-sm font-bold text-warm mb-1">
                  {getTranslation(language, 'landing.step2Title', '2. AI Routing & Transporter Match')}
                </h3>
                <p className="text-xs text-warm-muted leading-relaxed">
                  {getTranslation(language, 'landing.step2Desc', 'Gemini AI and live Google Maps optimize the highway corridor. A nearby verified local driver with matching payload capacity is dispatched.')}
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-5 rounded-2xl bg-warm-surface/95 border border-warm shadow-warm-sm backdrop-blur-xs relative group hover:border-warm-primary transition-all">
                <div className="w-8 h-8 rounded-xl bg-[var(--btn-bg)] text-[#FFFFFF] font-black text-sm flex items-center justify-center mb-3 shadow-2xs">
                  3
                </div>
                <h3 className="text-sm font-bold text-warm mb-1">
                  {getTranslation(language, 'landing.step3Title', '3. Live GPS & Secure OTP Handover')}
                </h3>
                <p className="text-xs text-warm-muted leading-relaxed">
                  {getTranslation(language, 'landing.step3Desc', 'Monitor mini-truck progress in real time. Driver receives clearance and payment release only after verifying the 4-digit recipient OTP at the mandi.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
