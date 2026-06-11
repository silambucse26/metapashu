import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Common Components
import Navbar from './components/Navbar';

// Showcase Views
import FarmerDashboardView from './components/showcase/FarmerDashboardView';
import AnimalTwinProfileView from './components/showcase/AnimalTwinProfileView';
import AnimalRegistrationFlowView from './components/showcase/AnimalRegistrationFlowView';
import RewardsView from './components/showcase/RewardsView';
import BullIndexView from './components/showcase/BullIndexView';
import VeterinarianDashboardView from './components/showcase/VeterinarianDashboardView';
import MobileAppHomeView from './components/showcase/MobileAppHomeView';

function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard', 'twin', 'register', 'rewards', 'bulls', 'vet', 'mobile'
  const [selectedAnimalId, setSelectedAnimalId] = useState('MP-COW-001');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Clean layout wrappers for index
  useEffect(() => {
    const rootEl = document.getElementById('root');
    if (rootEl) {
      rootEl.style.width = '100%';
      rootEl.style.maxWidth = '100%';
      rootEl.style.border = 'none';
      rootEl.style.padding = '0';
      rootEl.style.margin = '0';
    }
  }, []);

  const showcaseTabs = [
    { id: 'dashboard', label: '🌾 Farmer Dashboard' },
    { id: 'twin', label: '🧬 Animal Twin Profile' },
    { id: 'register', label: '📝 Registration Flow' },
    { id: 'rewards', label: '🏆 Rewards Page' },
    { id: 'bulls', label: '🐂 Breeding Bull Index' },
    { id: 'vet', label: '🩺 Veterinarian Portal' },
    { id: 'mobile', label: '📱 Mobile App View' }
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-stone-50 text-slate-900 selection:bg-emerald-800/10 selection:text-emerald-800">
      
      {/* Shared Navigation Bar */}
      <Navbar currentPage="twin" setCurrentPage={() => {}} />

      {/* Showcase Switcher Utility */}
      <div className="w-full bg-white border-b border-stone-200 pt-24 pb-4 px-6 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h2 className="text-emerald-800 font-mono text-xs font-bold tracking-widest uppercase">
              MetaPashu Design System Showcase
            </h2>
            <div className="font-display text-slate-900 text-lg font-bold">
              Digital Twin • Trust • Prosperity
            </div>
          </div>

          {/* Quick Select Tab list */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar max-w-full py-1">
            {showcaseTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border shrink-0 ${
                  currentView === tab.id
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                    : 'bg-stone-50 border-stone-200 text-slate-600 hover:text-slate-950 hover:bg-stone-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Viewport Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {currentView === 'dashboard' && (
              <FarmerDashboardView 
                setCurrentView={setCurrentView} 
                setSelectedAnimalId={setSelectedAnimalId} 
              />
            )}
            {currentView === 'twin' && (
              <AnimalTwinProfileView 
                activeAnimalId={selectedAnimalId} 
              />
            )}
            {currentView === 'register' && (
              <AnimalRegistrationFlowView 
                setCurrentView={setCurrentView} 
              />
            )}
            {currentView === 'rewards' && (
              <RewardsView />
            )}
            {currentView === 'bulls' && (
              <BullIndexView />
            )}
            {currentView === 'vet' && (
              <VeterinarianDashboardView />
            )}
            {currentView === 'mobile' && (
              <MobileAppHomeView />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean elegant footer */}
      <footer className="w-full py-8 border-t border-stone-200 bg-white relative z-10 text-center text-xs font-mono text-slate-400">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            &copy; 2026 MetaPashu Digital Twin platform. All rights reserved.
          </div>
          <div className="flex gap-4 font-semibold">
            <span className="cursor-pointer hover:text-emerald-800">Security Audits</span>
            <span>&bull;</span>
            <span className="cursor-pointer hover:text-emerald-800">Partner API</span>
            <span>&bull;</span>
            <span className="cursor-pointer hover:text-emerald-800">Chimertech Ledger</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
