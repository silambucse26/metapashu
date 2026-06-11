import React, { useState } from 'react';
import { 
  ShieldCheck, 
  QrCode, 
  Calendar, 
  Award, 
  Activity, 
  FileText, 
  Dna, 
  HelpCircle,
  TrendingUp,
  Droplets,
  Heart
} from 'lucide-react';
import { cattleList } from '../../data/mockShowcaseData';

export default function AnimalTwinProfileView({ activeAnimalId }) {
  const [activeTab, setActiveTab] = useState('Overview');

  // Find selected cow or fallback to Gauri
  const cow = cattleList.find(c => c.id === activeAnimalId) || cattleList[0];

  const tabs = [
    'Overview', 
    'Milk & Health', 
    'Reproduction', 
    'Records', 
    'Genetics & Lineage', 
    'IoT & Labs', 
    'Documents'
  ];

  // Helper for status classes
  const getBadgeClass = (status) => {
    const s = status.toLowerCase();
    if (s.includes('healthy') || s.includes('verified') || s.includes('pregnant')) {
      return 'bg-emerald-800/10 border-emerald-800/20 text-emerald-800';
    }
    return 'bg-amber-700/10 border-amber-700/20 text-amber-700';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 text-left">
      
      {/* 1. Animal Twin Hero Section */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start gap-8">
        
        {/* Left Side details */}
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left w-full">
          <img 
            src={cow.image} 
            alt={cow.name} 
            className="w-32 h-32 sm:w-36 sm:h-36 rounded-3xl object-cover border border-stone-200 shadow-sm shrink-0"
          />
          
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="font-mono text-xs text-emerald-800 font-bold uppercase tracking-wide">
                {cow.id}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getBadgeClass(cow.healthStatus)}`}>
                {cow.healthStatus}
              </span>
              {cow.vetVerified && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-800/10 text-emerald-800 border border-emerald-800/20 text-[10px] font-bold">
                  <ShieldCheck size={10} /> Vet Verified
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
              {cow.name}
            </h1>
            
            <p className="text-slate-600 text-sm font-semibold">
              Breed: {cow.breed} • Age: {cow.age}
            </p>

            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-slate-500 font-mono font-bold">
              <span>Sync Check: {cow.vetCheckDate}</span>
              <span>•</span>
              <span>COLLAR_UID: CHIMER_G3_{cow.id.split('-')[2]}</span>
            </div>
          </div>
        </div>

        {/* Right Side QR, Trust & Performance Quotient */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-6 w-full md:w-auto md:shrink-0 justify-around md:justify-end border-t md:border-t-0 pt-6 md:pt-0 border-stone-100">
          
          {/* Circular Trust Score */}
          <div className="flex flex-col items-center">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="#f1f1ee" strokeWidth="3" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="#065f46" strokeWidth="3" 
                  strokeDasharray={`${cow.trustScore} 100`} 
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-sm font-display font-bold text-slate-900">{cow.trustScore}</div>
                <div className="text-[7px] font-mono font-bold text-slate-400 uppercase">Trust</div>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-500 mt-1 uppercase tracking-wider">Pashu Trust</span>
          </div>

          {/* Circular Performance Score */}
          <div className="flex flex-col items-center">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="#f1f1ee" strokeWidth="3" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="#10b981" strokeWidth="3" 
                  strokeDasharray={`${cow.performanceScore} 100`} 
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-sm font-display font-bold text-slate-900">{cow.performanceScore}</div>
                <div className="text-[7px] font-mono font-bold text-slate-400 uppercase">Perf</div>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-500 mt-1 uppercase tracking-wider">Lactation Score</span>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center bg-stone-50 border border-stone-200 p-2.5 rounded-2xl">
            <QrCode size={44} className="text-slate-800" />
            <span className="text-[8px] font-mono font-bold text-slate-400 mt-1 uppercase tracking-wider">Scan Bio</span>
          </div>

        </div>

      </div>

      {/* 2. Top Metric Strip */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 text-center divide-y sm:divide-y-0 sm:divide-x divide-stone-200/80">
        
        <div className="pt-2 sm:pt-0">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Milk Today</div>
          <div className="text-lg font-display font-bold text-blue-600 mt-0.5">{cow.milkToday}</div>
        </div>
        
        <div className="pt-2 sm:pt-0">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Peak Yield</div>
          <div className="text-lg font-display font-bold text-blue-600 mt-0.5">{cow.peakYield}</div>
        </div>

        <div className="pt-2 sm:pt-0">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Lactation #</div>
          <div className="text-lg font-display font-bold text-slate-900 mt-0.5">{cow.lactationNumber}</div>
        </div>

        <div className="pt-2 sm:pt-0">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Days in Milk</div>
          <div className="text-lg font-display font-bold text-slate-900 mt-0.5">{cow.daysInMilk} Days</div>
        </div>

        <div className="pt-2 lg:pt-0">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Calving Date</div>
          <div className="text-sm font-display font-bold text-slate-800 mt-1">{cow.calvingDate}</div>
        </div>

        <div className="pt-2 lg:pt-0">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Next Heat</div>
          <div className="text-sm font-display font-bold text-slate-800 mt-1">{cow.nextHeatPrediction}</div>
        </div>

        <div className="pt-2 lg:pt-0">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Repro Status</div>
          <div className="text-sm font-display font-bold text-emerald-800 mt-1">{cow.reproductiveStatus}</div>
        </div>

      </div>

      {/* 3. Screen Tabs */}
      <div className="border-b border-stone-200 overflow-x-auto no-scrollbar flex gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-display text-sm font-bold pb-3 whitespace-nowrap transition-all border-b-2 ${
              activeTab === tab 
                ? 'border-emerald-800 text-emerald-800 font-bold' 
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 4. Tab Contents Showcase */}
      {activeTab === 'Overview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main overview Cards (Left, 8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Milk Performance Curve Chart */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-display font-bold text-slate-900">Milk Performance History</h3>
                  <p className="text-xs text-slate-500">Telemetry logs for past week lactation flow</p>
                </div>
                <div className="flex items-center gap-1 text-blue-600 text-xs font-bold font-mono">
                  <TrendingUp size={14} /> Peak: {cow.peakYield}
                </div>
              </div>

              {/* Simple Chart simulation */}
              <div className="relative w-full h-32 bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden flex items-end">
                <svg className="w-full h-full" viewBox="0 0 400 120">
                  <line x1="0" y1="20" x2="400" y2="20" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
                  <line x1="0" y1="65" x2="400" y2="65" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
                  <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
                  
                  {/* Dam yield curve path */}
                  <path 
                    d="M10,100 Q100,20 200,60 T390,40" 
                    fill="none" 
                    stroke="#2563eb" 
                    strokeWidth="2.5" 
                  />
                  
                  <circle cx="10" cy="100" r="3.5" className="fill-white stroke-blue-600 stroke-2" />
                  <circle cx="100" cy="38" r="3.5" className="fill-white stroke-blue-600 stroke-2" />
                  <circle cx="200" cy="60" r="3.5" className="fill-white stroke-blue-600 stroke-2" />
                  <circle cx="390" cy="40" r="3.5" className="fill-white stroke-blue-600 stroke-2" />
                </svg>
                <div className="absolute top-2 left-3 font-mono text-[9px] text-slate-400">Yield Scale: Litres (L)</div>
              </div>
            </div>

            {/* Diagnostics Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Udder Health */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Udder health</span>
                <div className="flex justify-between items-baseline mt-1">
                  <div className="text-xl font-display font-bold text-slate-900">Somatic Cells Log</div>
                  <span className="text-xs text-emerald-800 font-bold bg-emerald-800/10 px-2 py-0.5 rounded-full border border-emerald-800/20">Optimal</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">Mastitis threat index check indicates somatic cell score is extremely low (normal health).</p>
              </div>

              {/* Fertility timeline */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Fertility window</span>
                <div className="flex justify-between items-baseline mt-1">
                  <div className="text-xl font-display font-bold text-slate-900">{cow.fertilityStatus}</div>
                  <span className="text-xs text-amber-700 font-bold bg-amber-700/10 px-2 py-0.5 rounded-full border border-amber-700/20">3d countdown</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">Telemetry alerts expect active heat cycle. Schedule Gir bull semen AI in next 72 hours.</p>
              </div>

              {/* Genetic lineage */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <div className="flex items-center gap-1.5 text-slate-500 font-mono text-xs font-bold uppercase tracking-wider">
                  <Dna size={14} className="text-emerald-800" />
                  <span>Breed Genetics</span>
                </div>
                <div className="space-y-1 mt-2 text-xs font-semibold text-slate-700">
                  <div>Sire: <span className="text-slate-900 font-bold">{cow.lineage.sire}</span></div>
                  <div>Dam: <span className="text-slate-900 font-bold">{cow.lineage.dam}</span></div>
                </div>
              </div>

              {/* IoT Diagnostic check */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <div className="flex items-center gap-1.5 text-slate-500 font-mono text-xs font-bold uppercase tracking-wider">
                  <Activity size={14} className="text-emerald-800" />
                  <span>Rumination collar</span>
                </div>
                <div className="space-y-1 mt-2 text-xs font-semibold text-slate-700">
                  <div>Chewing rate: <span className="text-slate-900 font-bold">54 mins/hour</span></div>
                  <div>Active hours: <span className="text-slate-900 font-bold">7.2 h/day</span></div>
                </div>
              </div>

            </div>

          </div>

          {/* Sidebar Endorsements / Info (Right, 4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* AI Diagnoses Report Typewriter format */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
                <Activity size={18} className="text-emerald-800" />
                <h3 className="font-display font-bold text-sm text-slate-900">NIRAMM AI Report</h3>
              </div>
              
              <div className="bg-stone-50 border border-stone-200 p-4 rounded-2xl text-xs font-mono leading-relaxed text-slate-700 font-semibold">
                {cow.aiInsight}
              </div>
            </div>

            {/* Vet Inspector Check log */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
                <ShieldCheck size={18} className="text-emerald-800" />
                <h3 className="font-display font-bold text-sm text-slate-900">Vet Remarks</h3>
              </div>

              <div className="space-y-2 text-xs">
                <p className="italic text-slate-600 bg-stone-50 p-3 rounded-xl border border-stone-200">
                  "{cow.vetSummary}"
                </p>
                <div className="pt-2 flex justify-between items-baseline text-slate-700">
                  <span className="font-bold text-slate-900">{cow.vetDoctor}</span>
                  <span className="font-mono text-[10px] text-slate-400">{cow.vetCheckDate}</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-stone-200 text-center text-slate-500 font-display font-semibold">
          {activeTab} module data is simulated in this high-fidelity UI mockup.
        </div>
      )}

    </div>
  );
}
