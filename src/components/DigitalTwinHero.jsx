import React from 'react';
import { Activity } from 'lucide-react';

export default function DigitalTwinHero() {
  return (
    <div className="text-center pt-28 pb-10 max-w-4xl mx-auto px-6 relative z-10">
      
      {/* Page Eyebrow */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-800/5 border border-emerald-800/20 text-emerald-800 text-xs font-mono font-semibold uppercase mb-4 shadow-sm">
        <Activity size={12} />
        <span>CHIMERTECH IOT DIRECT STREAM</span>
      </div>

      {/* Main title */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-4 tracking-tight leading-tight">
        Interactive Cattle <span className="text-emerald-800">Digital Twins</span>
      </h1>

      {/* Description */}
      <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-body max-w-2xl mx-auto">
        Monitor individual cow telemetry, genomic lineages, and veterinary endorsement certifications. Drag-rotate the 3D hologram stage below to inspect diagnostic hotspots.
      </p>

    </div>
  );
}
