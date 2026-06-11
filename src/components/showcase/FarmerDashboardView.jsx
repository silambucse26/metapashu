import React from 'react';
import { 
  Plus, 
  Upload, 
  Calendar, 
  FileText, 
  MapPin, 
  CloudSun, 
  ShieldCheck, 
  CheckCircle, 
  AlertCircle, 
  Award,
  Sparkles,
  Droplets
} from 'lucide-react';
import { farmerProfile, cattleList, recentActivities, dueTasks, rewardsData } from '../../data/mockShowcaseData';

export default function FarmerDashboardView({ setCurrentView, setSelectedAnimalId }) {
  const handleAnimalSelect = (id) => {
    setSelectedAnimalId(id);
    setCurrentView('twin');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Hero Welcome Banner */}
      <div className="relative rounded-3xl bg-white border border-stone-200 overflow-hidden shadow-sm p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-left space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-800/10 text-emerald-800 text-xs font-bold font-mono">
              ★ {farmerProfile.tier}
            </span>
            <span className="text-slate-500 font-mono text-xs font-bold">
              ID: {farmerProfile.id}
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Welcome back, {farmerProfile.name}!
          </h1>
          
          <div className="flex items-center gap-4 text-slate-700 text-sm font-medium">
            <div className="flex items-center gap-1">
              <MapPin size={16} className="text-emerald-800" />
              <span>{farmerProfile.village}, {farmerProfile.district}</span>
            </div>
            <div className="flex items-center gap-1">
              <CloudSun size={16} className="text-amber-700" />
              <span>{farmerProfile.weather}</span>
            </div>
          </div>
          <p className="text-slate-600 text-sm max-w-xl">
            Your dairy collective is thriving today. Rumination telemetry and milk volume registers indicate excellent herd health status.
          </p>
        </div>

        {/* Banner Right-Side Illustration/Decor */}
        <div className="relative w-full md:w-80 h-36 bg-emerald-800/5 border border-emerald-800/10 rounded-2xl overflow-hidden flex items-center justify-center shrink-0">
          <div className="absolute inset-0 bg-[radial-gradient(#065f46_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
          <div className="text-center space-y-1 p-4 z-10">
            <div className="text-3xl">🌾🐃🐄</div>
            <div className="font-display font-bold text-emerald-800 text-sm uppercase tracking-wide">
              Anand Cooperative Union
            </div>
            <div className="text-xs text-slate-500 font-semibold font-mono">
              METAPASHU PLATINUM GROUP
            </div>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Total Animals */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.4/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Total Herd</span>
          <div>
            <div className="text-3xl font-display font-bold text-slate-900">{farmerProfile.animalsCount}</div>
            <div className="text-xs text-slate-500 mt-1">Cattle Registered</div>
          </div>
        </div>

        {/* Verified Animals */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.4/1]">
          <div className="flex justify-between items-center text-slate-500">
            <span className="font-mono text-xs uppercase tracking-widest font-bold">Verified</span>
            <ShieldCheck size={16} className="text-emerald-800" />
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-emerald-800">{farmerProfile.verifiedCount}</div>
            <div className="text-xs text-slate-500 mt-1">Vet Endorsed</div>
          </div>
        </div>

        {/* Milk Yield Today - Blue theme */}
        <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-200/60 shadow-sm text-left flex flex-col justify-between aspect-[1.4/1]">
          <div className="flex justify-between items-center text-blue-600">
            <span className="font-mono text-xs uppercase tracking-widest font-bold">Milk Yield</span>
            <Droplets size={16} />
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-blue-600">{farmerProfile.milkToday}</div>
            <div className="text-xs text-blue-500 mt-1 font-semibold">Today's collection</div>
          </div>
        </div>

        {/* Health Alerts - Orange theme */}
        <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-200/60 shadow-sm text-left flex flex-col justify-between aspect-[1.4/1]">
          <div className="flex justify-between items-center text-orange-600">
            <span className="font-mono text-xs uppercase tracking-widest font-bold">Alerts</span>
            <AlertCircle size={16} className="animate-pulse" />
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-orange-600">{farmerProfile.healthAlerts}</div>
            <div className="text-xs text-orange-600 mt-1 font-semibold">Action Required</div>
          </div>
        </div>

        {/* Points - Purple theme */}
        <div className="bg-purple-50/50 p-5 rounded-2xl border border-purple-200/60 shadow-sm text-left flex flex-col justify-between aspect-[1.4/1] col-span-2 lg:col-span-1">
          <div className="flex justify-between items-center text-purple-600">
            <span className="font-mono text-xs uppercase tracking-widest font-bold">Pashu Points</span>
            <Award size={16} />
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-purple-600">{farmerProfile.points}</div>
            <div className="text-xs text-purple-500 mt-1 font-semibold">Streak: {farmerProfile.streak} Days</div>
          </div>
        </div>

      </div>

      {/* 3. Quick Touch Actions */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm text-left">
        <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-4">
          Quick Collective Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => setCurrentView('register')}
            className="p-4 rounded-2xl bg-emerald-800 hover:bg-emerald-950 text-white font-display text-sm font-bold shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            <span>Add New Animal</span>
          </button>
          
          <button 
            onClick={() => alert('Update milk records simulation')}
            className="p-4 rounded-2xl bg-stone-50 border border-stone-200 hover:bg-stone-100 text-slate-800 font-display text-sm font-bold flex items-center justify-center gap-2"
          >
            <Droplets size={18} className="text-blue-600" />
            <span>Update Milk Data</span>
          </button>

          <button 
            onClick={() => alert('Vet visit request submitted')}
            className="p-4 rounded-2xl bg-stone-50 border border-stone-200 hover:bg-stone-100 text-slate-800 font-display text-sm font-bold flex items-center justify-center gap-2"
          >
            <Calendar size={18} className="text-emerald-800" />
            <span>Request Vet Visit</span>
          </button>

          <button 
            onClick={() => alert('Upload diagnostic record simulation')}
            className="p-4 rounded-2xl bg-stone-50 border border-stone-200 hover:bg-stone-100 text-slate-800 font-display text-sm font-bold flex items-center justify-center gap-2"
          >
            <FileText size={18} className="text-purple-600" />
            <span>Upload Record</span>
          </button>
        </div>
      </div>

      {/* 4. Grid of Animals & Side Tasks/Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Cattle list cards */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between text-left">
            <div>
              <h2 className="text-2xl font-display font-bold text-slate-900">My Animal Twins</h2>
              <p className="text-slate-500 text-xs mt-0.5 font-semibold uppercase tracking-wider">Telemetry synced with Chimertech collars</p>
            </div>
            <button 
              onClick={() => setCurrentView('twin')}
              className="text-xs font-mono font-bold text-emerald-800 hover:underline"
            >
              See Detailed Twins &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cattleList.map((cow) => {
              const isAlert = cow.healthStatus !== 'Healthy';
              return (
                <div 
                  key={cow.id}
                  onClick={() => handleAnimalSelect(cow.id)}
                  className={`bg-white border hover:border-emerald-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 text-left flex flex-col justify-between cursor-pointer border-stone-200`}
                >
                  <div className="p-4 flex gap-4">
                    {/* Animal Photo */}
                    <img 
                      src={cow.image} 
                      alt={cow.name} 
                      className="w-20 h-20 rounded-2xl object-cover border border-stone-200 shrink-0" 
                    />
                    
                    {/* Animal core details */}
                    <div className="space-y-1 overflow-hidden">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-bold text-slate-900 text-lg leading-none">{cow.name}</span>
                        {cow.vetVerified && (
                          <ShieldCheck size={16} className="text-emerald-800 shrink-0" title="Vet Verified" />
                        )}
                      </div>
                      <div className="text-xs text-slate-500 font-semibold">{cow.breed} • {cow.age}</div>
                      <div className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-wider">{cow.id}</div>
                    </div>
                  </div>

                  {/* Status Strip & Milk Yield details */}
                  <div className="px-4 py-3 bg-stone-50 border-t border-stone-200 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-blue-600 font-semibold">
                      <Droplets size={14} />
                      <span>{cow.milkToday} today</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold ${
                        isAlert 
                          ? 'bg-orange-50 border-orange-200 text-orange-600 animate-pulse'
                          : 'bg-emerald-800/10 border-emerald-800/20 text-emerald-800'
                      }`}>
                        {cow.healthStatus}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-stone-100 border border-stone-200 text-slate-700 text-[9px] font-bold">
                        {cow.fertilityStatus}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Due Checklist & Recent updates */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Due Tasks */}
          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm text-left space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-stone-200 pb-2">
              Due Tasks
            </h3>
            
            <div className="space-y-3">
              {dueTasks.map((task) => (
                <div key={task.id} className="flex gap-3 items-start text-sm">
                  <input type="checkbox" className="mt-1 rounded border-stone-300 text-emerald-800 focus:ring-emerald-800 shrink-0" />
                  <div className="space-y-0.5 leading-tight">
                    <div className="font-bold text-slate-900">{task.text}</div>
                    <div className="text-xs text-slate-500">{task.action}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activities */}
          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm text-left space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-stone-200 pb-2">
              Recent Activity
            </h3>
            
            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div key={act.id} className="text-xs space-y-0.5 leading-tight">
                  <div className="font-semibold text-slate-800">{act.text}</div>
                  <div className="text-[10px] text-slate-400 font-medium font-mono">{act.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Rewards Summary */}
          <div className="bg-purple-50/40 p-5 rounded-3xl border border-purple-200/50 shadow-sm text-left space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold text-purple-600 uppercase tracking-widest">
                Rewards Progress
              </h3>
              <Sparkles size={16} className="text-purple-600" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-slate-800 font-bold text-lg">{rewardsData.points} Points</span>
                <span className="text-xs text-purple-600 font-bold">Level {farmerProfile.tier.split(' ')[0]}</span>
              </div>
              
              <div className="h-2 w-full bg-purple-200/40 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-purple-600 rounded-full" 
                  style={{ width: `${(rewardsData.points / rewardsData.nextTierPoints) * 100}%` }}
                />
              </div>

              <div className="flex justify-between text-[10px] text-slate-500 font-semibold font-mono">
                <span>Progress to Platinum</span>
                <span>{rewardsData.nextTierPoints} PTS</span>
              </div>
            </div>

            <button 
              onClick={() => setCurrentView('rewards')}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-800 text-white font-display text-xs font-bold text-center shadow-sm"
            >
              Go to Rewards Store
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
