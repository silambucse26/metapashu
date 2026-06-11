import React from 'react';
import { motion } from 'framer-motion';
import { 
  Dna, 
  Heart, 
  Droplets, 
  Activity, 
  ShieldAlert, 
  Brain, 
  Sparkles 
} from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: <Sparkles size={28} className="text-emerald-800" />,
      title: "AI Cattle Digital Twin",
      desc: "An active holographic copy representing real-time biometric vitals and reproductive statistics."
    },
    {
      icon: <Heart size={28} className="text-emerald-800" />,
      title: "Health Monitoring",
      desc: "Track daily body temperatures, activity trends, and cardiac pulses continuously via telemetry."
    },
    {
      icon: <Droplets size={28} className="text-emerald-800" />,
      title: "Milk Intelligence",
      desc: "Log daily yield volumes, somatic cell counts, fat fractions, and lactation phase statistics."
    },
    {
      icon: <Activity size={28} className="text-emerald-800" />,
      title: "Breeding & Fertility",
      desc: "Accurately forecast heat cycle schedules and pregnancy phases to schedule timely insemination."
    },
    {
      icon: <ShieldAlert size={28} className="text-emerald-800" />,
      title: "Vaccination & Diseases",
      desc: "Access verified records of deworming cycles, vaccine compliance, and vet check status logs."
    },
    {
      icon: <Dna size={28} className="text-emerald-800" />,
      title: "Genomic Intelligence",
      desc: "Profile breed percentage, maternal/paternal lineage records, and environmental adaptation scores."
    },
    {
      icon: <Brain size={28} className="text-emerald-800" />,
      title: "NIRAMM AI Analysis",
      desc: "Run active biometrics and weather signals through our neural engine to forecast mastitis risk."
    }
  ];

  return (
    <section id="features-section" className="py-24 bg-stone-50 relative overflow-hidden border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="font-mono text-xs text-emerald-800 tracking-widest font-semibold uppercase mb-3">
            CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">
            Unified Herd Intelligence Platform
          </h2>
          <p className="text-slate-700 font-body">
            Explore the advanced metrics tracked within each MetaPashu digital twin to maximize dairy farming outputs.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            // Span 7th card or center it
            const isLast = idx === 6;
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, y: -4 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={`p-6 rounded-3xl bg-white border border-stone-200 hover:shadow-md transition-all duration-300 text-left flex flex-col justify-between ${
                  isLast ? 'sm:col-span-2 lg:col-span-3 xl:col-span-1 border-emerald-800/20 bg-emerald-800/5' : ''
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center mb-6 border border-stone-200">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-display font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-700 font-body leading-relaxed mb-4">
                    {feature.desc}
                  </p>
                </div>
                <span className="text-xs font-mono font-semibold text-emerald-800 hover:underline cursor-pointer flex items-center gap-1">
                  Learn more &rarr;
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
