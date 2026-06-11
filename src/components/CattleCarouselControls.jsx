import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function CattleCarouselControls({ 
  cattleList, 
  activeIndex, 
  setActiveIndex 
}) {
  const handlePrev = () => {
    setActiveIndex((prevIdx) => (prevIdx === 0 ? cattleList.length - 1 : prevIdx - 1));
  };

  const handleNext = () => {
    setActiveIndex((prevIdx) => (prevIdx === cattleList.length - 1 ? 0 : prevIdx + 1));
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Arrows and Center indicators */}
      <div className="flex items-center justify-between w-full max-w-[450px]">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="p-3.5 rounded-full bg-white border border-stone-200 shadow-sm text-slate-800 hover:text-emerald-800 hover:border-emerald-800 hover:shadow-md hover:scale-105 active:scale-95 transition-all"
          title="Previous Cattle"
        >
          <ArrowLeft size={18} />
        </button>

        {/* Thumbnail Carousel indicators */}
        <div className="flex items-center gap-2.5">
          {cattleList.map((cow, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={cow.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative flex items-center justify-center w-10 h-10 rounded-xl font-mono text-xs font-bold border transition-all duration-300 ${
                  isSelected
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm scale-110'
                    : 'bg-white text-slate-700 border-stone-200 hover:border-slate-900 hover:text-slate-900 hover:scale-105'
                }`}
              >
                <span>{cow.name[0]}</span>
                
                {/* Micro notification dot for warnings */}
                {cow.disease === 'Monitor' && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-700 border-2 border-white animate-pulse"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="p-3.5 rounded-full bg-white border border-stone-200 shadow-sm text-slate-800 hover:text-emerald-800 hover:border-emerald-800 hover:shadow-md hover:scale-105 active:scale-95 transition-all"
          title="Next Cattle"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Label indicating current roster position */}
      <div className="font-mono text-xs text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
        <Sparkles size={11} className="text-emerald-800" />
        <span>SELECTING TWIN PROFILE: {cattleList[activeIndex].name.toUpperCase()} (ID: {cattleList[activeIndex].mpId})</span>
      </div>
    </div>
  );
}
