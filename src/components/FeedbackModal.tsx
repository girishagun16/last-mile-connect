import React, { useState } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  CheckCircle2, 
  Phone, 
  MapPin, 
  ThumbsUp, 
  AlertCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { AppLanguage, AppUser } from '../types';
import { getTranslation } from '../utils/i18n';
import { toast } from '../utils/toast';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  currentUser: AppUser | null;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  language,
  currentUser
}) => {
  const [category, setCategory] = useState<'feedback' | 'corridor_request' | 'driver_issue' | 'other'>('feedback');
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [location, setLocation] = useState(currentUser?.villageOrCity || 'Baramati');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});

  if (!isOpen) return null;

  const validateForm = () => {
    const errs: { name?: string; phone?: string; message?: string } = {};
    if (!name.trim() || name.trim().length < 2) {
      errs.name = 'Please enter your name (minimum 2 characters)';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!message.trim() || message.trim().length < 5) {
      errs.message = 'Please provide details for your inquiry (minimum 5 characters)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please correct the highlighted fields before submitting.', 'Validation Error');
      return;
    }

    try {
      // Save feedback to local storage
      const existing = JSON.parse(localStorage.getItem('lmc_user_feedback') || '[]');
      const newEntry = {
        id: `fb_${Date.now()}`,
        category,
        name: name.trim(),
        phone: phone.trim(),
        location: location.trim(),
        message: message.trim(),
        rating,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('lmc_user_feedback', JSON.stringify([newEntry, ...existing].slice(0, 30)));
    } catch {
      // Ignore if localStorage unavailable
    }

    setSubmitted(true);
    toast.success('Your message has been received by our regional team.', 'Feedback Recorded');
  };

  const handleReset = () => {
    setSubmitted(false);
    setMessage('');
    setErrors({});
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-title"
      dir={language === 'ur' ? 'rtl' : 'ltr'}
    >
      <div className="bg-warm-surface text-warm w-full max-w-xl rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center shadow-inner">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 id="feedback-title" className="text-base font-bold text-[#FFFFFF]">
                {getTranslation(language, 'feedbackModal.title', 'Contact & Feedback Desk')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                {getTranslation(language, 'feedbackModal.subtitle', 'Help us improve rural freight & APMC connections in Maharashtra')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close form"
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4 animate-fade-in bg-warm-bg">
            <div className="w-16 h-16 rounded-full badge-delivered flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10 text-warm-success" />
            </div>
            <h3 className="text-lg font-bold text-warm">
              {getTranslation(language, 'feedbackModal.successTitle', 'Thank you for your feedback!')}
            </h3>
            <p className="text-xs text-warm-muted max-w-md mx-auto leading-relaxed">
              {getTranslation(language, 'feedbackModal.successDesc', 'Our regional logistics coordinator will review your remarks and respond within 24 hours.')}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2.5 btn-brand-primary rounded-xl text-xs font-bold transition-all"
              >
                {getTranslation(language, 'common.close', 'Close')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-warm-bg">
            {/* Category selection */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-warm-muted block mb-2">
                {getTranslation(language, 'feedbackModal.catFeedback', 'Feedback Topic')}
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'feedback', label: getTranslation(language, 'feedbackModal.catFeedback', 'General Feedback') },
                  { id: 'corridor_request', label: getTranslation(language, 'feedbackModal.catCorridor', 'Request New Route/Mandi') },
                  { id: 'driver_issue', label: getTranslation(language, 'feedbackModal.catDriver', 'Driver / Transporter Issue') },
                  { id: 'other', label: getTranslation(language, 'feedbackModal.catOther', 'Partnership / APMC Inquiry') }
                ].map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id as any)}
                    className={`p-2 rounded-xl border text-left font-medium transition-all ${
                      category === cat.id
                        ? 'border-warm-primary bg-warm-primary-soft text-warm font-semibold'
                        : 'border-warm bg-warm-surface text-warm hover:border-warm-primary'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* User details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-warm block mb-1">
                  {getTranslation(language, 'feedbackModal.nameLabel', 'Your Name')} <span className="text-warm-danger">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => {
                    setName(e.target.value);
                    if (errors.name) setErrors(prev => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Ramesh More"
                  className={`w-full px-3 py-2 bg-warm-surface border rounded-xl outline-none text-warm ${
                    errors.name ? 'border-[var(--danger)]' : 'border-warm'
                  }`}
                />
                {errors.name && <p className="text-[11px] text-warm-danger mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-warm block mb-1">
                  {getTranslation(language, 'feedbackModal.phoneLabel', 'Phone / WhatsApp')} <span className="text-warm-danger">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="+91 98XXX XXXXX"
                  className={`w-full px-3 py-2 bg-warm-surface border rounded-xl outline-none text-warm ${
                    errors.phone ? 'border-[var(--danger)]' : 'border-warm'
                  }`}
                />
                {errors.phone && <p className="text-[11px] text-warm-danger mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="text-xs text-warm block mb-1">
                {getTranslation(language, 'feedbackModal.locationLabel', 'Taluka / District in Maharashtra')}
              </label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="e.g. Baramati, Indapur, Satara, Solapur"
                className="w-full text-xs px-3 py-2 bg-warm-surface border border-warm rounded-xl outline-none text-warm"
              />
            </div>

            {/* Satisfaction rating */}
            <div>
              <label className="text-xs text-warm block mb-1">
                {getTranslation(language, 'feedbackModal.ratingLabel', 'Experience Rating')}: <span className="font-bold text-warm-warning">{rating} / 5</span>
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-xl p-1 transition-transform ${star <= rating ? 'scale-110 text-[var(--warning)]' : 'text-warm-muted opacity-35'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {/* Message area */}
            <div>
              <label className="text-xs text-warm block mb-1">
                {getTranslation(language, 'feedbackModal.messageLabel', 'Your Comments or Route Request')} <span className="text-warm-danger">*</span>
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={e => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors(prev => ({ ...prev, message: undefined }));
                }}
                placeholder="Let us know what worked well, route bottlenecks you experienced, or specific mandis you want added..."
                className={`w-full text-xs px-3 py-2 bg-warm-surface border rounded-xl outline-none text-warm ${
                  errors.message ? 'border-[var(--danger)]' : 'border-warm'
                }`}
              />
              {errors.message && <p className="text-[11px] text-warm-danger mt-1">{errors.message}</p>}
            </div>

            {/* Direct support hotline */}
            <div className="p-3 rounded-xl bg-warm-surface border border-warm flex items-center justify-between text-xs text-warm-muted">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-warm-primary" />
                {getTranslation(language, 'support.callHelpline', 'Toll-Free 24/7 Helpline: 1800-209-LMC (562)')}
              </span>
              <span className="text-[10px] bg-warm-primary-soft text-warm px-2 py-0.5 rounded font-mono border border-warm">24/7</span>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-warm-muted hover:text-warm"
              >
                {getTranslation(language, 'common.cancel', 'Cancel')}
              </button>
              <button
                type="submit"
                className="flex items-center space-x-2 px-5 py-2.5 btn-brand-primary rounded-xl text-xs font-bold transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{getTranslation(language, 'feedbackModal.submitBtn', 'Submit Feedback')}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
