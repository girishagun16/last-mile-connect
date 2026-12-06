import React, { useState } from 'react';
import { DeliveryRequest, DeliveryRating, AppLanguage } from '../types';
import { appStore } from '../services/store';
import { getTranslation } from '../utils/i18n';
import confetti from 'canvas-confetti';
import { 
  Star, 
  X, 
  CheckCircle2, 
  HeartHandshake, 
  ShieldCheck, 
  ThumbsUp
} from 'lucide-react';

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  delivery: DeliveryRequest;
  customerId: string;
  customerName: string;
}

export const RatingModal: React.FC<RatingModalProps> = ({
  isOpen,
  onClose,
  language,
  delivery,
  customerId,
  customerName
}) => {
  const [overallRating, setOverallRating] = useState(5);
  const [punctuality, setPunctuality] = useState(5);
  const [careOfGoods, setCareOfGoods] = useState(5);
  const [politeness, setPoliteness] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!delivery.transporterId) return;

    const ratingObj: DeliveryRating = {
      id: `rate_${Date.now()}`,
      deliveryRequestId: delivery.id,
      customerId,
      customerName,
      transporterId: delivery.transporterId,
      rating: overallRating,
      reviewText: reviewText.trim() || 'Timely delivery and careful handling of agricultural produce.',
      criteriaRatings: {
        punctuality,
        careOfGoods,
        politeness
      },
      createdAt: new Date().toISOString()
    };

    appStore.addRating(ratingObj);
    setIsSubmitted(true);
    confetti({ particleCount: 60, spread: 45 });
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const renderStarInput = (val: number, setVal: (n: number) => void) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          type="button"
          key={star}
          onClick={() => setVal(star)}
          className="p-1 hover:scale-110 transition-transform"
        >
          <Star className={`w-5 h-5 ${star <= val ? 'text-[var(--warning)] fill-[var(--warning)]' : 'text-warm-muted opacity-30'}`} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-md flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <Star className="w-5 h-5 text-[#EFF6F6] fill-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                {getTranslation(language, 'ratePartner', 'Rate Delivery Partner')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                Driver: <span className="font-bold text-[#FFFFFF]">{delivery.transporterName || 'Transporter'}</span>
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-[#FFFFFF] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center space-y-2 bg-warm-surface">
            <CheckCircle2 className="w-12 h-12 text-warm-success mx-auto" />
            <h3 className="text-base font-bold text-warm">Thank you for your review!</h3>
            <p className="text-xs text-warm-muted">Your feedback helps improve transport standards across rural Maharashtra.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-warm-bg">
            
            {/* Overall Star Rating */}
            <div className="text-center bg-warm-primary-soft p-4 rounded-2xl border border-warm-primary">
              <label className="block text-xs font-bold text-warm mb-1.5 uppercase tracking-wider">
                Overall Experience Rating
              </label>
              <div className="flex justify-center mb-1">
                {renderStarInput(overallRating, setOverallRating)}
              </div>
              <span className="text-xs font-bold text-warm-primary">
                {overallRating === 5 ? '⭐⭐⭐⭐⭐ Outstanding' : overallRating === 4 ? '⭐⭐⭐⭐ Good' : '⭐⭐⭐ Satisfactory'}
              </span>
            </div>

            {/* Criteria Breakdown */}
            <div className="space-y-3 bg-warm-surface p-4 rounded-xl border border-warm text-xs">
              <div className="flex items-center justify-between">
                <span className="text-warm font-medium">Punctuality & Arrival Time:</span>
                {renderStarInput(punctuality, setPunctuality)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-warm font-medium">Cargo & Crate Handling:</span>
                {renderStarInput(careOfGoods, setCareOfGoods)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-warm font-medium">Politeness & Communication:</span>
                {renderStarInput(politeness, setPoliteness)}
              </div>
            </div>

            {/* Review Text */}
            <div>
              <label className="block text-xs font-semibold text-warm mb-1">
                Feedback / Comments (Optional):
              </label>
              <textarea
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
                placeholder="Share details about the driver's service, road handling, or helpfulness..."
                rows={2}
                className="w-full text-xs p-2.5 border border-warm rounded-lg focus:outline-hidden"
              />
            </div>

            {/* Submit */}
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 btn-terracotta-outline rounded-xl text-xs font-medium transition-colors"
              >
                Skip
              </button>
              <button
                type="submit"
                className="px-6 py-2 btn-brand-primary rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                Submit Feedback
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
