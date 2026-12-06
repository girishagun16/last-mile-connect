import React from 'react';
import { Keyboard, X, Search, PlusCircle, Moon, Share2, HelpCircle, ArrowRight, Palette } from 'lucide-react';
import { AppLanguage } from '../types';
import { getTranslation } from '../utils/i18n';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
  language
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '⌘ / Ctrl + K', action: 'Quick Search & Filter Consignments', icon: <Search className="w-4 h-4 text-warm-primary" /> },
    { key: '⌘ / Ctrl + B', action: 'Book New Farm Consignment', icon: <PlusCircle className="w-4 h-4 text-warm-primary" /> },
    { key: '⌘ / Ctrl + T', action: 'Open Warm Theme Switcher (Light / Dark / System)', icon: <Palette className="w-4 h-4 text-warm-warning" /> },
    { key: '⌘ / Ctrl + D', action: 'Toggle Dark / Light Theme Mode', icon: <Moon className="w-4 h-4 text-warm-warning" /> },
    { key: '⌘ / Ctrl + S', action: 'Share Platform Link & WhatsApp', icon: <Share2 className="w-4 h-4 text-warm-accent" /> },
    { key: 'Shift + ?', action: 'Show Keyboard Shortcuts Cheat Sheet', icon: <Keyboard className="w-4 h-4 text-warm-primary" /> },
    { key: 'Escape', action: 'Close Any Open Modal or Drawer', icon: <X className="w-4 h-4 text-warm-danger" /> }
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-modal-title"
    >
      <div className="bg-warm-surface text-warm w-full max-w-md rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center shadow-inner">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2 id="shortcuts-modal-title" className="text-sm font-bold text-[#FFFFFF]">
                Keyboard Shortcuts
              </h2>
              <p className="text-[11px] text-[#EFF6F6]/90">
                Quick actions for high-efficiency logistics dispatch
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close shortcuts"
            className="p-1.5 rounded-lg text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-2.5 max-h-[70vh] overflow-y-auto bg-warm-bg">
          {shortcuts.map((sc, i) => (
            <div 
              key={i}
              className="flex items-center justify-between p-2.5 rounded-xl border border-warm bg-warm-surface hover:border-warm-primary transition-colors"
            >
              <div className="flex items-center gap-2.5">
                {sc.icon}
                <span className="text-xs font-medium text-warm">
                  {sc.action}
                </span>
              </div>
              <kbd className="px-2.5 py-1 text-[11px] font-mono font-bold bg-warm-surface-2 text-warm border border-warm rounded-lg shadow-2xs">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-warm bg-warm-surface-2 text-center">
          <p className="text-[11px] text-warm-muted">
            Press <kbd className="px-1.5 py-0.5 text-[10px] bg-warm-primary-soft text-warm border border-warm rounded">Esc</kbd> anytime to return to dashboard
          </p>
        </div>
      </div>
    </div>
  );
};
