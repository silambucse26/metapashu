import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ShieldCheck, HeartPulse } from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      icon: <HeartPulse className="text-emerald-800" size={24} />,
      title: "Real-Time Biometrics",
      desc: "Chimertech IoT sensors feed live temperature, heart rates, and activity scores into each animal's digital twin."
    },
    {
      icon: <Layers className="text-emerald-800" size={24} />,
      title: "Deep Health Ledgers",
      desc: "Track entire vaccination history, udder somatic cell scores, disease logs, and pregnancy cycles in one unified pane."
    },
    {
      icon: <ShieldCheck className="text-emerald-800" size={24} />,
      title: "Genomic Purity Verification",
      desc: "Confirm breed specifications (e.g. Gir, Sahiwal), beta-casein lines, and heat tolerance indexes with veterinary sign-off."
    }
  ];

  return (
    <section id="about-section" className="py-24 bg-stone-50 relative overflow-hidden border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header content */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-6">
            Connecting Traditional Herds with Next-Gen Intelligence
          </h2>
          <p className="text-lg text-slate-700 leading-relaxed font-body">
            MetaPashu is India's leading digital twin platform for cattle and dairy farms. It helps farmers and veterinarians understand animal health, milk performance, fertility, vaccination history, disease risk, and genomic strength in one intelligent, beautiful interface.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white border border-stone-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col text-left"
            >
              <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center mb-6 border border-stone-200">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-display font-semibold text-slate-900 mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-body">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Embedded Callout Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-8 sm:p-12 rounded-3xl bg-white text-slate-900 flex flex-col md:flex-row items-center justify-between gap-8 text-left border border-stone-200 relative overflow-hidden"
        >
          <div className="max-w-xl">
            <div className="font-mono text-emerald-800 text-xs uppercase tracking-widest font-semibold mb-3">
              PLATFORM REACH
            </div>
            <h4 className="text-2xl sm:text-3xl font-display font-semibold mb-4 leading-snug text-slate-900">
              Creating transparency, high-yield sustainability, and livestock wellness across India.
            </h4>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body">
              By monitoring individual biometrics alongside environmental stress, MetaPashu assists dairy farms in averting disease outbreaks, optimizing daily rations, and raising herd values by up to 34%.
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 text-center">
              <div className="font-display font-bold text-3xl sm:text-4xl text-emerald-800">+34%</div>
              <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mt-1">
                Yield Efficiency
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 text-center">
              <div className="font-display font-bold text-3xl sm:text-4xl text-emerald-800">88%</div>
              <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mt-1">
                Disease Prevention
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
