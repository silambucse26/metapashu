import React from 'react';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';

export default function CTASection({ setCurrentPage }) {
  return (
    <section className="py-24 bg-stone-50 relative overflow-hidden border-t border-stone-200">
      
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        
        {/* Promotion Badge */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-800/5 border border-emerald-800/20 text-emerald-800 text-xs font-mono font-semibold uppercase mb-8 shadow-sm">
          <Sparkles size={12} />
          <span>FREE FOR YOUR FIRST 3 CATTLE</span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight">
          Turn Every Cattle Into a <span className="text-emerald-800">Digital Twin</span>.
        </h2>

        {/* Subtext */}
        <p className="text-lg text-slate-700 leading-relaxed font-body max-w-xl mx-auto mb-10">
          Join over 5,200+ progressive farmers and veterinarians building smarter, healthier, and higher-yielding herds with MetaPashu.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage('twin')}
            className="w-full sm:w-auto px-8 py-4 rounded-full font-display text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-950 shadow-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <span>Start Now</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => alert('Consultation Scheduler Coming Soon!')}
            className="w-full sm:w-auto px-7 py-4 rounded-full font-display text-sm font-semibold text-slate-700 hover:text-slate-900 border border-stone-200 bg-white hover:bg-stone-50 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Calendar size={15} />
            <span>Book a Demo</span>
          </button>
        </div>

        {/* Footer Credit lines */}
        <div className="mt-16 pt-8 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-display font-bold text-slate-900">100%</div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mt-0.5">Secure Ledger</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-slate-900">Real-time</div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mt-0.5">IoT Alerts</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-slate-900">A2 / A1</div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mt-0.5">Genomic Profiles</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-slate-900">Zero-setup</div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mt-0.5">No Code Platform</div>
          </div>
        </div>

      </div>
    </section>
  );
}
