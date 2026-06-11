import React from 'react';
import { ShieldCheck, Calendar } from 'lucide-react';

export default function VetVerificationCard({ activeCattle }) {
  return (
    <div className="bg-white border border-stone-200 shadow-sm p-5 rounded-3xl text-left relative overflow-hidden">
      {/* Decorative Stamp Glow */}
      <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-emerald-800/10 border border-emerald-800/20 rounded-full flex items-center justify-center rotate-12">
        <ShieldCheck size={40} className="text-emerald-800/10" />
      </div>

      <div className="flex items-center justify-between mb-4 border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-emerald-800" />
          <h3 className="font-display font-bold text-sm text-slate-900">
            Veterinarian Verification
          </h3>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs text-slate-500 bg-stone-50 px-2 py-0.5 rounded-full border border-stone-200 font-semibold">
          <Calendar size={10} />
          <span>Checked: {activeCattle.vetCheckDate}</span>
        </div>
      </div>

      <p className="text-xs text-slate-700 leading-relaxed font-body mb-4 bg-stone-50 p-3 rounded-xl border border-stone-200">
        "{activeCattle.vetSummary}"
      </p>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
            Verified Inspector
          </div>
          <div className="text-xs font-semibold text-slate-800 mt-0.5">
            {activeCattle.vetDoctor}
          </div>
        </div>

        {/* Mock signature style text */}
        <div className="text-right font-semibold">
          <div className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-0.5">
            SIGN-OFF LEDGER
          </div>
          <div className="font-display italic text-emerald-800 text-sm tracking-wide select-none">
            {activeCattle.vetDoctor.split(',')[0]}
          </div>
        </div>
      </div>
    </div>
  );
}
