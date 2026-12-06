import React, { useState } from 'react';
import { DeliveryRequest, PaymentRecord, AppLanguage } from '../types';
import { appStore } from '../services/store';
import { getTranslation } from '../utils/i18n';
import confetti from 'canvas-confetti';
import { 
  CreditCard, 
  X, 
  CheckCircle2, 
  IndianRupee, 
  QrCode, 
  Banknote, 
  ShieldCheck, 
  Download, 
  ArrowRight,
  Receipt,
  FileCheck
} from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  delivery: DeliveryRequest;
  currentUserId: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  language,
  delivery,
  currentUserId
}) => {
  const [method, setMethod] = useState<'UPI' | 'CASH_ON_DELIVERY' | 'KISAN_CREDIT_CARD' | 'NET_BANKING'>('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(delivery.paymentStatus === 'PAID');
  const [receiptData, setReceiptData] = useState<PaymentRecord | null>(null);

  if (!isOpen) return null;

  const fare = delivery.finalPrice || delivery.estimatedPrice || 1800;

  const handleProcessPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const record: PaymentRecord = {
        id: `pay_${Date.now()}`,
        deliveryRequestId: delivery.id,
        customerId: delivery.customerId,
        transporterId: delivery.transporterId || undefined,
        amount: fare,
        method,
        status: method === 'CASH_ON_DELIVERY' ? 'COD_COLLECTED' : 'PAID',
        transactionId: method === 'CASH_ON_DELIVERY' 
          ? `COD-REC-${Date.now().toString().slice(-6)}` 
          : `UPI-MH-${Date.now().toString().slice(-8)}`,
        paidAt: new Date().toISOString(),
        receiptNumber: `RCPT-LMC-${Math.floor(1000 + Math.random() * 9000)}`,
        breakdown: delivery.pricingBreakdown ? {
          baseFare: delivery.pricingBreakdown.baseFare,
          distanceCharge: delivery.pricingBreakdown.distanceCharge,
          weightCharge: delivery.pricingBreakdown.weightCharge,
          vehicleMultiplier: delivery.pricingBreakdown.vehicleMultiplier,
          priorityCharge: delivery.pricingBreakdown.priorityCharge,
          perishableSurcharge: delivery.pricingBreakdown.perishableSurcharge,
          taxGst: delivery.pricingBreakdown.taxGst,
          total: fare
        } : undefined
      };

      appStore.addPaymentRecord(record);
      setReceiptData(record);
      setIsProcessing(false);
      setPaymentSuccess(true);
      confetti({ particleCount: 70, spread: 50 });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-lg flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <CreditCard className="w-5 h-5 text-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                {getTranslation(language, 'payNow', 'Payment & Fare Settlement')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                Shipment ID: <span className="font-mono font-bold">{delivery.requestId}</span>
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

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {paymentSuccess ? (
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 bg-warm-success-soft text-warm-success rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-warm">Payment Completed!</h3>
                <p className="text-xs text-warm-muted mt-0.5">
                  Amount ₹{fare.toLocaleString()} settled via {method.replace(/_/g, ' ')}.
                </p>
              </div>

              {/* Receipt Box */}
              <div className="bg-warm-surface-2 p-4 rounded-xl border border-warm text-left text-xs space-y-2 font-mono">
                <div className="flex justify-between border-b border-warm pb-2">
                  <span className="text-warm-muted font-sans">Receipt No:</span>
                  <span className="font-bold text-warm">{receiptData?.receiptNumber || 'RCPT-LMC-8941'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-muted font-sans">Transaction ID:</span>
                  <span className="font-bold text-warm">{receiptData?.transactionId || 'UPI-MH-SUCCESS'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-muted font-sans">Time:</span>
                  <span className="text-warm">{new Date().toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between border-t border-warm pt-2 text-sm font-bold text-warm-primary">
                  <span className="font-sans">Total Paid:</span>
                  <span>₹{fare.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-2 justify-center">
                <button
                  onClick={() => alert(`Receipt ${receiptData?.receiptNumber || 'LMC'} downloaded in PDF summary format.`)}
                  className="btn-terracotta-outline px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Download Tax Invoice
                </button>
                <button
                  onClick={onClose}
                  className="btn-brand-primary px-5 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Fare Summary Box */}
              <div className="bg-warm-primary-soft border border-warm p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="text-xs text-warm font-semibold uppercase tracking-wider">
                    Total Fare Payable
                  </div>
                  <div className="text-2xl font-bold text-warm font-mono mt-0.5">
                    ₹{fare.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-warm-primary mt-0.5">
                    Includes transit, loading & 5% GST
                  </div>
                </div>

                <Receipt className="w-10 h-10 text-warm-primary opacity-70" />
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-warm">Choose Payment Method:</label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div
                    onClick={() => setMethod('UPI')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 text-xs ${
                      method === 'UPI' ? 'border-warm-primary bg-warm-primary-soft text-warm font-bold shadow-warm-sm' : 'border-warm bg-warm-surface hover:bg-warm-surface-2 text-warm'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-warm-primary" />
                    <span>Instant UPI / QR (BHIM/GPay)</span>
                  </div>

                  <div
                    onClick={() => setMethod('CASH_ON_DELIVERY')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 text-xs ${
                      method === 'CASH_ON_DELIVERY' ? 'border-warm-primary bg-warm-primary-soft text-warm font-bold shadow-warm-sm' : 'border-warm bg-warm-surface hover:bg-warm-surface-2 text-warm'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-warm-primary" />
                    <span>Cash on Delivery (COD)</span>
                  </div>

                  <div
                    onClick={() => setMethod('KISAN_CREDIT_CARD')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 text-xs ${
                      method === 'KISAN_CREDIT_CARD' ? 'border-warm-primary bg-warm-primary-soft text-warm font-bold shadow-warm-sm' : 'border-warm bg-warm-surface hover:bg-warm-surface-2 text-warm'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-warm-primary" />
                    <span>Kisan Credit Card (KCC)</span>
                  </div>

                  <div
                    onClick={() => setMethod('NET_BANKING')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 text-xs ${
                      method === 'NET_BANKING' ? 'border-warm-primary bg-warm-primary-soft text-warm font-bold shadow-warm-sm' : 'border-warm bg-warm-surface hover:bg-warm-surface-2 text-warm'
                    }`}
                  >
                    <FileCheck className="w-4 h-4 text-warm-primary" />
                    <span>Agri Net Banking / NEFT</span>
                  </div>
                </div>
              </div>

              {/* UPI Simulated QR Code Display */}
              {method === 'UPI' && (
                <div className="bg-warm-surface-2 p-4 rounded-xl border border-warm text-center space-y-2">
                  <div className="w-32 h-32 bg-warm-surface mx-auto border border-warm rounded-xl p-2 flex items-center justify-center shadow-warm-sm">
                    <QrCode className="w-24 h-24 text-warm" />
                  </div>
                  <div className="text-xs font-mono font-semibold text-warm">UPI ID: lastmileconnect@mahaupi</div>
                  <p className="text-[11px] text-warm-muted">Scan using PhonePe, Google Pay, BHIM, or Paytm</p>
                </div>
              )}

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={handleProcessPayment}
                  disabled={isProcessing}
                  className="btn-brand-primary w-full py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2"
                >
                  {isProcessing ? 'Processing Transaction with Gateway...' : `Confirm & Pay ₹${fare.toLocaleString()}`}
                </button>
              </div>

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-warm-surface-2 border-t border-warm flex items-center justify-between text-xs text-warm-muted">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-warm-primary" />
            <span>256-bit Encrypted Rural Payment Escrow</span>
          </div>
          <button
            onClick={onClose}
            className="btn-terracotta-outline px-4 py-1.5 rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
