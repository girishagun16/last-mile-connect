import React from 'react';
import { AppLanguage, CropType, PackagingType, QuantityUnit, ScheduleType, TimeSlot, VehicleType } from '../types';
import { getCropName, getPackagingName, getVehicleName, getTimeSlotName, PRODUCE_CROPS } from '../data/maharashtra-locations';
import { getTranslation } from '../utils/i18n';
import { 
  CheckCircle2, 
  MapPin, 
  Truck, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  X, 
  IndianRupee, 
  ArrowRight, 
  Snowflake, 
  Sparkles,
  Phone,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  language: AppLanguage;
  bookingData: {
    pickupDistrictName: string;
    pickupTalukaName: string;
    pickupVillage: string;
    pickupAddress: string;
    pickupContactName: string;
    pickupContactPhone: string;
    pickupHubLabel?: string;

    deliveryDistrictName: string;
    deliveryTalukaName: string;
    deliveryVillage: string;
    deliveryAddress: string;
    deliveryContactName: string;
    deliveryContactPhone: string;
    deliveryHubLabel?: string;

    cropType: CropType;
    quantityValue: number;
    quantityUnit: QuantityUnit;
    totalWeightKg: number;
    packagingType: PackagingType;
    isPerishable: boolean;
    loadingLabor: boolean;

    vehicleType: VehicleType;
    scheduleType: ScheduleType;
    preferredDate: string;
    timeSlot: TimeSlot;
    notes: string;

    distanceKm: number;
    pricingBreakdown: {
      baseFare: number;
      distanceCharge: number;
      weightCharge: number;
      loadingCharge: number;
      refrigerationSurcharge: number;
      taxGst: number;
      total: number;
    };
  };
}

