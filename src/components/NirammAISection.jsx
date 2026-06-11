import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Cpu, Database, Thermometer, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function NirammAISection() {
  const [activeInput, setActiveInput] = useState(null);

  const inputs = [
    { id: 'milk', label: 'Milk Analytics', icon: '🥛', outputs: ['mastitis', 'yield'] },
    { id: 'feed', label: 'Feed Quality', icon: '🌾', outputs: ['yield', 'nutrition'] },
    { id: 'water', label: 'Water Quality', icon: '💧', outputs: ['health', 'yield'] },
    { id: 'air', label: 'Air/Weather Index', icon: '💨', outputs: ['stress', 'health'] },
    { id: 'breeding', label: 'Breeding Logs', icon: '🌸', outputs: ['fertility'] },
    { id: 'genomic', label: 'Genomic Sequence', icon: '🧬', outputs: ['fertility', 'nutrition'] }
  ];

  const outputs = [
    { id: 'mastitis', label: 'Mastitis Prediction', icon: '🛡️' },
    { id: 'yield', label: 'Yield Forecasting', icon: '📈' },
    { id: 'health', label: 'Disease Risk Alert', icon: '⚠️' },
    { id: 'fertility', label: 'Optimal Insemination Time', icon: '📅' },
    { id: 'stress', label: 'Heat Stress Assessment', icon: '🌡️' },
    { id: 'nutrition', label: 'Feed Adjustments', icon: '⚖️' }
  ];

  // Check if a connection path should glow
  const isPathActive = (inputId, outputId) => {
    if (activeInput === null) return true; // all active by default
    const inputObj = inputs.find(i => i.id === activeInput);
    return inputObj ? inputObj.id === inputId && inputObj.outputs.includes(outputId) : false;
  };

  const getInsightText = () => {
    switch(activeInput) {
      case 'milk': return 'NIRAMM correlates daily yield dips with somatic cell count peaks to flag subclinical mastitis 4 days before visible symptoms.';
      case 'feed': return 'Correlates dry matter intake records with milk fat percent to optimize daily TMR feed energy rations.';
      case 'water': return 'Integrates real-time TDS and water flow data to prevent digestive stress and maintain high lactation levels.';
      case 'air': return 'Monitors THI (Temperature Humidity Index) inside the barn. Deploys misting fans automatically if THI hits 78.';
      case 'breeding': return 'Synthesizes past calving logs, activity levels, and progesterone indicators to verify the exact 12-hour insemination slot.';
      case 'genomic': return 'Matches bovine DNA profiles with active production data to isolate elite heifers for semen-sexed breeding lines.';
      default: return 'Click any Input Node on the left to trace how NIRAMM AI neural engines process parameters into predictive dairy actions.';
    }
  };

  return (
    <section id="niramm-section" className="py-24 bg-stone-50 text-slate-900 relative overflow-hidden border-b border-stone-200">
      {/* Space Hex Grid Overlay */}
      <div className="absolute inset-0 bg-hex-grid opacity-5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/10 border border-emerald-800/20 text-emerald-800 text-xs font-mono font-semibold uppercase mb-3">
            <Cpu size={12} />
            <span>NIRAMM AI NEURAL CORE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4 text-slate-900">
            NIRAMM AI – The Brain Behind the Twin
          </h2>
          <p className="text-slate-700 font-body max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Every biometric signal, weather log, and milking record flows through NIRAMM's neural engines to generate automated, veterinary-grade dairy insights.
          </p>
        </div>

        {/* Node Graph Component */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-stone-200 shadow-sm p-6 sm:p-12 rounded-3xl mb-16 relative">
          
          {/* Inputs (Left) */}
          <div className="lg:col-span-3 flex flex-col gap-4 z-10">
            <div className="text-xs font-mono font-bold text-slate-500 mb-2 uppercase tracking-widest text-center lg:text-left">
              Cattle & Barn Inputs
            </div>
            {inputs.map((inp) => (
              <button
                key={inp.id}
                onClick={() => setActiveInput(activeInput === inp.id ? null : inp.id)}
                className={`w-full p-4 rounded-2xl flex items-center gap-3 border transition-all duration-300 text-left ${
                  activeInput === inp.id
                    ? 'bg-emerald-800 border-emerald-800 text-white shadow-sm translate-x-2'
                    : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-slate-800 hover:text-slate-950'
                }`}
              >
                <span className="text-xl">{inp.icon}</span>
                <span className="font-display font-medium text-sm">{inp.label}</span>
              </button>
            ))}
          </div>

          {/* Central Brain Core (Center) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] relative">
            
            {/* SVG Lines Connector overlay */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-0">
              {inputs.map((inp, iIdx) => {
                const startY = 60 + iIdx * 56;
                return outputs.map((out, oIdx) => {
                  const endY = 60 + oIdx * 56;
                  const active = isPathActive(inp.id, out.id);
                  return (
                    <path
                      key={`${inp.id}-${out.id}`}
                      d={`M 130,${startY} C 200,${startY} 200,190 250,190 M 250,190 C 300,190 300,${endY} 370,${endY}`}
                      fill="none"
                      stroke={active ? (activeInput ? '#065f46' : 'rgba(6, 95, 70, 0.15)') : 'rgba(0,0,0,0.02)'}
                      strokeWidth={active ? 2.5 : 1}
                      className={active ? 'data-flow-line' : ''}
                      style={{
                        animationDuration: '2.5s',
                        strokeDasharray: '6',
                      }}
                    />
                  );
                });
              })}
            </svg>

            {/* Neural Brain Icon Container */}
            <div className="relative w-36 h-36 flex items-center justify-center bg-stone-50 border border-stone-200 rounded-full shadow-sm z-10">
              <motion.div 
                animate={activeInput ? { scale: [1, 1.12, 1] } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-24 h-24 rounded-full bg-emerald-800 flex items-center justify-center text-white relative z-10"
              >
                <Brain size={44} className="text-white" />
              </motion.div>
            </div>
            
            <div className="mt-6 font-mono text-xs text-emerald-800 uppercase tracking-widest text-center px-4 z-10 font-bold">
              {activeInput ? `PROCESSING: ${activeInput.toUpperCase()}_ARRAY` : 'NEURAL ROUTER STATUS: WAITING'}
            </div>
          </div>

          {/* Outputs (Right) */}
          <div className="lg:col-span-3 flex flex-col gap-4 z-10">
            <div className="text-xs font-mono font-bold text-slate-500 mb-2 uppercase tracking-widest text-center lg:text-left">
              Real-Time Output Signals
            </div>
            {outputs.map((out) => {
              const active = activeInput === null || inputs.find(i => i.id === activeInput)?.outputs.includes(out.id);
              return (
                <div
                  key={out.id}
                  className={`p-4 rounded-2xl flex items-center justify-between border transition-all duration-300 ${
                    active
                      ? 'bg-emerald-800/5 border-emerald-800/30 text-slate-900 shadow-sm'
                      : 'bg-stone-50 border-stone-200 opacity-40 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{out.icon}</span>
                    <span className="font-display font-medium text-sm">{out.label}</span>
                  </div>
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-800"></span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive Recommendation Box */}
          <div className="col-span-1 lg:col-span-12 mt-6 p-5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center gap-4 text-left z-10">
            <div className="w-10 h-10 rounded-xl bg-emerald-800/10 border border-emerald-800/20 text-emerald-800 flex items-center justify-center shrink-0">
              <Brain size={20} />
            </div>
            <div className="text-sm font-body text-slate-800">
              <strong className="text-emerald-800">Trace Detail:</strong> {getInsightText()}
            </div>
          </div>

        </div>

        {/* Chimertech IoT Integration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm text-left relative overflow-hidden group hover:border-emerald-800/30 transition-all duration-300">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-amber-800 text-xs font-mono tracking-wider w-fit mb-6">
              INTEGRATION
            </div>
            <h3 className="text-xl font-display font-semibold mb-3 text-slate-900">
              Quadmastest Integration
            </h3>
            <p className="text-sm text-slate-700 font-body leading-relaxed mb-6">
              Automated somatic cell counters monitor milk directly from the milking claw, alerting the platform immediately if risk parameters for mastitis crosses threshold values.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-800">
              <CheckCircle2 size={14} /> Telemetry Online
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm text-left relative overflow-hidden group hover:border-emerald-800/30 transition-all duration-300">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-emerald-800 text-xs font-mono tracking-wider w-fit mb-6 font-semibold">
              BIOMETRIC HARDWARE
            </div>
            <h3 className="text-xl font-display font-semibold mb-3 text-slate-900">
              NIRAMM Biometric Sensors
            </h3>
            <p className="text-sm text-slate-700 font-body leading-relaxed mb-6">
              Smart IoT neck collars and ear tags log ambient temperatures, movement steps, chewing rate, rumination minutes, and respiratory rates every 15 seconds.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-800">
              <CheckCircle2 size={14} /> Collar Sync 99.8%
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
