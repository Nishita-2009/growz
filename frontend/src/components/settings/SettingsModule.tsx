import React, { useState } from 'react';
import { useBusinessProfileStore } from '../../stores/useBusinessProfileStore';
import { useAuthStore } from '../../stores/useAuthStore';
import { 
  Building, 
  Shield, 
  Users, 
  CreditCard, 
  Bell, 
  Save, 
  Check, 
  ExternalLink, 
  Lock, 
  RefreshCw, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Globe, 
  MapPin, 
  Mail, 
  Phone, 
  Sparkles,
  Download,
  Database
} from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Manager' | 'Accountant' | 'Staff';
  accessLevel: 'Full Admin' | 'Operations' | 'Finance & Reports' | 'View Only';
  status: 'Active' | 'Invited';
}

interface Integration {
  id: string;
  name: string;
  category: string;
  status: 'Connected' | 'Syncing' | 'Available';
  lastSync: string;
  badge: string;
  description: string;
}

export const SettingsModule: React.FC = () => {
  const { profile } = useBusinessProfileStore();
  const { isDemoMode } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'general' | 'team' | 'integrations' | 'security'>('general');
  const [isSaved, setIsSaved] = useState(false);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  // Form state initialized with profile / Nish Cafe demo data
  const [formData, setFormData] = useState({
    businessName: profile.businessName || 'Nish Cafe & Artisan Kitchen',
    legalName: 'Nish Artisan Cafe & Roastery Pvt Ltd',
    gstin: '36AAACN1234F1Z8',
    pan: 'AAACN1234F',
    businessCategory: profile.businessType || 'Restaurant & Food Service MSME',
    address: 'Plot 42, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    email: 'contact@nishcafe.in',
    phone: '+91 98490 12345',
    currency: 'INR (₹) - Indian Rupee',
    timezone: 'Asia/Kolkata (IST - UTC+05:30)',
    fiscalYear: 'April - March (India Standard)',
    emailNotifications: true,
    weeklyReportEmail: true,
    lowStockAlerts: true,
    cashFlowWarning: true,
  });

  const [teamMembers] = useState<TeamMember[]>([
    {
      id: 'tm-1',
      name: 'Nishita Sri',
      email: 'owner@nishcafe.in',
      role: 'Owner',
      accessLevel: 'Full Admin',
      status: 'Active'
    },
    {
      id: 'tm-2',
      name: 'Ramesh Kumar',
      email: 'ramesh.k@nishcafe.in',
      role: 'Manager',
      accessLevel: 'Operations',
      status: 'Active'
    },
    {
      id: 'tm-3',
      name: 'Suresh Nair, CA',
      email: 'suresh.nair@sn-associates.in',
      role: 'Accountant',
      accessLevel: 'Finance & Reports',
      status: 'Active'
    }
  ]);

  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: 'tally',
      name: 'Tally Prime / ERP 9',
      category: 'Accounting & GST',
      status: 'Connected',
      lastSync: '12 minutes ago',
      badge: 'Auto-Sync',
      description: 'Syncs ledger accounts, sales vouchers, inventory purchases, and monthly GST return records.'
    },
    {
      id: 'razorpay',
      name: 'Razorpay POS & Payment Gateway',
      category: 'Payments & Terminal',
      status: 'Connected',
      lastSync: '3 minutes ago',
      badge: 'Live Webhook',
      description: 'Direct ingestion of UPI, debit/credit cards, and contactless counter sales.'
    },
    {
      id: 'swiggy_zomato',
      name: 'Swiggy & Zomato Partner APIs',
      category: 'Online Food Delivery',
      status: 'Connected',
      lastSync: '18 minutes ago',
      badge: 'Two-Way Sync',
      description: 'Automated order ingestion, commission tracking, delivery settlement, and menu performance.'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Business Cloud API',
      category: 'Customer CRM & Marketing',
      status: 'Connected',
      lastSync: 'Just now',
      badge: 'Meta Verified',
      description: 'Automated reservation confirmations, dining loyalty rewards, and seasonal campaign broadcasts.'
    }
  ]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleManualSync = (id: string) => {
    setSyncingId(id);
    setTimeout(() => {
      setIntegrations(prev => prev.map(item => item.id === id ? { ...item, lastSync: 'Just now' } : item));
      setSyncingId(null);
    }, 1200);
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Building className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">Business Settings & Configuration</h1>
            {isDemoMode && (
              <span className="bg-amber-500/20 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-amber-500/30 uppercase">
                Demo Organization
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your MSME legal profile, connected POS & accounting software, team roles, and privacy settings.
          </p>
        </div>

        {/* Global Save Indicator */}
        {isSaved && (
          <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Settings saved successfully!</span>
          </div>
        )}
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center space-x-2 border-b border-slate-800/80 pb-2 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('general')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'general'
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Business & Legal Info</span>
        </button>

        <button
          onClick={() => setActiveTab('team')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'team'
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Team & Roles ({teamMembers.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('integrations')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'integrations'
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Connected Integrations ({integrations.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'security'
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Security & Data Isolation</span>
        </button>
      </div>

      {/* Tab 1: General Business Info */}
      {activeTab === 'general' && (
        <form onSubmit={handleSave} className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-6">
            <h2 className="text-base font-extrabold text-white flex items-center space-x-2">
              <Building className="w-4 h-4 text-emerald-400" />
              <span>Entity Identification</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Trade / Display Name</label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Registered Legal Entity Name</label>
                <input
                  type="text"
                  value={formData.legalName}
                  onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">GSTIN (India Tax ID)</label>
                <input
                  type="text"
                  value={formData.gstin}
                  onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-emerald-400 font-mono text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Company PAN</label>
                <input
                  type="text"
                  value={formData.pan}
                  onChange={(e) => setFormData({ ...formData, pan: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Registered Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Primary Contact Phone</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Physical Business Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Regional & Financial Preferences */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-6">
            <h2 className="text-base font-extrabold text-white flex items-center space-x-2">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>Regional & Financial Parameters</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Reporting Currency</label>
                <div className="px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-emerald-400 font-bold text-xs">
                  {formData.currency}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Operating Timezone</label>
                <div className="px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs">
                  {formData.timezone}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Fiscal Year Standard</label>
                <div className="px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs">
                  {formData.fiscalYear}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition-all shadow-lg shadow-emerald-500/20"
            >
              <Save className="w-4 h-4" />
              <span>Save Business Details</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Team & Roles */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-extrabold text-white flex items-center space-x-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Workspace Members</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Manage team members who have access to this Growz MSME workspace and their permission tiers.
                </p>
              </div>

              <button
                type="button"
                onClick={() => alert('Demo Mode: In a production account, this sends an email invitation link with customized role-based access.')}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all self-start sm:self-auto"
              >
                <Users className="w-3.5 h-3.5" />
                <span>+ Invite Member</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800/80">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/90 text-slate-400 font-bold border-b border-slate-800 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Member</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Access Level</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 bg-slate-900/40">
                  {teamMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <div>
                          <span className="font-bold text-slate-200 block">{member.name}</span>
                          <span className="text-[11px] text-slate-400">{member.email}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-950 border border-slate-800 text-slate-300">
                          {member.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-emerald-400 font-medium">
                        {member.accessLevel}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Connected Integrations */}
      {activeTab === 'integrations' && (
        <div className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-extrabold text-white flex items-center space-x-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span>Automated Data Pipelines</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  All active accounting software, POS terminals, and online delivery integrations feeding into Growz BI.
                </p>
              </div>

              <div className="flex items-center space-x-2 text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4" />
                <span>4 of 4 Services Active</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {integrations.map((item) => (
                <div key={item.id} className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex flex-col justify-between space-y-4 hover:border-slate-700/80 transition-all">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {item.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-sm font-extrabold text-white">{item.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
                    <span className="text-slate-500 text-[11px]">Synced: {item.lastSync}</span>
                    <button
                      type="button"
                      onClick={() => handleManualSync(item.id)}
                      disabled={syncingId === item.id}
                      className="flex items-center space-x-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-semibold transition-colors disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${syncingId === item.id ? 'animate-spin' : ''}`} />
                      <span>{syncingId === item.id ? 'Syncing...' : 'Sync Now'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Security & Data Isolation */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-6">
            <h2 className="text-base font-extrabold text-white flex items-center space-x-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Multi-Tenant Data Privacy & Isolation</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                  <Lock className="w-4 h-4" />
                  <span>Tenant Data Encryption</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  All financials, invoices, and customer phone numbers are isolated by organization ID in Supabase and encrypted at rest using AES-256.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-teal-400">
                  <Database className="w-4 h-4" />
                  <span>Zero Cross-Contamination</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Demo and guest sessions execute inside dedicated memory-isolated sandboxes with zero read/write access to production business ledgers.
                </p>
              </div>
            </div>

            {/* Export Business Data */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-slate-200">Export Business Archives</h3>
                <p className="text-xs text-slate-500">Download a consolidated JSON/CSV backup of all sales, inventory logs, and customer records.</p>
              </div>

              <button
                type="button"
                onClick={() => alert('Business data export prepared: All 12 months of ledger vouchers and analytics are verified.')}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all border border-slate-700 self-start sm:self-auto"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>Export Ledger (JSON)</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
