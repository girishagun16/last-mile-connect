import React from 'react';
import { Palette, X, Check, Sun, Moon, Laptop, Sparkles, ShieldCheck } from 'lucide-react';
import { ThemeMode } from '../utils/theme';
import { toast } from '../utils/toast';

interface ThemeSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMode: ThemeMode;
  onSelectThemeMode: (mode: ThemeMode) => void;
}

export const ThemeSwitcherModal: React.FC<ThemeSwitcherModalProps> = ({
  isOpen,
  onClose,
  currentMode,
  onSelectThemeMode
}) => {
  if (!isOpen) return null;

  const modeOptions: { id: ThemeMode; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'light',
      label: 'Light Theme',
      desc: 'Creamy Main (#FAFCFC) & Pure White cards, Powder Blue accents',
      icon: <Sun className="w-5 h-5 text-[var(--btn-bg)]" />
    },
    {
      id: 'dark',
      label: 'Dark Theme',
      desc: 'Calm Deep Slate-Teal surfaces with Soft Powder Blue highlights',
      icon: <Moon className="w-5 h-5 text-[var(--accent-primary)]" />
    },
    {
      id: 'system',
      label: 'System Preference',
      desc: 'Syncs automatically with your OS light/dark setting',
      icon: <Laptop className="w-5 h-5 text-[var(--btn-bg)]" />
    }
  ];

  const paletteSwatches = [
    { name: 'Main Background', hex: '#FAFCFC', role: 'Light Creamy Canvas' },
    { name: 'Secondary Background', hex: '#EFF6F6', role: 'Subtle Gradient Tint' },
    { name: 'Light Powder Blue', hex: '#DDECEF', role: 'Soft Highlights' },
    { name: 'Soft Blue Accent', hex: '#BBD5D9', role: 'Accents & Outlines' },
    { name: 'Primary Accent', hex: '#779DA5', role: 'Primary Buttons' },
    { name: 'Button Hover', hex: '#5F8790', role: 'Hover & Active States' },
    { name: 'Dark Text / Footer', hex: '#315B63', role: 'Headings & Footer BG' },
    { name: 'Card Background', hex: '#FFFFFF', role: 'Clean Cards' },
    { name: 'Section Background', hex: '#F5F9F8', role: 'Panels & Tables' },
    { name: 'Borders', hex: '#DCE9E9', role: 'Card & Input Borders' }
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-modal-title"
    >
      <div className="bg-warm-surface text-warm w-full max-w-lg rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4.5 border-b border-warm flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFFFFF]/20 text-[#FFFFFF] flex items-center justify-center shadow-warm-sm border border-[#FFFFFF]/30">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 id="theme-modal-title" className="text-base font-bold text-[#FFFFFF] tracking-tight flex items-center gap-2">
                <span>Powder Blue & Cream Theme</span>
                <span className="text-[10px] bg-[#FFFFFF]/20 text-[#FFFFFF] px-2 py-0.5 rounded-full font-mono uppercase">
                  CSS Variables
                </span>
              </h2>
              <p className="text-xs text-[#FFFFFF]/90">
                Light, calm & trustworthy palette with clear contrast
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close theme modal"
            className="p-2 rounded-xl text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Light / Dark / System Options */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-warm-muted block mb-3">
              Theme Mode (Light / Dark / System)
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {modeOptions.map(option => {
                const isSelected = currentMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      onSelectThemeMode(option.id);
                      toast.success(`Theme set to ${option.label}`, 'Appearance');
                    }}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-warm-primary bg-warm-surface-2 ring-2 ring-[var(--btn-bg)] shadow-warm-sm'
                        : 'border-warm bg-warm-surface hover:bg-warm-surface-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-warm-surface-3 flex items-center justify-center shrink-0">
                        {option.icon}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-warm flex items-center gap-2">
                          <span>{option.label}</span>
                          {isSelected && (
                            <span className="text-[10px] bg-[var(--btn-bg)] text-[#FFFFFF] px-1.5 py-0.2 rounded-md font-semibold">
                              Active
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-warm-muted">{option.desc}</div>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-warm-primary shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Color Palette Swatches */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-warm-muted">
                Powder Blue & Cream System Tokens
              </label>
              <span className="text-[10px] text-warm-muted flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-warm-primary" /> High Contrast
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
              {paletteSwatches.map((swatch, idx) => (
                <div 
                  key={idx}
                  className="p-2.5 rounded-xl border border-warm bg-warm-surface-2 flex items-center gap-2.5"
                >
                  <span 
                    className="w-6 h-6 rounded-lg border border-warm shrink-0 shadow-2xs"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="overflow-hidden">
                    <p className="text-[11px] font-bold text-warm truncate">{swatch.name}</p>
                    <p className="text-[9px] font-mono text-warm-muted">{swatch.hex} • {swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Color Definition Guide Callout */}
          <div className="p-3.5 rounded-2xl bg-warm-surface-2 border border-warm flex items-start gap-3 text-xs">
            <Sparkles className="w-4 h-4 text-warm-primary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-warm">Central CSS Variable Definition</p>
              <p className="text-warm-muted text-[11px] leading-relaxed">
                All Powder Blue & Cream tokens (<code className="font-mono text-warm-primary font-bold">--bg-primary</code>, <code className="font-mono text-warm-primary font-bold">--card-bg</code>, <code className="font-mono text-warm-primary font-bold">--btn-bg</code>, <code className="font-mono text-warm-primary font-bold">--footer-bg</code>) are defined in <code className="font-mono font-bold">src/index.css</code>.
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-warm bg-warm-surface flex items-center justify-between text-xs">
          <span className="text-[11px] text-warm-muted">
            Smooth 200ms transition
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 btn-brand-primary text-xs font-bold rounded-xl"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