export const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  language,
  bookingData
}) => {
  if (!isOpen) return null;

  const cropMeta = PRODUCE_CROPS.find(c => c.id === bookingData.cropType);
  const quintals = (bookingData.totalWeightKg / 100).toFixed(1);

  const handleConfirmClick = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
    onConfirm();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-3xl shadow-warm-lg w-full max-w-2xl border border-warm overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25 text-[#FFFFFF]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                {language === 'mr' ? 'नोंदणी सारांश व पुष्टीकरण' : language === 'hi' ? 'बुकिंग सारांश एवं पुष्टि' : 'Booking Summary & Confirmation'}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                {language === 'mr' 
                  ? 'वाहन पाठवण्यापूर्वी सर्व माहिती तपासून घ्या' 
                  : language === 'hi' 
                  ? 'गाड़ी भेजने से पहले विवरण जांच लें' 
                  : 'Review all consignment and route details before dispatch'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center text-[#FFFFFF] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-warm">
          
          {/* Route Preview Card */}
          <div className="p-4 rounded-2xl bg-warm-surface-2 border border-warm space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-warm-muted uppercase tracking-wider">
              <span>Logistics Corridor Route</span>
              <span className="text-warm-primary font-mono">
                ~{bookingData.distanceKm} km
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
              <div className="space-y-0.5 flex-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-warm">
                  <MapPin className="w-3.5 h-3.5 text-warm-primary shrink-0" />
                  <span>{bookingData.pickupVillage}, {bookingData.pickupTalukaName}</span>
                </div>
                <div className="text-[11px] text-warm-muted pl-5">
                  Dist: {bookingData.pickupDistrictName} • {bookingData.pickupAddress}
                </div>
                <div className="text-[11px] text-warm-muted pl-5 font-medium flex items-center gap-1">
                  <Phone className="w-3 h-3 text-warm-primary" />
                  {bookingData.pickupContactName} ({bookingData.pickupContactPhone})
                </div>
              </div>

              <div className="hidden sm:flex items-center justify-center px-2 text-warm-primary">
                <ArrowRight className="w-5 h-5" />
              </div>

              <div className="space-y-0.5 flex-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-warm">
                  <MapPin className="w-3.5 h-3.5 text-warm-accent shrink-0" />
                  <span>{bookingData.deliveryVillage}, {bookingData.deliveryTalukaName}</span>
                </div>
                <div className="text-[11px] text-warm-muted pl-5">
                  Dist: {bookingData.deliveryDistrictName} • {bookingData.deliveryAddress}
                </div>
                <div className="text-[11px] text-warm-muted pl-5 font-medium flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-warm-primary" />
                  {bookingData.deliveryContactName} ({bookingData.deliveryContactPhone})
                </div>
              </div>
            </div>
          </div>

          {/* Produce & Vehicle Spec Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            
            {/* Produce Card */}
            <div className="p-4 rounded-2xl border border-warm bg-warm-surface space-y-2">
              <div className="text-[11px] font-bold text-warm-muted uppercase tracking-wider flex items-center gap-1">
                <span>Produce & Packaging</span>
                {bookingData.isPerishable && (
                  <span className="badge-in-transit text-[10px] px-1.5 py-0.5 rounded font-semibold ml-auto flex items-center gap-0.5">
                    <Snowflake className="w-3 h-3" /> Perishable
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm font-extrabold text-warm">
                <span className="text-xl">{cropMeta?.emoji || '📦'}</span>
                <span>{getCropName(bookingData.cropType, language)}</span>
              </div>
              <div className="text-warm-muted font-medium space-y-0.5 text-[11px]">
                <div>Quantity: <strong className="text-warm">{bookingData.quantityValue} {bookingData.quantityUnit}</strong> ({bookingData.totalWeightKg} kg / {quintals} Qtl)</div>
                <div>Packaging: <strong className="text-warm">{getPackagingName(bookingData.packagingType, language)}</strong></div>
                {bookingData.loadingLabor && (
                  <div className="text-warm-success font-semibold">
                    ✓ Loading & unloading helper assistance included
                  </div>
                )}
              </div>
            </div>

            {/* Vehicle & Schedule Card */}
            <div className="p-4 rounded-2xl border border-warm bg-warm-surface space-y-2">
              <div className="text-[11px] font-bold text-warm-muted uppercase tracking-wider">
                Assigned Vehicle & Timing
              </div>
              <div className="flex items-center gap-2 text-sm font-extrabold text-warm">
                <Truck className="w-4 h-4 text-warm-primary" />
                <span>{getVehicleName(bookingData.vehicleType, language)}</span>
              </div>
              <div className="text-warm-muted font-medium space-y-0.5 text-[11px]">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-warm-primary" />
                  <span>Date: <strong className="text-warm">{bookingData.preferredDate}</strong></span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-warm-primary" />
                  <span>Slot: <strong className="text-warm">{bookingData.scheduleType === 'IMMEDIATE' ? 'Book Now (Immediate 45-min pickup)' : getTimeSlotName(bookingData.timeSlot, language)}</strong></span>
                </div>
              </div>
            </div>

          </div>

          {/* Transparent Price Breakdown */}
          <div className="p-4 rounded-2xl border border-warm bg-warm-primary-soft space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-warm uppercase tracking-wider">
              <span>Guaranteed Fare Breakdown</span>
              <span className="text-[11px] font-normal text-warm-primary">Zero hidden surcharges</span>
            </div>

            <div className="text-xs space-y-1.5 text-warm-muted border-b border-warm pb-2.5">
              <div className="flex justify-between">
                <span>Base Platform & Loading Yard Fare</span>
                <span className="font-mono text-warm">₹{bookingData.pricingBreakdown.baseFare}</span>
              </div>
              <div className="flex justify-between">
                <span>Highway Distance Charge ({bookingData.distanceKm} km)</span>
                <span className="font-mono text-warm">₹{bookingData.pricingBreakdown.distanceCharge}</span>
              </div>
              {bookingData.pricingBreakdown.weightCharge > 0 && (
                <div className="flex justify-between">
                  <span>Weight Surcharge (Above baseline)</span>
                  <span className="font-mono text-warm">₹{bookingData.pricingBreakdown.weightCharge}</span>
                </div>
              )}
              {bookingData.pricingBreakdown.loadingCharge > 0 && (
                <div className="flex justify-between">
                  <span>Loading/Unloading Labor Assistance</span>
                  <span className="font-mono text-warm">₹{bookingData.pricingBreakdown.loadingCharge}</span>
                </div>
              )}
              {bookingData.pricingBreakdown.refrigerationSurcharge > 0 && (
                <div className="flex justify-between text-warm-accent font-semibold">
                  <span>Cold-Chain Reefer Cooling Maintenance</span>
                  <span className="font-mono">₹{bookingData.pricingBreakdown.refrigerationSurcharge}</span>
                </div>
              )}
              <div className="flex justify-between text-[11px] text-warm-muted">
                <span>GST Tax (5% Mandi Cargo Rate)</span>
                <span className="font-mono text-warm">₹{bookingData.pricingBreakdown.taxGst}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <div className="text-xs font-bold text-warm">Total Payable Freight Fare</div>
                <div className="text-[10px] text-warm-muted">Payable via UPI or Cash-on-Delivery at destination</div>
              </div>
              <div className="text-2xl font-extrabold text-warm-primary">
                ₹{bookingData.pricingBreakdown.total.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Trust note */}
          <div className="flex items-center gap-2 text-[11px] text-warm-muted">
            <ShieldCheck className="w-4 h-4 text-warm-primary shrink-0" />
            <span>Driver details and 4-digit recipient delivery OTP will be generated immediately upon confirmation.</span>
          </div>

        </div>

        {/* Modal Actions */}
        <div className="bg-warm-surface-2 p-4 border-t border-warm flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn-terracotta-outline px-4 py-2.5 rounded-xl text-xs font-bold transition-colors"
          >
            ← Modify Details
          </button>

          <button
            type="button"
            onClick={handleConfirmClick}
            className="btn-brand-primary px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{language === 'mr' ? 'नोंदणी निश्चित करा व गाडी बोलवा' : language === 'hi' ? 'बुकिंग कन्फर्म करें एवं गाड़ी बुलाएं' : 'Confirm & Dispatch Booking'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
