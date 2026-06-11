import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, ArrowRight } from 'lucide-react';

export default function AIInsightCard({ activeCattle }) {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    const fullText = activeCattle.aiInsight;
    
    // Typewriter interval
    const intervalId = setInterval(() => {
      setDisplayedText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) {
        clearInterval(intervalId);
      }
    }, 12); // fast typewriter for responsiveness

    return () => clearInterval(intervalId);
  }, [activeCattle.aiInsight]);

  return (
    <div className="bg-white border border-stone-200 shadow-sm p-6 sm:p-8 rounded-3xl text-left relative overflow-hidden">

      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-3 border-b border-stone-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-800/10 border border-emerald-800/20 text-emerald-800 flex items-center justify-center">
            <Brain size={16} />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-1.5">
              NIRAMM AI Diagnostics
            </h3>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold">
              Automated Cattle Report
            </span>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-stone-50 border border-stone-200 text-xs font-mono font-semibold text-slate-600 flex items-center gap-1">
          <Sparkles size={10} className="text-amber-700" />
          <span>Real-time Sync Active</span>
        </span>
      </div>

      {/* Clean text block */}
      <div className="font-body text-sm leading-relaxed text-slate-800 min-h-[50px] bg-stone-50 p-4 rounded-2xl border border-stone-200">
        <span>{displayedText}</span>
        <span className="inline-block w-1.5 h-3.5 ml-1 bg-emerald-800 animate-pulse"></span>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-500 font-semibold">
        <span>POWERED BY CHIMERTECH IOT HARDWARE // QUADMASTEST</span>
        <span className="flex items-center gap-1 hover:text-emerald-950 cursor-pointer font-bold text-emerald-800">
          Open Telemetry Logs <ArrowRight size={10} />
        </span>
      </div>

    </div>
  );
}
