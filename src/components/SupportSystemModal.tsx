import React, { useState } from 'react';
import { SupportTicket, DeliveryRequest, AppUser, AppLanguage } from '../types';
import { appStore } from '../services/store';
import { getTranslation } from '../utils/i18n';
import { 
  AlertTriangle, 
  X, 
  Send, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  PhoneCall, 
  ShieldAlert, 
  FileText,
  LifeBuoy
} from 'lucide-react';

interface SupportSystemModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  currentUser: AppUser | null;
  deliveries: DeliveryRequest[];
  initialSelectedDelivery?: DeliveryRequest | null;
  isEmergencySosMode?: boolean;
}

export const SupportSystemModal: React.FC<SupportSystemModalProps> = ({
  isOpen,
  onClose,
  language,
  currentUser,
  deliveries,
  initialSelectedDelivery,
  isEmergencySosMode = false
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'tickets'>(isEmergencySosMode ? 'create' : 'create');
  const [issueType, setIssueType] = useState<SupportTicket['issueType']>(isEmergencySosMode ? 'EMERGENCY' : 'DELAY');
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string>(initialSelectedDelivery?.id || deliveries[0]?.id || '');
  const [subject, setSubject] = useState(isEmergencySosMode ? 'URGENT: Vehicle Breakdown / Road Assistance Required' : '');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<SupportTicket['priority']>(isEmergencySosMode ? 'EMERGENCY' : 'MEDIUM');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const userTickets = appStore.getState().supportTickets.filter(t => 
    currentUser?.role === 'admin' ? true : t.userId === currentUser?.uid
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    const newTicket: SupportTicket = {
      id: `tkt_${Date.now()}`,
      ticketId: `SUP-2026-${Math.floor(100 + Math.random() * 900)}`,
      deliveryRequestId: selectedDeliveryId || undefined,
      userId: currentUser?.uid || 'anonymous',
      userName: currentUser?.name || 'User',
      userRole: currentUser?.role || 'customer',
      issueType,
      subject: subject.trim(),
      description: description.trim(),
      priority,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    appStore.createSupportTicket(newTicket);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setActiveTab('tickets');
      setSubject('');
      setDescription('');
    }, 1500);
  };

  const handleSosEmergency = () => {
    const sosTicket: SupportTicket = {
      id: `sos_${Date.now()}`,
      ticketId: `SOS-2026-${Math.floor(100 + Math.random() * 900)}`,
      deliveryRequestId: selectedDeliveryId || undefined,
      userId: currentUser?.uid || 'transporter',
      userName: currentUser?.name || 'Driver / Customer',
      userRole: currentUser?.role || 'transporter',
      issueType: 'EMERGENCY',
      subject: 'EMERGENCY SOS: Immediate Rural Road Assistance Triggered',
      description: `Emergency alert broadcasted for Delivery ${selectedDeliveryId || 'Highway Transit'}. Driver requested urgent ground logistics helpline assistance.`,
      priority: 'EMERGENCY',
      status: 'OPEN',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    appStore.createSupportTicket(sosTicket);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setActiveTab('tickets');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-2xl max-h-[90vh] flex flex-col border border-warm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-modal-rose text-[#FFFFFF] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25">
              <LifeBuoy className="w-5 h-5 text-[#EFF6F6]" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                {getTranslation(language, 'helpTitle', 'Help & Emergency Support Center')}
              </h2>
              <p className="text-xs text-[#EFF6F6]/90 mt-0.5">
                24/7 Rural Maharashtra Dispatch Helpline: <strong className="text-[#FFFFFF]">+91 1800-2026-LAST</strong>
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

        {/* Tab Selector */}
        <div className="p-2 bg-warm-surface-2 border-b border-warm flex gap-2">
          <button
            onClick={() => setActiveTab('create')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'create' 
                ? 'bg-warm-surface text-warm shadow-warm-sm border border-warm' 
                : 'text-warm-muted hover:text-warm'
            }`}
          >
            Log Support Request / SOS
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'tickets' 
                ? 'bg-warm-surface text-warm shadow-warm-sm border border-warm' 
                : 'text-warm-muted hover:text-warm'
            }`}
          >
            My Open Tickets ({userTickets.length})
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 bg-warm-bg">

          {activeTab === 'create' ? (
            <div className="space-y-4">

              {/* Emergency SOS Quick Trigger */}
              <div className="badge-danger p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-warm-danger text-sm flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-warm-danger animate-pulse" />
                    Immediate Highway SOS Emergency
                  </div>
                  <p className="text-xs text-warm mt-0.5">
                    Vehicle breakdown, accident, road blockage, or medical assistance in remote talukas.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSosEmergency}
                  className="px-4 py-2 bg-[var(--danger)] hover:opacity-90 text-[#FFFFFF] rounded-xl text-xs font-bold transition-all shadow-warm-sm flex items-center gap-1.5"
                >
                  <PhoneCall className="w-4 h-4 animate-bounce" />
                  Trigger Emergency SOS
                </button>
              </div>

              {isSuccess ? (
                <div className="badge-delivered p-6 rounded-2xl text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-warm-success mx-auto" />
                  <h3 className="font-bold text-warm text-sm">Ticket Logged Successfully!</h3>
                  <p className="text-xs text-warm-muted">Support representative assigned. You will receive updates in notifications.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-warm mb-1">Related Delivery</label>
                      <select
                        value={selectedDeliveryId}
                        onChange={e => setSelectedDeliveryId(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                      >
                        <option value="">-- General / No Specific Delivery --</option>
                        {deliveries.map(d => (
                          <option key={d.id} value={d.id}>
                            {d.requestId} ({d.packageDetails.title})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-warm mb-1">Issue Category</label>
                      <select
                        value={issueType}
                        onChange={e => setIssueType(e.target.value as any)}
                        className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                      >
                        <option value="DELAY">Transit Delay / Weather Alert</option>
                        <option value="DAMAGED_PACKAGE">Damaged Produce / Crate Issue</option>
                        <option value="VEHICLE_BREAKDOWN">Vehicle Breakdown / Puncture</option>
                        <option value="PAYMENT_ISSUE">Payment / Fare Discrepancy</option>
                        <option value="MISSING_ITEM">Missing Item / Quantity Mismatch</option>
                        <option value="EMERGENCY">Urgent Highway Emergency</option>
                        <option value="OTHER">Other Assistance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-warm mb-1">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={e => setSubject(e.target.value)}
                      placeholder="Brief summary of the issue..."
                      className="w-full text-xs px-3 py-2 border border-warm rounded-lg focus:outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-warm mb-1">Detailed Description</label>
                    <textarea
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      placeholder="Describe what happened, current location, landmarks, and assistance needed..."
                      rows={3}
                      className="w-full text-xs p-3 border border-warm rounded-lg focus:outline-hidden"
                      required
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 btn-brand-primary rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Submit Support Ticket
                    </button>
                  </div>
                </form>
              )}

            </div>
          ) : (
            <div className="space-y-3">
              {userTickets.length === 0 ? (
                <div className="bg-warm-surface p-8 rounded-2xl border border-warm text-center text-warm-muted">
                  <HelpCircle className="w-10 h-10 text-warm-muted opacity-50 mx-auto mb-2" />
                  <p className="font-semibold text-warm text-sm">No Support Requests Logged</p>
                  <p className="text-xs text-warm-muted mt-1">If you experience any difficulties, click &quot;Log Support Request&quot; above.</p>
                </div>
              ) : (
                userTickets.map(ticket => (
                  <div key={ticket.id} className="bg-warm-surface p-4 rounded-xl border border-warm shadow-warm-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-warm">{ticket.ticketId}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          ticket.status === 'RESOLVED' ? 'badge-delivered' : 'badge-in-transit'
                        }`}>
                          {ticket.status}
                        </span>
                        <span className="text-[10px] bg-warm-surface-2 text-warm border border-warm px-2 py-0.5 rounded-md font-medium">
                          {ticket.issueType.replace('_', ' ')}
                        </span>
                      </div>
                      <span className="text-[11px] text-warm-muted">
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h4 className="font-bold text-warm text-xs">{ticket.subject}</h4>
                    <p className="text-xs text-warm-muted">{ticket.description}</p>

                    {ticket.resolutionNotes && (
                      <div className="badge-delivered p-2.5 rounded-lg text-[11px]">
                        <strong>Resolution:</strong> {ticket.resolutionNotes}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-warm-surface-2 border-t border-warm flex items-center justify-between text-xs text-warm-muted">
          <span>Priority response dispatched for perishable goods and breakdown requests.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 btn-terracotta-outline rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
