import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBusinessProfileStore } from '../../stores/useBusinessProfileStore';
import { useAuthStore } from '../../stores/useAuthStore';
import { 
  Building2, 
  Target, 
  ShoppingBag, 
  Package, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2, 
  MapPin, 
  Layers,
  Wrench,
  Users,
  TrendingUp,
  Clock
} from 'lucide-react';

export const BusinessProfileModule: React.FC = () => {
  const navigate = useNavigate();
  const { profile, resetOnboarding } = useBusinessProfileStore();
  const { isDemoMode, startMyBusinessFromDemo } = useAuthStore();

  const handleRerunOnboarding = () => {
    if (isDemoMode) {
      startMyBusinessFromDemo();
      navigate('/app');
    } else {
      resetOnboarding();
      navigate('/app');
    }
  };

  const salesChannels = profile.primarySalesChannels || [];
  const goals = profile.goals || [];
  const tools = profile.currentTools || [];

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">Business Profile & Diagnostics</h1>
            {isDemoMode && (
              <span className="bg-amber-500/20 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-amber-500/30 uppercase">
                Demo Profile
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Current operational blueprint and MSME diagnostic parameters powering your Growz Intelligence models.
          </p>
        </div>

        <button
          onClick={handleRerunOnboarding}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition-all shadow-lg shadow-emerald-500/20 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{isDemoMode ? 'Start My Real Business' : 'Re-run Business Onboarding'}</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Primary Category</span>
            <Building2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-black text-white mt-2 truncate">
            {profile.businessType || 'MSME Enterprise'}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">{profile.industry || 'Food & Beverage'}</span>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Sales Channels</span>
            <ShoppingBag className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-lg font-black text-white mt-2">
            {salesChannels.length} Channels Active
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Omnichannel touchpoints</span>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Inventory Model</span>
            <Package className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg font-black text-white mt-2">
            {profile.maintainsInventory === 'Yes' ? 'Active Stock SKU Tracking' : 'Service / JIT'}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Live stock evaluation</span>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Strategic Goals</span>
            <Target className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg font-black text-white mt-2">
            {goals.length} Growth Missions
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">AI recommendation drivers</span>
        </div>
      </div>

      {/* Profile Details Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Profile Parameters */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-5">
            <h2 className="text-base font-extrabold text-white flex items-center space-x-2 border-b border-slate-800/80 pb-3">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Operational Blueprint</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Business Name</span>
                <p className="font-extrabold text-slate-200 text-sm">{profile.businessName || 'Nish Cafe & Artisan Kitchen'}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Location & Geography</span>
                <p className="font-semibold text-slate-200 flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-slate-400 inline shrink-0" />
                  <span>{profile.location || 'Jubilee Hills, Hyderabad'} ({profile.mainCustomerLocation || 'Local'})</span>
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Target Customer Profile</span>
                <p className="font-semibold text-slate-200">{profile.targetCustomerType || 'B2C (Consumers)'}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Monthly Revenue Tier</span>
                <p className="font-semibold text-emerald-400 font-mono">{profile.avgMonthlyRevenue || '₹5,00,000 - ₹15,00,000'}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Team / Headcount</span>
                <p className="font-semibold text-slate-200">{profile.employeeCount || '6-15 employees'}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Year Established</span>
                <p className="font-semibold text-slate-200">{profile.yearStarted || '2022'}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Main Offering & Pricing</span>
                <p className="font-semibold text-slate-200">
                  {profile.mainOffering || 'Specialty Coffee, Artisan Breads & Brunch'} (~{profile.avgSellingPrice || '₹280 - ₹450'})
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Customer Loyalty</span>
                <p className="font-semibold text-slate-200">{profile.repeatCustomersPercentage || '40-60%'} repeat diners</p>
              </div>
            </div>

            {/* Sales Channels */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-slate-300 block">Active Sales & Distribution Channels:</span>
              <div className="flex flex-wrap gap-2">
                {salesChannels.length > 0 ? (
                  salesChannels.map((channel, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg text-xs font-semibold bg-teal-500/10 text-teal-300 border border-teal-500/30">
                      {channel}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">Physical Store, Takeaway, Online Delivery</span>
                )}
              </div>
            </div>

            {/* Operational Tools */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-slate-300 block">Current Software Stack:</span>
              <div className="flex flex-wrap gap-2">
                {tools.length > 0 ? (
                  tools.map((tool, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                      {tool}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">POS, Accounting Software, WhatsApp</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Strategic Goals Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-4">
            <h2 className="text-base font-extrabold text-white flex items-center space-x-2 border-b border-slate-800/80 pb-3">
              <Target className="w-4 h-4 text-emerald-400" />
              <span>Prioritized Goals</span>
            </h2>

            <div className="space-y-2.5">
              {goals.map((goal, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-200 font-medium leading-relaxed">{goal}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800/80">
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 text-xs text-emerald-300 flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-tight">
                  Growz AI continuously monitors your sales velocity, cash flow, and costs to surface personalized missions aligned with these goals.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
