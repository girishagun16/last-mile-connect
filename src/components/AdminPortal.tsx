import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Truck, 
  Package, 
  IndianRupee, 
  Star, 
  CheckCircle, 
  XCircle, 
  Search, 
  Filter,
  BarChart3,
  MapPin,
  LifeBuoy,
  Download,
  AlertTriangle,
  FileText,
  Activity,
  CheckCircle2,
  Wheat
} from 'lucide-react';
import { AppUser, DeliveryRequest, SupportTicket, AppLanguage } from '../types';
import { appStore } from '../services/store';
import { getTranslation } from '../utils/i18n';
import { GoogleMapsGroundingModal } from './GoogleMapsGroundingModal';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  CartesianGrid, 
  Legend 
} from 'recharts';

interface AdminPortalProps {
  currentUser: AppUser;
  language: AppLanguage;
  onOpenTracking: (delivery: DeliveryRequest) => void;
}

const COLORS = ['#779DA5', '#BBD5D9', '#5F8790', '#315B63', '#3E7B67', '#A6753B'];

export const AdminPortal: React.FC<AdminPortalProps> = ({ 
  currentUser, 
  language,
  onOpenTracking 
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'transporters' | 'deliveries' | 'tickets' | 'ratings'>('analytics');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [ticketFilter, setTicketFilter] = useState<string>('ALL');
  const [isMapsModalOpen, setIsMapsModalOpen] = useState(false);

  const state = appStore.getState();

  const totalCustomers = state.users.filter(u => u.role === 'customer').length;
  const totalTransporters = state.users.filter(u => u.role === 'transporter').length;
  const activeDeliveries = state.deliveries.filter(d => ['REQUESTED', 'ACCEPTED', 'PICKUP_PENDING', 'PICKED_UP', 'IN_TRANSIT'].includes(d.status));
  const completedDeliveries = state.deliveries.filter(d => d.status === 'DELIVERED');
  const totalGmv = state.deliveries.reduce((sum, d) => sum + (d.finalPrice || d.estimatedPrice), 0);
  const openTickets = state.supportTickets.filter(t => t.status !== 'RESOLVED');

  const handleToggleVerification = (userId: string, currentStatus: boolean) => {
    appStore.updateTransporterProfile(userId, {
      isVerified: !currentStatus
    });
  };

  const handleResolveTicket = (ticketId: string) => {
    appStore.resolveSupportTicket(ticketId, 'Resolved by Maharashtra Regional Operations Officer.');
  };

  // Analytics Chart Data
  const weeklyTrends = [
    { day: 'Mon', shipments: 28, gmv: 34000 },
    { day: 'Tue', shipments: 36, gmv: 48000 },
    { day: 'Wed', shipments: 45, gmv: 62000 },
    { day: 'Thu', shipments: 40, gmv: 54000 },
    { day: 'Fri', shipments: 58, gmv: 79000 },
    { day: 'Sat', shipments: 72, gmv: 98000 },
    { day: 'Sun', shipments: 64, gmv: 86000 }
  ];

  const statusDistribution = [
    { name: 'Delivered', value: Math.max(1, completedDeliveries.length) },
    { name: 'In Transit', value: Math.max(1, activeDeliveries.filter(d => d.status === 'IN_TRANSIT').length) },
    { name: 'Requested', value: Math.max(1, activeDeliveries.filter(d => d.status === 'REQUESTED').length) },
    { name: 'Accepted', value: Math.max(1, activeDeliveries.filter(d => d.status === 'ACCEPTED').length) }
  ];

  const districtCargoData = [
    { district: 'Pune', trips: 48, tonnage: 28 },
    { district: 'Nashik', trips: 36, tonnage: 22 },
    { district: 'Satara', trips: 29, tonnage: 17 },
    { district: 'Solapur', trips: 24, tonnage: 15 },
    { district: 'Kolhapur', trips: 21, tonnage: 14 },
    { district: 'Ahmednagar', trips: 18, tonnage: 11 }
  ];

  const filteredDeliveries = state.deliveries.filter(d => {
    const matchesStatus = statusFilter === 'ALL' || d.status === statusFilter;
    const matchesSearch = 
      d.requestId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.pickupLocation.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.transporterName && d.transporterName.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const filteredTickets = state.supportTickets.filter(t => {
    return ticketFilter === 'ALL' || t.status === ticketFilter || t.issueType === ticketFilter;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-banner-peach border border-warm rounded-3xl p-6 sm:p-8 text-warm shadow-warm flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-warm-accent text-xs font-bold uppercase tracking-wider mb-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Maharashtra Regional Logistics Command Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-warm">
            {getTranslation(language, 'adminOperations', 'Admin Management & Operations')}
          </h1>
          <p className="text-xs sm:text-sm text-warm-muted mt-1 max-w-xl">
            Live telemetry monitoring, rural transporter accreditation, fleet dispatch metrics, and emergency dispute resolution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsMapsModalOpen(true)}
            className="btn-brand-primary px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
            title="Explore Google Maps Grounded Facilities & Routes (gemini-3.8-flash)"
          >
            <MapPin className="w-4 h-4" />
            <span>{language === 'mr' ? 'Google Maps लाइव्ह' : language === 'hi' ? 'गूगल मैप्स लाइव' : 'Google Maps Live'}</span>
          </button>

          {openTickets.length > 0 && (
            <div className="badge-danger p-3.5 rounded-2xl flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-warm-danger animate-bounce" />
              <div className="text-xs">
                <div className="font-bold text-warm">{openTickets.length} Open Support Tickets</div>
                <div className="text-warm-muted text-[11px]">Requires Regional Officer Review</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm">
          <p className="text-[10px] font-bold text-warm-muted uppercase">Customers</p>
          <p className="text-xl font-bold text-warm mt-1">{totalCustomers}</p>
          <span className="text-[10px] text-warm-muted font-medium">Agro & Kirana</span>
        </div>

        <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm">
          <p className="text-[10px] font-bold text-warm-muted uppercase">Transporters</p>
          <p className="text-xl font-bold text-warm mt-1">{totalTransporters}</p>
          <span className="text-[10px] text-warm-accent font-medium">Rural Fleet</span>
        </div>

        <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm">
          <p className="text-[10px] font-bold text-warm-muted uppercase">Active Trips</p>
          <p className="text-xl font-bold text-warm-primary mt-1">{activeDeliveries.length}</p>
          <span className="text-[10px] text-warm-primary font-medium">Live on Highway</span>
        </div>

        <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm">
          <p className="text-[10px] font-bold text-warm-muted uppercase">Completed</p>
          <p className="text-xl font-bold text-warm-success mt-1">{completedDeliveries.length}</p>
          <span className="text-[10px] text-warm-success font-medium">100% Fulfilled</span>
        </div>

        <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm">
          <p className="text-[10px] font-bold text-warm-muted uppercase">Total GMV (INR)</p>
          <p className="text-xl font-bold text-warm mt-1">₹{totalGmv.toLocaleString()}</p>
          <span className="text-[10px] text-warm-success font-medium">Freight Value</span>
        </div>

        <div className="bg-warm-surface p-4 rounded-2xl border border-warm shadow-warm-sm">
          <p className="text-[10px] font-bold text-warm-muted uppercase">Open SOS / Tickets</p>
          <p className="text-xl font-bold text-warm-danger mt-1">{openTickets.length}</p>
          <span className="text-[10px] text-warm-danger font-medium">Alerts</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap border-b border-warm gap-4 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'analytics'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Platform Analytics & Charts
        </button>

        <button
          onClick={() => setActiveTab('tickets')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'tickets'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <LifeBuoy className="w-4 h-4" />
          Support & SOS Tickets ({state.supportTickets.length})
        </button>

        <button
          onClick={() => setActiveTab('transporters')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'transporters'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Truck className="w-4 h-4" />
          Transporter Accreditation ({state.transporters.length})
        </button>

        <button
          onClick={() => setActiveTab('deliveries')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'deliveries'
              ? 'border-[var(--btn-bg)] text-warm font-bold'
              : 'border-transparent text-warm-muted hover:text-warm'
          }`}
        >
          <Package className="w-4 h-4" />
          All Deliveries Audit Log ({state.deliveries.length})
        </button>
      </div>

      {/* Tab 1: Analytics & Visualizations */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Weekly Volume Chart */}
            <div className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-3">
              <h3 className="font-bold text-xs text-warm uppercase tracking-wider flex items-center gap-2">
                <Activity className="w-4 h-4 text-warm-primary" />
                Weekly Freight Volume & Revenue (INR)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyTrends}>
                    <defs>
                      <linearGradient id="colorGmv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#779DA5" stopOpacity={0.55}/>
                        <stop offset="95%" stopColor="#DDECEF" stopOpacity={0.12}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#DCE9E9" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#527A82' }} stroke="#DCE9E9" />
                    <YAxis tick={{ fontSize: 11, fill: '#527A82' }} stroke="#DCE9E9" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#DCE9E9', borderRadius: '12px', color: '#315B63' }}
                      formatter={(value: any) => [`₹${Number(value).toLocaleString()}`, 'GMV']} 
                    />
                    <Area type="monotone" dataKey="gmv" stroke="#779DA5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorGmv)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Delivery Status Distribution */}
            <div className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-3">
              <h3 className="font-bold text-xs text-warm uppercase tracking-wider flex items-center gap-2">
                <Package className="w-4 h-4 text-warm-primary" />
                Consignment Status Distribution
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name, percent }: any) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {statusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#DCE9E9', borderRadius: '12px', color: '#315B63' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top District Cargo Traffic */}
            <div className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-3 lg:col-span-2">
              <h3 className="font-bold text-xs text-warm uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-warm-accent" />
                District Cargo Traffic & Tonnage Dispatched (Metric Tons)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={districtCargoData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#DCE9E9" />
                    <XAxis dataKey="district" tick={{ fontSize: 11, fill: '#527A82' }} stroke="#DCE9E9" />
                    <YAxis tick={{ fontSize: 11, fill: '#527A82' }} stroke="#DCE9E9" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#DCE9E9', borderRadius: '12px', color: '#315B63' }}
                    />
                    <Legend />
                    <Bar dataKey="trips" fill="#779DA5" name="Total Completed Trips" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="tonnage" fill="#BBD5D9" name="Produce Tonnage (MT)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Crops & Top Freight Corridors Insights */}
            <div className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-3">
              <h3 className="font-bold text-xs text-warm uppercase tracking-wider flex items-center gap-2">
                <Wheat className="w-4 h-4 text-warm-primary" />
                Top Agricultural Crops Dispatched
              </h3>
              <div className="space-y-2.5 text-xs">
                {[
                  { name: 'Nashik & Ahmednagar Onions', icon: '🧅', tonnage: '42 MT', share: '38%', color: 'bg-[#779DA5]' },
                  { name: 'Narayangaon & Junnar Tomatoes', icon: '🍅', tonnage: '28 MT', share: '25%', color: 'bg-[#BBD5D9]' },
                  { name: 'Sangli & Niphad Export Grapes', icon: '🍇', tonnage: '18 MT', share: '16%', color: 'bg-[#5F8790]' },
                  { name: 'Solapur Bhagwa Pomegranates', icon: '🍎', tonnage: '14 MT', share: '13%', color: 'bg-[#315B63]' },
                  { name: 'Kolhapur & Baramati Sugarcane', icon: '🌾', tonnage: '9 MT', share: '8%', color: 'bg-[#3E7B67]' }
                ].map(item => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between items-center text-warm">
                      <span className="font-semibold flex items-center gap-1.5">
                        <span>{item.icon}</span>
                        <span>{item.name}</span>
                      </span>
                      <strong className="font-mono text-warm">{item.tonnage} ({item.share})</strong>
                    </div>
                    <div className="h-1.5 w-full bg-warm-bg rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: item.share }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Freight Corridors */}
            <div className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-3">
              <h3 className="font-bold text-xs text-warm uppercase tracking-wider flex items-center gap-2">
                <Truck className="w-4 h-4 text-warm-primary" />
                Top Maharashtra Freight Corridors
              </h3>
              <div className="space-y-2.5 text-xs">
                {[
                  { route: 'Indapur & Bhigwan → Pune Gultekdi (NH65)', distance: '124 km', trips: '48 trips', avgFreight: '₹2,650' },
                  { route: 'Niphad & Lasalgaon → Vashi APMC (NH3)', distance: '196 km', trips: '42 trips', avgFreight: '₹4,200' },
                  { route: 'Baramati MIDC → Satara & Karad (NH48)', distance: '85 km', trips: '34 trips', avgFreight: '₹1,950' },
                  { route: 'Solapur Sub-Yard → Pune Market Yard', distance: '245 km', trips: '29 trips', avgFreight: '₹5,400' },
                  { route: 'Sangli Turmeric Hub → Kolhapur Mandi', distance: '52 km', trips: '21 trips', avgFreight: '₹1,450' }
                ].map(corridor => (
                  <div key={corridor.route} className="p-2.5 rounded-xl bg-warm-surface-2 border border-warm flex items-center justify-between">
                    <div>
                      <div className="font-bold text-warm">{corridor.route}</div>
                      <div className="text-[11px] text-warm-muted">{corridor.distance} • Average Fare: <strong className="text-warm-primary">{corridor.avgFreight}</strong></div>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-warm-surface-3 text-warm font-mono">
                      {corridor.trips}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tab 2: Support & SOS Tickets */}
      {activeTab === 'tickets' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-sm text-warm">Support & Emergency Disputes Queue</h3>
            <select
              value={ticketFilter}
              onChange={e => setTicketFilter(e.target.value)}
              className="text-xs px-3 py-1.5 bg-warm-surface border border-warm rounded-xl text-warm"
            >
              <option value="ALL">All Support Requests</option>
              <option value="OPEN">Open Only</option>
              <option value="EMERGENCY">Emergency SOS Only</option>
              <option value="RESOLVED">Resolved Only</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredTickets.map(ticket => (
              <div key={ticket.id} className="bg-warm-surface p-5 rounded-2xl border border-warm shadow-warm-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-warm">{ticket.ticketId}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      ticket.priority === 'EMERGENCY' ? 'badge-danger animate-pulse' : 'bg-warm-surface-2 text-warm-muted border border-warm'
                    }`}>
                      {ticket.priority}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      ticket.status === 'RESOLVED' ? 'badge-delivered' : 'badge-in-transit'
                    }`}>
                      {ticket.status}
                    </span>
                  </div>

                  <span className="text-[11px] text-warm-muted">{new Date(ticket.createdAt).toLocaleString()}</span>
                </div>

                <div>
                  <h4 className="font-bold text-warm text-xs">{ticket.subject}</h4>
                  <p className="text-xs text-warm-muted mt-1">{ticket.description}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-warm text-xs">
                  <span className="text-warm-muted">Raised by: <strong className="text-warm">{ticket.userName}</strong> ({ticket.userRole})</span>
                  
                  {ticket.status !== 'RESOLVED' && (
                    <button
                      onClick={() => handleResolveTicket(ticket.id)}
                      className="btn-brand-primary px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Transporter Accreditation */}
      {activeTab === 'transporters' && (
        <div className="bg-warm-surface rounded-2xl border border-warm shadow-warm-sm overflow-hidden">
          <div className="p-4 bg-warm-surface-2 border-b border-warm font-bold text-xs text-warm uppercase">
            Transporter DL & RTO Verification Registry
          </div>
          <div className="divide-y divide-[var(--border-color)]">
            {state.transporters.map(trans => {
              const u = state.users.find(user => user.uid === trans.userId);
              return (
                <div key={trans.userId} className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-warm text-sm">{u?.name || 'Transporter'}</span>
                      {trans.isVerified ? (
                        <span className="text-[10px] badge-delivered px-2 py-0.5 rounded-full font-bold">Verified</span>
                      ) : (
                        <span className="text-[10px] badge-in-transit px-2 py-0.5 rounded-full font-bold">Pending Review</span>
                      )}
                    </div>
                    <div className="text-warm-muted">
                      DL: <span className="font-mono text-warm">{trans.drivingLicenseNumber}</span> • Districts: {trans.serviceDistricts.join(', ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleVerification(trans.userId, trans.isVerified)}
                      className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                        trans.isVerified 
                          ? 'badge-danger hover:opacity-85' 
                          : 'btn-brand-primary'
                      }`}
                    >
                      {trans.isVerified ? 'Revoke Verification' : 'Approve & Verify'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Deliveries Audit Log */}
      {activeTab === 'deliveries' && (
        <div className="bg-warm-surface rounded-2xl border border-warm shadow-warm-sm overflow-hidden">
          <div className="p-4 border-b border-warm flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Filter by ID, district, customer..."
              className="text-xs px-3 py-2 bg-warm-surface-2 border border-warm rounded-xl w-64"
            />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="text-xs px-3 py-2 bg-warm-surface-2 border border-warm rounded-xl font-medium"
            >
              <option value="ALL">All Statuses</option>
              <option value="REQUESTED">Requested</option>
              <option value="IN_TRANSIT">In Transit</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {filteredDeliveries.map(del => (
              <div key={del.id} className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-warm">{del.requestId}</span>
                    <span className="text-[10px] badge-pending px-2 py-0.5 rounded font-semibold">
                      {del.status}
                    </span>
                  </div>
                  <div className="text-warm-muted mt-0.5">
                    {del.packageDetails.title} ({del.packageDetails.weightKg} kg) • {del.pickupLocation.district} → {del.deliveryLocation.district}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-warm">₹{(del.finalPrice || del.estimatedPrice).toLocaleString()}</span>
                  <button
                    onClick={() => onOpenTracking(del)}
                    className="btn-terracotta-outline px-3 py-1 rounded-lg font-semibold"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Google Maps Live Grounding Modal */}
      <GoogleMapsGroundingModal
        isOpen={isMapsModalOpen}
        onClose={() => setIsMapsModalOpen(false)}
        language={language}
      />

    </div>
  );
};
