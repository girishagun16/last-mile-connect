import React, { useState } from 'react';
import { 
  X, 
  Flame, 
  CheckCircle, 
  Copy, 
  Terminal, 
  Database, 
  ShieldCheck, 
  FileCode, 
  Server,
  Layers
} from 'lucide-react';

interface FirebaseConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLive: boolean;
}

export const FirebaseConfigModal: React.FC<FirebaseConfigModalProps> = ({
  isOpen,
  onClose,
  isLive
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'architecture' | 'schema' | 'rules' | 'commands'>('architecture');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface text-warm rounded-3xl max-w-3xl w-full border border-warm shadow-warm-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 flex justify-between items-center bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center font-bold">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-base text-[#FFFFFF]">Last Mile Connect Backend & Firebase Architecture</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/15 text-[#FFFFFF] border border-white/25">
                  Ready & Scalable
                </span>
              </div>
              <p className="text-xs text-[#EFF6F6]/90">
                Cloud Firestore, Firebase Authentication, Cloud Functions, and Security Rules
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="flex border-b border-warm px-6 gap-6 text-xs font-semibold bg-warm-surface-2 overflow-x-auto">
          <button
            onClick={() => setActiveSubTab('architecture')}
            className={`py-3 relative whitespace-nowrap ${activeSubTab === 'architecture' ? 'text-warm border-b-2 border-[var(--btn-bg)] font-bold' : 'text-warm-muted hover:text-warm'}`}
          >
            1. Architecture & Endpoints
          </button>
          <button
            onClick={() => setActiveSubTab('schema')}
            className={`py-3 relative whitespace-nowrap ${activeSubTab === 'schema' ? 'text-warm border-b-2 border-[var(--btn-bg)] font-bold' : 'text-warm-muted hover:text-warm'}`}
          >
            2. Firestore Collections
          </button>
          <button
            onClick={() => setActiveSubTab('rules')}
            className={`py-3 relative whitespace-nowrap ${activeSubTab === 'rules' ? 'text-warm border-b-2 border-[var(--btn-bg)] font-bold' : 'text-warm-muted hover:text-warm'}`}
          >
            3. Security Rules
          </button>
          <button
            onClick={() => setActiveSubTab('commands')}
            className={`py-3 relative whitespace-nowrap ${activeSubTab === 'commands' ? 'text-warm border-b-2 border-[var(--btn-bg)] font-bold' : 'text-warm-muted hover:text-warm'}`}
          >
            4. Setup Commands
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs bg-warm-bg">
          {activeSubTab === 'architecture' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-warm-surface border border-warm shadow-warm-sm space-y-1.5">
                  <div className="flex items-center space-x-2 text-warm-success font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Firebase Authentication</span>
                  </div>
                  <p className="text-warm-muted text-[11px]">
                    Role-Based Access Control (Customer, Transporter, Admin). Custom user claims and profile binding in Firestore.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-warm-surface border border-warm shadow-warm-sm space-y-1.5">
                  <div className="flex items-center space-x-2 text-warm-warning font-bold">
                    <Database className="w-4 h-4" />
                    <span>Cloud Firestore</span>
                  </div>
                  <p className="text-warm-muted text-[11px]">
                    9 Collections designed with composite indexing and timestamped audit logs for delivery tracking.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-warm-surface border border-warm shadow-warm-sm space-y-1.5">
                  <div className="flex items-center space-x-2 text-warm-primary font-bold">
                    <Server className="w-4 h-4" />
                    <span>Cloud Functions (REST API)</span>
                  </div>
                  <p className="text-warm-muted text-[11px]">
                    TypeScript Express server deployed to Firebase Functions with Pricing Engine & Matching Algorithm.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-warm-surface border border-warm shadow-warm-sm space-y-1.5">
                  <div className="flex items-center space-x-2 text-warm-primary font-bold">
                    <Layers className="w-4 h-4" />
                    <span>Live GPS & Notifications</span>
                  </div>
                  <p className="text-warm-muted text-[11px]">
                    Continuous geolocation broadcasts and real-time status notifications at every milestone.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#1E373D] text-[#EFF6F6] border border-[#315B63] space-y-2">
                <p className="font-bold text-[#DDECEF] text-[11px] uppercase tracking-wider">REST API Endpoints Structure</p>
                <div className="space-y-1 font-mono text-[11px] text-[#EFF6F6]/85">
                  <p><span className="text-[#6FC4A6] font-bold">POST</span> /api/deliveries/quote - Dynamic pricing calculator</p>
                  <p><span className="text-[#6FC4A6] font-bold">POST</span> /api/deliveries/match-transporters - Spatial matching</p>
                  <p><span className="text-[#6FC4A6] font-bold">POST</span> /api/deliveries - Create request</p>
                  <p><span className="text-[#BBD5D9] font-bold">POST</span> /api/transporters/requests/:id/status - Status pipeline progression</p>
                  <p><span className="text-[#BBD5D9] font-bold">POST</span> /api/transporters/requests/:id/location - GPS telemetry broadcast</p>
                  <p><span className="text-[#E2B374] font-bold">GET</span>  /api/admin/stats - Platform performance metrics</p>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'schema' && (
            <div className="space-y-3">
              <p className="text-warm-muted text-[11px]">
                Firestore Database Schema designed for Maharashtra Rural Logistics:
              </p>
              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">users/{'{userId}'}</span>: uid, name, email, phone, role (customer/transporter/admin), villageOrCity, district, state
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">customerProfiles/{'{userId}'}</span>: businessName, businessType, totalOrdersPlaced
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">transporterProfiles/{'{userId}'}</span>: isAvailable, isVerified, drivingLicenseNumber, serviceDistricts, ratingAverage, completedDeliveriesCount
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">vehicles/{'{vehicleId}'}</span>: transporterId, vehicleType, model, registrationNumber, capacityKg, fuelType
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">deliveryRequests/{'{requestId}'}</span>: customerId, transporterId, pickupLocation, deliveryLocation, packageDetails, estimatedPrice, finalPrice, status, timestamps
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">deliveryStatusHistory/{'{historyId}'}</span>: deliveryRequestId, status, notes, updatedBy, timestamp
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">locations/{'{deliveryRequestId}'}</span>: latitude, longitude, speedKmh, batteryLevel, updatedAt
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">ratings/{'{ratingId}'}</span>: deliveryRequestId, customerId, transporterId, rating, reviewText, criteriaRatings
                </div>
                <div className="p-2.5 bg-[#1E373D] text-[#EFF6F6] rounded-lg border border-[#315B63]">
                  <span className="text-[#BBD5D9] font-bold">notifications/{'{notificationId}'}</span>: recipientId, type, title, message, read, createdAt
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'rules' && (
            <div className="space-y-3 bg-warm-surface p-4 rounded-2xl border border-warm">
              <p className="text-warm-muted text-[11px]">
                Enforced in <code className="text-warm-primary font-bold">firestore.rules</code>:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-warm-muted text-[11px]">
                <li><strong className="text-warm">Role isolation:</strong> Customers cannot elevate themselves to admin or modify other users' roles.</li>
                <li><strong className="text-warm">Delivery request privacy:</strong> Only ordering customer, assigned transporter, and admins can view private delivery records.</li>
                <li><strong className="text-warm">Status transition validation:</strong> Transporters can only transition through valid pipeline: <code>REQUESTED → ACCEPTED → PICKUP_PENDING → PICKED_UP → IN_TRANSIT → DELIVERED</code>.</li>
                <li><strong className="text-warm">Live Tracking Security:</strong> Transporters can update only their active delivery GPS location.</li>
                <li><strong className="text-warm">Admin Privileges:</strong> Only verified admins can approve or suspend transporter KYC accounts.</li>
              </ul>
            </div>
          )}

          {activeSubTab === 'commands' && (
            <div className="space-y-3">
              <p className="text-warm-muted text-[11px]">
                Run these commands in terminal to deploy Firebase backend:
              </p>
              <div className="p-4 rounded-xl bg-[#1E373D] border border-[#315B63] font-mono text-[11px] text-[#BBD5D9] space-y-2">
                <p># 1. Install Firebase CLI (if not already installed)</p>
                <p className="text-[#EFF6F6]">npm install -g firebase-tools</p>
                <p># 2. Login & initialize Firebase project</p>
                <p className="text-[#EFF6F6]">firebase login</p>
                <p className="text-[#EFF6F6]">firebase use --add [your-project-id]</p>
                <p># 3. Deploy Cloud Functions, Security Rules & Indexes</p>
                <p className="text-[#EFF6F6]">npm --prefix functions install</p>
                <p className="text-[#EFF6F6]">firebase deploy</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
