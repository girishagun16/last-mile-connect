import React, { useState } from 'react';
import { DeliveryRequest, ProofOfDelivery, AppLanguage } from '../types';
import { appStore } from '../services/store';
import { getTranslation } from '../utils/i18n';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  X, 
  KeyRound, 
  User, 
  Phone, 
  CheckCircle2, 
  FileText, 
  AlertCircle
} from 'lucide-react';

interface ProofOfDeliveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  delivery: DeliveryRequest;
  currentUserId: string;
}

export const ProofOfDeliveryModal: React.FC<ProofOfDeliveryModalProps> = ({
  isOpen,
  onClose,
  language,
  delivery,
  currentUserId
}) => {
  const [enteredOtp, setEnteredOtp] = useState('');
  const [recipientName, setRecipientName] = useState(delivery.deliveryLocation.contactName || '');
  const [recipientPhone, setRecipientPhone] = useState(delivery.deliveryLocation.contactPhone || '');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // OTP validation
    const expectedOtp = delivery.deliveryOtp || '1234';
    if (enteredOtp.trim() !== expectedOtp.trim()) {
      setErrorMsg(`Invalid verification OTP. Please ask the recipient for their 4-digit code (Demo Hint: ${expectedOtp}).`);
      return;
    }

    if (!recipientName.trim() || !recipientPhone.trim()) {
      setErrorMsg('Please provide the recipient name and phone number.');
      return;
    }

    const pod: ProofOfDelivery = {
      deliveryRequestId: delivery.id,
      otpCode: enteredOtp,
      isOtpVerified: true,
      recipientName: recipientName.trim(),
      recipientPhone: recipientPhone.trim(),
      transporterNotes: notes.trim() || 'Goods inspected and safely handed over to recipient.',
      confirmedAt: new Date().toISOString(),
      deliveredByTransporterId: currentUserId
    };

    appStore.submitProofOfDelivery(pod);
    setIsSuccess(true);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });

    setTimeout(() => {
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-lg flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <ShieldCheck className="w-5 h-5 text-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                {getTranslation(language, 'podTitle', 'Proof of Delivery (POD)')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                Delivery ID: <span className="font-mono font-bold">{delivery.requestId}</span>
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

        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 bg-warm-success-soft text-warm-success rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-bold text-warm">Delivery Confirmed & Verified!</h3>
            <p className="text-xs text-warm-muted">
              OTP verified. Status updated to <strong className="text-warm-success font-semibold">DELIVERED</strong>. Receipt and notifications dispatched.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* OTP Notice Banner */}
            <div className="bg-warm-primary-soft border border-warm p-3.5 rounded-xl flex items-start gap-2.5">
              <KeyRound className="w-4 h-4 text-warm-primary shrink-0 mt-0.5" />
              <div className="text-xs text-warm">
                <p className="font-semibold">
                  {getTranslation(language, 'enterOtpNotice', 'Ask customer for their 4-digit Delivery Verification OTP')}
                </p>
                <p className="text-[11px] text-warm-muted mt-0.5">
                  (Test Demonstration OTP: <span className="font-mono font-bold text-warm">{delivery.deliveryOtp || '4821'}</span>)
                </p>
              </div>
            </div>

            {errorMsg && (
              <div className="badge-danger p-3 rounded-xl flex items-center gap-2 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* OTP Input */}
            <div>
              <label className="block text-xs font-bold text-warm mb-1">
                {getTranslation(language, 'customerOtpLabel', '4-Digit Delivery OTP')} *
              </label>
              <input
                type="text"
                maxLength={6}
                value={enteredOtp}
                onChange={e => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 4-digit OTP"
                className="w-full text-center text-xl font-mono font-bold tracking-widest px-4 py-2.5 border border-warm rounded-xl focus:outline-hidden"
                required
              />
            </div>

            {/* Recipient Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-warm-muted mb-1">
                  {getTranslation(language, 'recipientName', 'Recipient Contact Name')} *
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-warm-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={recipientName}
                    onChange={e => setRecipientName(e.target.value)}
                    placeholder="Recipient Name"
                    className="w-full pl-8 pr-3 py-2 text-xs border border-warm rounded-lg focus:outline-hidden"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-warm-muted mb-1">
                  {getTranslation(language, 'recipientPhone', 'Recipient Mobile Number')} *
                </label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-warm-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={recipientPhone}
                    onChange={e => setRecipientPhone(e.target.value)}
                    placeholder="e.g. +91 98220 12345"
                    className="w-full pl-8 pr-3 py-2 text-xs border border-warm rounded-lg focus:outline-hidden"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Transporter Handover Notes */}
            <div>
              <label className="block text-xs font-medium text-warm-muted mb-1">
                Handover Notes / Cargo Condition Inspection:
              </label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="e.g. Crate seals intact, received by warehouse supervisor..."
                rows={2}
                className="w-full text-xs p-2.5 border border-warm rounded-lg focus:outline-hidden"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-3 border-t border-warm flex gap-3 justify-end">
              <button
                type="button"
                onClick={onClose}
                className="btn-terracotta-outline px-4 py-2 rounded-xl text-xs font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-brand-primary px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                {getTranslation(language, 'confirmDeliveryButton', 'Confirm Receipt & Complete Delivery')}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
