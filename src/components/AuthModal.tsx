import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Truck, 
  UserCheck, 
  ArrowRight, 
  Phone, 
  KeyRound, 
  CheckCircle2, 
  Sparkles,
  Wheat,
  ShoppingBag
} from 'lucide-react';
import { UserRole, AppUser } from '../types';
import { appStore } from '../services/store';
import { MAHARASHTRA_DISTRICTS } from '../data/maharashtra-locations';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
  onSuccess: (user: AppUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [authStep, setAuthStep] = useState<'phone' | 'otp'>('phone');
  
  // 3 Distinct Roles as specified in Section 6: Farmer, Trader/Buyer, Transporter/Driver
  const [selectedRoleType, setSelectedRoleType] = useState<'FARMER' | 'TRADER' | 'TRANSPORTER'>('FARMER');
  
  const [phoneNumber, setPhoneNumber] = useState('98221 55667');
  const [otpCode, setOtpCode] = useState('4821');
  const [fullName, setFullName] = useState('Dnyaneshwar Patil');
  const [district, setDistrict] = useState('Pune');
  const [taluka, setTaluka] = useState('Baramati');
  const [village, setVillage] = useState('Malegaon BK');

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 8) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setAuthStep('otp');
  };

  const handleVerifyOtpAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const state = appStore.getState();

    // Map role type to system role
    const systemRole: UserRole = selectedRoleType === 'TRANSPORTER' ? 'transporter' : 'customer';

    // Find or create user
    const existing = state.users.find(u => u.phone.includes(phoneNumber.replace(/\s+/g, '')) || u.role === systemRole);
    if (existing && mode === 'login') {
      appStore.setCurrentUser(existing);
      onSuccess(existing);
      onClose();
      return;
    }

    const newUser: AppUser = {
      uid: `user_${Date.now()}`,
      name: fullName || (selectedRoleType === 'FARMER' ? 'Dnyaneshwar Patil (Farmer)' : selectedRoleType === 'TRADER' ? 'Shinde Trading Co.' : 'Ganesh Pawar (Driver)'),
      email: `${phoneNumber.replace(/\s+/g, '')}@lastmileconnect.in`,
      phone: `+91 ${phoneNumber}`,
      role: systemRole,
      villageOrCity: village || 'Baramati',
      taluka,
      district,
      state: 'Maharashtra',
      profileInfo: selectedRoleType === 'FARMER' ? 'Farmer / Crop Producer' : selectedRoleType === 'TRADER' ? 'APMC Mandi Wholesale Buyer' : 'Commercial Mini-Truck Driver',
      createdAt: new Date().toISOString()
    };

    appStore.addUser(newUser);
    if (systemRole === 'transporter') {
      appStore.updateTransporterProfile(newUser.uid, {
        isAvailable: true,
        isVerified: true,
        drivingLicenseNumber: 'MH-12-2021-004821',
        serviceDistricts: [district, 'Pune', 'Satara', 'Solapur']
      });
    }
    appStore.setCurrentUser(newUser);
    onSuccess(newUser);
    onClose();
  };

  const handleQuickDemoLogin = (role: 'FARMER' | 'TRADER' | 'TRANSPORTER') => {
    const state = appStore.getState();
    let targetUser: AppUser | undefined;

    if (role === 'FARMER') {
      targetUser = state.users.find(u => u.role === 'customer') || {
        uid: 'user_farmer_01',
        name: 'Dnyaneshwar Patil (Farmer)',
        email: 'dnyaneshwar.patil@farm.lmc',
        phone: '+91 98221 44556',
        role: 'customer',
        villageOrCity: 'Bhigwan',
        taluka: 'Indapur',
        district: 'Pune',
        state: 'Maharashtra',
        profileInfo: 'Farmer / Onion & Tomato Producer'
      };
    } else if (role === 'TRADER') {
      targetUser = {
        uid: 'user_trader_02',
        name: 'Suresh Shinde Wholesale (Trader)',
        email: 'shinde.wholesale@apmc.lmc',
        phone: '+91 98223 99881',
        role: 'customer',
        villageOrCity: 'Gultekdi Market Yard',
        taluka: 'Haveli',
        district: 'Pune',
        state: 'Maharashtra',
        profileInfo: 'Wholesale APMC Commission Agent & Trader'
      };
    } else {
      targetUser = state.users.find(u => u.role === 'transporter') || {
        uid: 'user_trans_01',
        name: 'Ganesh Pawar (Driver)',
        email: 'ganesh.pawar@fleets.lmc',
        phone: '+91 94220 88771',
        role: 'transporter',
        villageOrCity: 'Baramati MIDC',
        taluka: 'Baramati',
        district: 'Pune',
        state: 'Maharashtra',
        profileInfo: 'Tata Ace & Bolero Maxi Driver'
      };
    }

    appStore.addUser(targetUser);
    appStore.setCurrentUser(targetUser);
    onSuccess(targetUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface text-warm rounded-3xl max-w-md w-full p-6 shadow-warm-lg space-y-5 border border-warm">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-warm pb-3">
          <div>
            <h3 className="font-extrabold text-base text-warm flex items-center gap-2">
              <Phone className="w-4 h-4 text-warm-primary" />
              <span>Mobile Phone & OTP Sign In</span>
            </h3>
            <p className="text-xs text-warm-muted">Maharashtra Agricultural Logistics Network</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-warm-muted hover:text-warm hover:bg-warm-surface-2">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1-Tap Quick Demo Role Selection (Farmer, Trader, Transporter) */}
        <div className="bg-warm-surface-2 p-3.5 rounded-2xl border border-warm space-y-2">
          <div className="text-[11px] font-bold text-warm-muted uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-warm-primary" />
            <span>1-Tap Demo Login (No Password Required):</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('FARMER')}
              className="p-2 rounded-xl bg-warm-surface border border-warm hover:bg-warm-surface-3 text-[11px] font-bold text-warm transition-all flex flex-col items-center gap-1 shadow-warm-sm"
            >
              <Wheat className="w-4 h-4 text-warm-primary" />
              <span>Farmer</span>
              <span className="text-[9px] font-normal text-warm-muted">शेतकरी</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoLogin('TRADER')}
              className="p-2 rounded-xl bg-warm-surface border border-warm hover:bg-warm-surface-3 text-[11px] font-bold text-warm transition-all flex flex-col items-center gap-1 shadow-warm-sm"
            >
              <ShoppingBag className="w-4 h-4 text-warm-primary" />
              <span>Trader/Buyer</span>
              <span className="text-[9px] font-normal text-warm-muted">व्यापारी</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoLogin('TRANSPORTER')}
              className="p-2 rounded-xl bg-warm-surface border border-warm hover:bg-warm-surface-3 text-[11px] font-bold text-warm transition-all flex flex-col items-center gap-1 shadow-warm-sm"
            >
              <Truck className="w-4 h-4 text-warm-primary" />
              <span>Driver</span>
              <span className="text-[9px] font-normal text-warm-muted">वाहतूकदार</span>
            </button>
          </div>
        </div>

        {/* Step 1: Phone Number Input */}
        {authStep === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
            
            {/* Role Radio Pills */}
            <div>
              <label className="block font-bold text-warm mb-1.5">
                Select Your Role in Supply Chain:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'FARMER', label: 'Farmer / Producer', mr: 'शेतकरी' },
                  { id: 'TRADER', label: 'Trader / Buyer', mr: 'व्यापारी' },
                  { id: 'TRANSPORTER', label: 'Driver / Fleet', mr: 'वाहतूकदार' }
                ].map(r => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRoleType(r.id as any)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      selectedRoleType === r.id
                        ? 'border-warm-primary bg-warm-primary-soft text-warm font-bold ring-2 ring-[#BBD5D9]'
                        : 'border-warm bg-warm-surface text-warm-muted hover:bg-warm-surface-2'
                    }`}
                  >
                    <div className="font-bold text-[11px]">{r.label}</div>
                    <div className="text-[9px] text-warm-muted mt-0.5">{r.mr}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-bold text-warm mb-1">
                Enter Mobile Number
              </label>
              <div className="flex rounded-xl border border-warm overflow-hidden focus-within:ring-2 focus-within:ring-[#BBD5D9]">
                <span className="px-3 py-2.5 bg-warm-surface-2 text-warm-muted font-mono font-bold flex items-center border-r border-warm">
                  +91
                </span>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={e => setPhoneNumber(e.target.value)}
                  placeholder="98221 55667"
                  className="flex-1 p-2.5 bg-warm-surface focus:outline-hidden text-warm font-mono font-bold"
                  required
                />
              </div>
              <span className="text-[10px] text-warm-muted mt-1 block">
                We will send a 4-digit verification code via SMS & WhatsApp.
              </span>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block font-bold text-warm mb-1">
                  Full Name / Business Title
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="e.g. Ramesh Patil / Balaji Agro"
                  className="w-full p-2.5 rounded-xl border border-warm bg-warm-surface text-warm focus:outline-hidden"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 btn-brand-primary rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <span>Get 4-Digit OTP Code</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          /* Step 2: OTP Verification */
          <form onSubmit={handleVerifyOtpAndLogin} className="space-y-4 text-xs">
            <div className="bg-warm-primary-soft p-3.5 rounded-2xl border border-warm text-warm space-y-1">
              <div className="font-bold flex items-center justify-between">
                <span>OTP sent to +91 {phoneNumber}</span>
                <button
                  type="button"
                  onClick={() => setAuthStep('phone')}
                  className="text-warm-primary hover:underline text-[10px] font-bold"
                >
                  Change Number
                </button>
              </div>
              <p className="text-[11px] text-warm-muted">
                Demo Code: Enter <strong className="text-warm">4821</strong> to authenticate instantly.
              </p>
            </div>

            <div>
              <label className="block font-bold text-warm mb-1">
                Enter 4-Digit Verification Code
              </label>
              <input
                type="text"
                maxLength={6}
                value={otpCode}
                onChange={e => setOtpCode(e.target.value)}
                className="w-full p-3 text-center tracking-widest text-lg font-mono font-black rounded-xl border border-warm bg-warm-surface text-warm focus:outline-hidden"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 btn-brand-primary rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify & Sign In</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
