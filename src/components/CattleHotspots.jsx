import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CattleHotspots({ activeCattle, activeHotspot, setActiveHotspot }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'bg-emerald-800 text-emerald-800';
      case 'good': return 'bg-emerald-800 text-emerald-800';
      case 'open': return 'bg-emerald-800 text-emerald-800';
      case 'pregnant': return 'bg-emerald-800 text-emerald-800';
      case 'monitor': return 'bg-amber-700 text-amber-700';
      case 'alert': return 'bg-amber-700 text-amber-700';
      case 'urgent': return 'bg-red-700 text-red-700';
      default: return 'bg-emerald-800 text-emerald-800';
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {activeCattle.bodyMarkers?.map((marker) => {
        const isSelected = activeHotspot === marker.id;
        const colorClass = getStatusColor(marker.status);

        return (
          <div
            key={marker.id}
            className="absolute pointer-events-auto cursor-pointer"
            style={{ 
              left: `${marker.position.x}%`, 
              top: `${marker.position.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            onClick={() => setActiveHotspot(isSelected ? null : marker.id)}
          >
            {/* Solid Center Dot */}
            <div className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow-md ${colorClass.split(' ')[0]} transition-all duration-300 ${
              isSelected ? 'scale-150 ring-2 ring-emerald-800/20' : 'hover:scale-125'
            }`} />

            {/* Hover/Select Callout Tooltip */}
            <AnimatePresence>
              {(isSelected) && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white border border-stone-200 rounded-xl p-3 w-40 text-left shadow-md z-30 pointer-events-none"
                >
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-semibold">
                    BIOMETRIC SPOT
                  </div>
                  <div className="text-xs font-display font-bold text-slate-900 mt-0.5">
                    {marker.label}
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${colorClass.split(' ')[0]}`}></span>
                    <span className="text-[10px] font-mono capitalize text-slate-700 font-semibold">{marker.status}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
