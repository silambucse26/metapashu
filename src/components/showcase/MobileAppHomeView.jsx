import React, { useState } from 'react';
import { 
  Bell, 
  ShieldCheck, 
  Plus, 
  Droplets, 
  Phone, 
  Award,
  Home,
  Menu,
  Activity,
  UserCheck,
  ChevronRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { farmerProfile, cattleList } from '../../data/mockShowcaseData';

export default function MobileAppHomeView() {
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);

  const cow = cattleList[activeCarouselIndex];

  const handleNext = () => {
    setActiveCarouselIndex((prev) => (prev === cattleList.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col items-center justify-center py-6 animate-in fade-in duration-300">
      
      {/* 1. Realistic Smartphone Device Frame Container */}
      <div className="relative w-80 h-[580px] bg-stone-900 rounded-[40px] border-8 border-stone-800 shadow-2xl overflow-hidden flex flex-col justify-between text-left select-none">
        
        {/* Device Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-5 bg-stone-900 rounded-b-2xl z-40 flex items-center justify-center">
          <div className="w-16 h-1 bg-stone-850 rounded-full"></div>
        </div>

        {/* Mobile Viewport Screen */}
        <div className="flex-grow bg-[#FAF9F5] pt-6 overflow-y-auto no-scrollbar flex flex-col justify-between">
          
          {/* Main App Content Scroll Container */}
          <div className="p-4 space-y-5 flex-grow">
            
            {/* Top mobile bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
                  MP
                </div>
                <span className="font-display font-bold text-sm text-slate-900">MetaPashu</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1.5 rounded-full bg-white border border-stone-200 text-slate-700">
                  <Bell size={14} />
                </button>
              </div>
            </div>

            {/* Greeting card */}
            <div className="flex items-center justify-between bg-white border border-stone-200 rounded-2xl p-3 shadow-sm">
              <div className="text-left">
                <div className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">MEMBER WALLET</div>
                <h4 className="font-display font-bold text-slate-900 text-base leading-none mt-0.5">
                  Namaste, Ramesh Ji
                </h4>
                <div className="flex items-center gap-1 text-[9px] font-mono font-bold text-emerald-800 mt-1">
                  <ShieldCheck size={10} /> Verified Dairy Owner
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-lg">
                👨🏽
              </div>
            </div>

            {/* Quick Summary Cards (Compact 2x2 Grid) */}
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
              
              <div className="bg-white border border-stone-200 p-3 rounded-xl shadow-sm text-left">
                <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">My Herd</span>
                <div className="text-lg font-display font-bold text-slate-900 mt-0.5">{farmerProfile.animalsCount} Cattle</div>
              </div>

              <div className="bg-blue-50/50 border border-blue-200/50 p-3 rounded-xl shadow-sm text-left">
                <span className="text-[10px] text-blue-500 font-mono font-bold uppercase">Milk Today</span>
                <div className="text-lg font-display font-bold text-blue-600 mt-0.5">{farmerProfile.milkToday}</div>
              </div>

              <div className="bg-orange-50/50 border border-orange-200/50 p-3 rounded-xl shadow-sm text-left">
                <span className="text-[10px] text-orange-500 font-mono font-bold uppercase">Alerts</span>
                <div className="text-lg font-display font-bold text-orange-600 mt-0.5">{farmerProfile.healthAlerts} Active</div>
              </div>

              <div className="bg-purple-50/50 border border-purple-200/50 p-3 rounded-xl shadow-sm text-left">
                <span className="text-[10px] text-purple-500 font-mono font-bold uppercase">Points</span>
                <div className="text-lg font-display font-bold text-purple-600 mt-0.5">{farmerProfile.points} PTS</div>
              </div>

            </div>

            {/* Touch Action Grid */}
            <div className="space-y-2 text-left">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Quick Actions</span>
              
              <div className="grid grid-cols-4 gap-2 text-[10px] font-bold text-slate-800 text-center">
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-sm">
                    <Plus size={16} />
                  </div>
                  <span>Add Pashu</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-blue-600 flex items-center justify-center shadow-sm">
                    <Droplets size={16} />
                  </div>
                  <span>Log Milk</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-emerald-800 flex items-center justify-center shadow-sm">
                    <Phone size={16} />
                  </div>
                  <span>Call Vet</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-purple-600 flex items-center justify-center shadow-sm">
                    <Award size={16} />
                  </div>
                  <span>Rewards</span>
                </div>
              </div>
            </div>

            {/* Animal Carousel Card (Interactive) */}
            <div className="space-y-2 text-left">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Active Twins</span>
                <button onClick={handleNext} className="text-[10px] font-bold text-emerald-800 font-mono">Next Cattle &rarr;</button>
              </div>

              <div className="bg-white border border-stone-200 shadow-sm rounded-2xl p-3 flex gap-3 items-center">
                <img 
                  src={cow.image} 
                  alt={cow.name} 
                  className="w-14 h-14 rounded-xl object-cover border border-stone-200 shrink-0" 
                />
                
                <div className="overflow-hidden space-y-0.5 leading-tight flex-grow text-xs font-semibold">
                  <div className="flex items-center gap-1">
                    <span className="font-display font-bold text-slate-900 text-sm">{cow.name}</span>
                    <ShieldCheck size={12} className="text-emerald-800" />
                  </div>
                  <div className="text-[10px] text-slate-500">{cow.breed}</div>
                  
                  <div className="flex gap-2 pt-1">
                    <span className="text-[9px] font-mono font-bold text-blue-600 bg-blue-50 px-1.5 rounded">
                      {cow.milkToday} Today
                    </span>
                    <span className="text-[9px] font-mono font-bold text-emerald-800 bg-emerald-855/5 px-1.5 rounded">
                      {cow.healthStatus}
                    </span>
                  </div>
                </div>

                <ChevronRight size={16} className="text-slate-400" />
              </div>
            </div>

          </div>

          {/* Simulated Mobile Bottom Nav Bar */}
          <div className="bg-white border-t border-stone-200 py-2.5 px-4 flex items-center justify-between text-slate-500 font-bold shrink-0 z-30">
            <div className="flex flex-col items-center gap-0.5 text-emerald-800 cursor-pointer">
              <Home size={16} />
              <span className="text-[8px] font-mono font-bold uppercase">Home</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 cursor-pointer">
              <Activity size={16} />
              <span className="text-[8px] font-mono font-bold uppercase">Twins</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 cursor-pointer">
              <Plus size={16} />
              <span className="text-[8px] font-mono font-bold uppercase">Registry</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 cursor-pointer">
              <Award size={16} />
              <span className="text-[8px] font-mono font-bold uppercase">Rewards</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 cursor-pointer">
              <Menu size={16} />
              <span className="text-[8px] font-mono font-bold uppercase">More</span>
            </div>
          </div>

        </div>

      </div>

      <p className="text-slate-500 text-xs mt-3 max-w-xs text-center leading-normal">
        Interactive mobile viewport preview of the farmer dashboard, showing primary green buttons, points badges, and touch-friendly actions.
      </p>

    </div>
  );
}
