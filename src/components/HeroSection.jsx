import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import FrameVideoSection from './FrameVideoSection';

export default function HeroSection({ setCurrentPage }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const floatVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex flex-col items-center justify-center overflow-hidden bg-stone-50">
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Column Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col text-left"
        >
          {/* Eyebrow */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-800/20 bg-emerald-800/5 text-emerald-800 text-xs font-semibold tracking-wider uppercase mb-6 w-fit"
          >
            <Sparkles size={14} />
            <span>🌾 INDIA'S #1 CATTLE DIGITAL TWIN PLATFORM</span>
          </motion.div>

          {/* Title */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.08] text-slate-900 tracking-tight mb-6"
          >
            MetaPashu – AI <br />
            <span className="text-emerald-800">Digital Twin</span> for <br />
            Cattle & Dairy Farms
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-700 font-body leading-relaxed mb-8 max-w-xl"
          >
            A smart AI-powered platform to monitor cattle health, milk production, fertility, vaccination, disease history, and genomic intelligence through one simple digital twin.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <button
              onClick={() => setCurrentPage('twin')}
              className="px-8 py-4 rounded-full font-display text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-950 shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group"
            >
              <span>Explore Digital Twin</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => {
                const aboutSec = document.getElementById('about-section');
                aboutSec?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-7 py-4 rounded-full font-display text-sm font-semibold text-slate-700 hover:text-slate-900 border border-stone-200 bg-white hover:bg-stone-50 active:scale-95 transition-all flex items-center gap-2"
            >
              <Play size={15} fill="currentColor" />
              <span>Watch Demo</span>
            </button>
          </motion.div>

          {/* Floating Stats */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200"
          >
            <div className="text-left">
              <div className="font-display font-bold text-xl sm:text-2xl text-slate-900">5,200+</div>
              <div className="text-xs text-slate-500 font-medium font-body mt-0.5">Cattle Profiles</div>
            </div>
            <div className="text-left border-l border-stone-200 pl-4">
              <div className="font-display font-bold text-xl sm:text-2xl text-slate-900 flex items-center gap-1">
                94% <ShieldCheck size={16} className="text-emerald-800" />
              </div>
              <div className="text-xs text-slate-500 font-medium font-body mt-0.5">Vet Verified</div>
            </div>
            <div className="text-left border-l border-stone-200 pl-4">
              <div className="font-display font-bold text-xl sm:text-2xl text-slate-900">18.4L</div>
              <div className="text-xs text-slate-500 font-medium font-body mt-0.5">Avg Milk/Day</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column Visual (FrameVideoSection) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="lg:col-span-6 w-full flex justify-center"
        >
          <div className="relative w-full max-w-[500px]">
            {/* Top glassmorphic details */}
            <div className="absolute -top-6 -left-6 z-20 bg-white border border-stone-200 shadow-md rounded-2xl p-4 hidden sm:flex items-center gap-3 animate-bounce" style={{ animationDuration: '6s' }}>
              <div className="w-8 h-8 rounded-lg bg-emerald-800/10 text-emerald-800 flex items-center justify-center font-bold font-mono text-sm">A2</div>
              <div>
                <div className="text-xs font-mono text-emerald-800/80 font-bold uppercase tracking-wider">Heredity Status</div>
                <div className="text-xs font-semibold text-slate-900 font-body">Pure Indigenous Gene</div>
              </div>
            </div>

            {/* Main Interactive Screen */}
            <div className="w-full rounded-3xl overflow-hidden shadow-lg bg-white border border-stone-200" style={{ aspectRatio: '3/4' }}>
              <FrameVideoSection />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
