import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart2, Activity, Zap, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function CattleAnalyticsDashboard({ activeCattle }) {
  // Let's create mock weekly milk data specific to the cow to update dynamically!
  const getMilkTrendData = () => {
    switch (activeCattle.id) {
      case 1: return [18.2, 19.5, 19.1, 18.6, 19.0, 18.2, 18.6];
      case 2: return [16.0, 16.5, 17.0, 16.2, 16.8, 16.1, 16.4];
      case 3: return [15.2, 15.0, 14.8, 15.3, 14.9, 15.1, 14.9];
      case 4: return [14.0, 13.8, 14.2, 13.9, 13.5, 14.1, 13.8];
      default: return [12.5, 12.9, 13.0, 12.8, 13.2, 12.6, 12.8];
    }
  };

  const trendData = getMilkTrendData();
  const maxVal = Math.max(...trendData) * 1.1;
  const minVal = Math.min(...trendData) * 0.9;
  
  // Calculate SVG line points: width=400, height=120
  const points = trendData.map((val, idx) => {
    const x = (idx / (trendData.length - 1)) * 380 + 10;
    const y = 110 - ((val - minVal) / (maxVal - minVal)) * 90;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-full text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 1. Milk Production Curve (Left) */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-white border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
                Yield Telemetry
              </div>
              <h3 className="text-lg font-display font-semibold text-slate-900 mt-0.5">
                Milk Production Trend (Past 7 Days)
              </h3>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-800/10 border border-emerald-800/20 text-emerald-800 text-xs font-semibold">
              <TrendingUp size={14} />
              <span>Stable Flow</span>
            </div>
          </div>

          {/* SVG Line Chart */}
          <div className="relative w-full h-32 bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden flex items-end">
            <svg className="w-full h-full" viewBox="0 0 400 120">
              {/* Grid Lines */}
              <line x1="0" y1="20" x2="400" y2="20" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
              <line x1="0" y1="65" x2="400" y2="65" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
              <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />

              {/* Gradient Fill under Curve */}
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#065f46" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#065f46" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d={`M 10,110 L ${points} L 390,110 Z`}
                fill="url(#chart-grad)"
              />

              {/* Stroke Curve line */}
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                d={`M ${points}`}
                fill="none"
                stroke="#065f46"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Data Marker Dots */}
              {trendData.map((val, idx) => {
                const x = (idx / (trendData.length - 1)) * 380 + 10;
                const y = 110 - ((val - minVal) / (maxVal - minVal)) * 90;
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r="3.5"
                    className="fill-white stroke-emerald-800 stroke-[2] cursor-pointer hover:r-5 transition-all"
                    title={`${val} L`}
                  />
                );
              })}
            </svg>

            {/* Float values under coordinates */}
            <div className="absolute top-2 left-3 font-mono text-xs text-slate-500 font-bold">
              Peak: {Math.max(...trendData)}L
            </div>
            <div className="absolute bottom-2 left-3 font-mono text-xs text-slate-500 font-bold">
              Low: {Math.min(...trendData)}L
            </div>
          </div>

          {/* Days Indicator row */}
          <div className="flex justify-between px-3 mt-3 font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Today</span>
          </div>
        </div>

        {/* 2. Herd Efficiency & Key Indicators (Right) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Feed Efficiency Card */}
          <div className="p-5 rounded-3xl bg-white border border-stone-200 shadow-sm text-left flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <Zap size={18} className="text-amber-700" />
              <span className="font-mono text-xs uppercase tracking-wider font-semibold">Metabolism</span>
            </div>
            <div className="my-3">
              <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                Feed Conversion Efficiency
              </div>
              <div className="font-display font-bold text-xl text-slate-900 mt-0.5">
                {activeCattle.id === 1 ? '1.62 FCE' : activeCattle.id === 4 ? '1.38 FCE' : '1.50 FCE'}
              </div>
            </div>
            <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-800 rounded-full" 
                style={{ width: activeCattle.id === 1 ? '82%' : activeCattle.id === 4 ? '68%' : '75%' }}
              />
            </div>
            <span className="text-xs text-slate-600 font-body mt-2.5 font-semibold">
              Ideal threshold: 1.40 - 1.70 ratio
            </span>
          </div>

          {/* Vaccine compliance donut indicator */}
          <div className="p-5 rounded-3xl bg-white border border-stone-200 shadow-sm text-left flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <CheckCircle2 size={18} className="text-emerald-800" />
              <span className="font-mono text-xs uppercase tracking-wider font-semibold">Compliance</span>
            </div>
            <div className="my-2 flex items-center justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Vaccination Record
                </div>
                <div className="font-display font-bold text-xl text-slate-900 mt-0.5">
                  {activeCattle.id === 4 ? '91%' : '100%'}
                </div>
                <div className="text-xs text-slate-600 font-body mt-1 font-semibold">
                  {activeCattle.id === 4 ? 'FMD vaccine due soon' : 'All parameters checked'}
                </div>
              </div>

              {/* Small SVG circle representation */}
              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="14" fill="none" stroke="#f5f5f2" strokeWidth="2.5" />
                  <circle cx="16" cy="16" r="14" fill="none" stroke="#065f46" strokeWidth="2.5" 
                    strokeDasharray={activeCattle.id === 4 ? "80 100" : "100 100"} 
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* ROI Farm Productivity Card */}
          <div className="sm:col-span-2 p-5 rounded-3xl bg-white border border-stone-200 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-800/10 text-emerald-800 flex items-center justify-center shrink-0">
                <BarChart2 size={20} />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Forecasted Farm ROI Lift
                </div>
                <h4 className="font-display font-bold text-slate-900 text-base mt-0.5">
                  +18.5% Herd Productivity Boost
                </h4>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-800 text-white font-mono font-bold text-xs">
              GOLD
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
