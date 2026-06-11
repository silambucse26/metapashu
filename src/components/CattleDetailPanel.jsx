import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Thermometer, Activity, Droplets, Award, Dna } from 'lucide-react';
import VetVerificationCard from './VetVerificationCard';

export default function CattleDetailPanel({ activeCattle }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  // Status color codes (organic and clean)
  const getBadgeColor = (status) => {
    const s = status.toLowerCase();
    if (s.includes('excellent') || s.includes('up to date') || s.includes('normal') || s.includes('safe') || s.includes('pregnant')) {
      return 'bg-emerald-800/10 border-emerald-800/25 text-emerald-800';
    }
    if (s.includes('expected') || s.includes('due') || s.includes('monitor') || s.includes('low risk') || s.includes('borderline') || s.includes('good') || s.includes('very good')) {
      return 'bg-amber-700/10 border-amber-700/25 text-amber-700';
    }
    return 'bg-red-700/10 border-red-700/25 text-red-700';
  };

  return (
    <div className="w-full text-slate-900">
      <motion.div
        key={activeCattle.id}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6"
      >
        {/* 1. Header block */}
        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex items-center justify-between gap-4">
          <div className="text-left">
            <span className="font-mono text-xs text-emerald-800 tracking-widest font-bold uppercase">
              {activeCattle.mpId}
            </span>
            <h2 className="text-3xl font-display font-bold text-slate-900 mt-1 flex items-center gap-2">
              {activeCattle.name}
              {activeCattle.vetVerified && (
                <span className="inline-flex items-center justify-center p-1 rounded-full bg-emerald-800/10 text-emerald-800 border border-emerald-800/20" title="Vet Verified">
                  <ShieldCheck size={18} />
                </span>
              )}
            </h2>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200 text-slate-800 text-xs font-medium font-body">
                Breed: {activeCattle.breed}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200 text-slate-800 text-xs font-medium font-body">
                Age: {activeCattle.age}
              </span>
            </div>
          </div>

          {/* Trust Score circular progress */}
          <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-stone-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-800"
                strokeDasharray={`${activeCattle.trustScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-display font-bold text-sm text-slate-900">{activeCattle.trustScore}</span>
              <span className="text-[8px] font-mono uppercase text-slate-400 tracking-wider font-semibold">TRUST</span>
            </div>
          </div>
        </motion.div>

        {/* 2. Score bars */}
        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-col gap-4 text-left">
          <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
            Index Ratings
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1 text-slate-800">
              <span>Performance Quotient</span>
              <span className="text-emerald-800 font-bold">{activeCattle.performanceScore}/100</span>
            </div>
            <div className="h-2.5 w-full bg-stone-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${activeCattle.performanceScore}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-emerald-800"
              />
            </div>
          </div>
        </motion.div>

        {/* 3. Core Vitals Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 gap-4">
          
          <div className="bg-white p-4 rounded-2xl border border-stone-200 text-left flex flex-col justify-between aspect-[1.3/1] shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <Heart size={16} className="text-emerald-800" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Cardiac</span>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-slate-900 mt-2">{activeCattle.heartRate}</div>
              <div className="text-xs font-body text-slate-500">Normal Vitals</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 text-left flex flex-col justify-between aspect-[1.3/1] shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <Thermometer size={16} className="text-emerald-800" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Temp</span>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-slate-900 mt-2">{activeCattle.bodyTemp}</div>
              <div className="text-xs font-body text-slate-500">Normal Range</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 text-left flex flex-col justify-between aspect-[1.3/1] col-span-2 md:col-span-1 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <Activity size={16} className="text-emerald-800" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Motion</span>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-slate-900 mt-2">{activeCattle.activityLevel}</div>
              <div className="text-xs font-body text-slate-500">Rumination Score</div>
            </div>
          </div>

        </motion.div>

        {/* 4. Production Metrics Card */}
        <motion.div variants={itemVariants} className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm text-left grid grid-cols-2 gap-4">
          <div className="border-r border-stone-200 pr-4">
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono uppercase tracking-widest mb-2 font-semibold">
              <Droplets size={14} className="text-emerald-800" />
              <span>Yield Today</span>
            </div>
            <div className="font-display font-bold text-2xl text-slate-900">{activeCattle.milkToday}</div>
            <div className="text-xs font-body text-slate-500 mt-0.5">Updated 2h ago</div>
          </div>
          <div className="pl-4">
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono uppercase tracking-widest mb-2 font-semibold">
              <Award size={14} className="text-emerald-800" />
              <span>Lactation Vol</span>
            </div>
            <div className="font-display font-bold text-2xl text-slate-900">{activeCattle.totalLactation}</div>
            <div className="text-xs font-body text-slate-500 mt-0.5">Current Season</div>
          </div>
        </motion.div>

        {/* 5. Health status tags */}
        <motion.div variants={itemVariants} className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm text-left flex flex-col gap-3">
          <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-1">
            Platform Health Diagnostics
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="text-xs font-body text-slate-700 font-semibold">Udder Health</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getBadgeColor(activeCattle.udder)}`}>
                {activeCattle.udder}
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="text-xs font-body text-slate-700 font-semibold">Reproduction</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getBadgeColor(activeCattle.fertility)}`}>
                {activeCattle.fertility}
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="text-xs font-body text-slate-700 font-semibold">Deworming / Vax</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getBadgeColor(activeCattle.vaccination)}`}>
                {activeCattle.vaccination}
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="text-xs font-body text-slate-700 font-semibold">Disease Logs</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getBadgeColor(activeCattle.disease)}`}>
                {activeCattle.disease}
              </span>
            </div>
          </div>

          <div className="mt-2 p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center gap-3">
            <Dna size={16} className="text-emerald-800" />
            <div className="text-xs font-body leading-tight">
              <span className="text-slate-400 block font-mono text-[9px] uppercase tracking-wider font-semibold">Genomic Sequencing</span>
              <span className="font-bold text-slate-800">{activeCattle.genomic}</span>
            </div>
          </div>
        </motion.div>

        {/* 6. Veterinarian endorsement signature card */}
        <motion.div variants={itemVariants}>
          <VetVerificationCard activeCattle={activeCattle} />
        </motion.div>

      </motion.div>
    </div>
  );
}
