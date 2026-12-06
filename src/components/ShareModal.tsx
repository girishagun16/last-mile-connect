import React, { useState } from 'react';
import { 
  Share2, 
  X, 
  Copy, 
  Check, 
  MessageCircle, 
  Globe, 
  Send
} from 'lucide-react';
import { AppLanguage } from '../types';
import { getTranslation } from '../utils/i18n';

import { toast } from '../utils/toast';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  language
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://lastmileconnect.in';
  const shareText = "Check out Last Mile Connect — Maharashtra's rural logistics & APMC dispatch network connecting farmers and mini-trucks with fair rates, live GPS tracking, and return loads!";

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        const input = document.createElement('input');
        input.value = currentUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      toast.success(getTranslation(language, 'shareModal.linkCopied', 'Link copied to clipboard!'), 'Link Copied');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      toast.error('Unable to copy link to clipboard.', 'Copy Failed');
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${currentUrl}`)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-title"
      dir={language === 'ur' ? 'rtl' : 'ltr'}
    >
      <div className="bg-warm-surface text-warm w-full max-w-md rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center shadow-inner">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 id="share-title" className="text-base font-bold text-[#FFFFFF]">
                {getTranslation(language, 'shareModal.title', 'Share Last Mile Connect')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                {getTranslation(language, 'shareModal.subtitle', 'Help empower rural farmers and local transporters across Maharashtra')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close share dialog"
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 bg-warm-bg">
          {/* WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center space-x-2.5 py-3.5 px-4 btn-brand-primary font-bold text-xs rounded-2xl transition-all hover:scale-[1.01]"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{getTranslation(language, 'shareModal.shareWhatsApp', 'Share on WhatsApp')}</span>
          </a>

          {/* X / Twitter Button */}
          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center space-x-2.5 py-3.5 px-4 bg-[#315B63] hover:bg-[#5F8790] text-[#FFFFFF] font-bold text-xs rounded-2xl border border-[#315B63] transition-all hover:scale-[1.01] shadow-warm-sm"
          >
            <span className="font-mono font-black text-sm">𝕏</span>
            <span>{getTranslation(language, 'shareModal.shareX', 'Share on X (Twitter)')}</span>
          </a>

          {/* Copy Direct Link */}
          <div className="pt-2">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-warm-muted block mb-1.5">
              {getTranslation(language, 'common.copy', 'Copy Link')}
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                readOnly
                value={currentUrl}
                className="flex-1 text-xs px-3 py-2.5 bg-warm-surface border border-warm rounded-xl text-warm select-all outline-none"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all ${
                  copied
                    ? 'bg-[var(--success)] text-[#FFFFFF]'
                    : 'btn-terracotta-outline'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{getTranslation(language, 'common.copied', 'Copied!')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{getTranslation(language, 'common.copy', 'Copy')}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="px-6 py-3.5 border-t border-warm bg-warm-surface-2 text-center text-[11px] text-warm-muted">
          <span>{getTranslation(language, 'common.appTagline', 'Rural Maharashtra Logistics Network')}</span>
        </div>
      </div>
    </div>
  );
};
