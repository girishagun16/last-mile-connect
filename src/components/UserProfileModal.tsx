import React, { useState } from 'react';
import { AppUser, AppLanguage } from '../types';
import { appStore } from '../services/store';
import { MAHARASHTRA_DISTRICTS } from '../data/maharashtra-locations';
import { getTranslation } from '../utils/i18n';
import { 
  User, 
  X, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  Building2, 
  Globe, 
  ShieldCheck,
  Save
} from 'lucide-react';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  currentUser: AppUser | null;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  language,
  currentUser
}) => {
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [villageOrCity, setVillageOrCity] = useState(currentUser?.villageOrCity || 'Pune');
  const [taluka, setTaluka] = useState(currentUser?.taluka || 'Haveli');
  const [district, setDistrict] = useState(currentUser?.district || 'Pune');
  const [profileInfo, setProfileInfo] = useState(currentUser?.profileInfo || '');
  const [emergencyContact, setEmergencyContact] = useState(currentUser?.emergencyContact || '');
  const [prefLanguage, setPrefLanguage] = useState<AppLanguage>(currentUser?.preferredLanguage || 'en');
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen || !currentUser) return null;

  const currentDistObj = MAHARASHTRA_DISTRICTS.find(d => d.name === district) || MAHARASHTRA_DISTRICTS[0];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser: AppUser = {
      ...currentUser,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      villageOrCity: villageOrCity.trim(),
      taluka: taluka.trim(),
      district,
      profileInfo: profileInfo.trim(),
      emergencyContact: emergencyContact.trim(),
      preferredLanguage: prefLanguage
    };

    appStore.updateUser(updatedUser);
    appStore.setLanguage(prefLanguage);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-xl flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <User className="w-5 h-5 text-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                {getTranslation(language, 'profile', 'My Profile & Business Details')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                Role: <span className="capitalize font-bold text-[#FFFFFF]">{currentUser.role}</span>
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
        <form onSubmit={handleSave} className="p-6 overflow-y-auto flex-1 space-y-4 bg-warm-bg">
          
          {isSaved && (
            <div className="badge-delivered p-3 rounded-xl flex items-center gap-2 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-warm-success" />
              Profile updated successfully!
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-warm mb-1">Full Name / Enterprise</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-warm mb-1">Mobile Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-warm mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-warm mb-1">District</label>
              <select
                value={district}
                onChange={e => {
                  setDistrict(e.target.value);
                  const dObj = MAHARASHTRA_DISTRICTS.find(d => d.name === e.target.value);
                  if (dObj) setTaluka(dObj.talukas[0]);
                }}
                className="w-full text-xs px-2.5 py-2 border border-warm rounded-lg focus:outline-hidden"
              >
                {MAHARASHTRA_DISTRICTS.map(d => (
                  <option key={d.name} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-warm mb-1">Taluka</label>
              <select
                value={taluka}
                onChange={e => setTaluka(e.target.value)}
                className="w-full text-xs px-2.5 py-2 border border-warm rounded-lg focus:outline-hidden"
              >
                {currentDistObj.talukas.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-warm mb-1">Village / City</label>
              <input
                type="text"
                value={villageOrCity}
                onChange={e => setVillageOrCity(e.target.value)}
                className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                placeholder="e.g. Bhigwan"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-warm mb-1">Emergency Helpline Contact</label>
              <input
                type="tel"
                value={emergencyContact}
                onChange={e => setEmergencyContact(e.target.value)}
                placeholder="+91 98220 99999"
                className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-warm mb-1">Preferred Language</label>
              <select
                value={prefLanguage}
                onChange={e => setPrefLanguage(e.target.value as any)}
                className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden font-semibold"
              >
                <option value="en">English (English)</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="mr">मराठी (Marathi)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-warm mb-1">Business / Cargo Bio</label>
            <textarea
              value={profileInfo}
              onChange={e => setProfileInfo(e.target.value)}
              placeholder="e.g. Grape & Pomegranate farmer, operating cold-storage staging..."
              rows={2}
              className="w-full text-xs p-2.5 border border-warm rounded-lg focus:outline-hidden"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-warm flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 btn-terracotta-outline rounded-xl text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 btn-brand-primary rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Save Profile Changes
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
