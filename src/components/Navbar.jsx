import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert, Award, Activity } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Digital Twin', value: 'twin' },
    { label: 'NIRAMM AI', value: 'niramm' },
    { label: 'Cattle Intelligence', value: 'intel' },
    { label: 'Rewards', value: 'rewards' }
  ];

  const handleNavClick = (value) => {
    if (value === 'home' || value === 'twin') {
      setCurrentPage(value);
    } else {
      // scroll to section or toggle mock alert
      const element = document.getElementById(value);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (value === 'niramm') {
        const nirammSection = document.getElementById('niramm-section');
        if (nirammSection) {
          nirammSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          setCurrentPage('home');
          setTimeout(() => {
            document.getElementById('niramm-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      } else if (value === 'intel') {
        const featuresSection = document.getElementById('features-section');
        if (featuresSection) {
          featuresSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          setCurrentPage('home');
          setTimeout(() => {
            document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      } else {
        alert(`${navItems.find(i => i.value === value)?.label} dashboard section is currently simulated in this preview.`);
      }
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white border-b border-stone-200 shadow-sm backdrop-blur-md py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div 
          onClick={() => setCurrentPage('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-800 text-white font-bold group-hover:scale-105 transition-transform">
            <span className="font-display text-lg">MP</span>
          </div>
          <div>
            <div className={`font-display font-bold text-xl tracking-tight flex items-center gap-1.5 ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              MetaPashu
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-800"></span>
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-800 font-semibold">
              Digital Twin AI
            </div>
          </div>
        </div>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleNavClick(item.value)}
              className={`font-display text-sm font-medium transition-colors hover:text-emerald-800 relative py-1 ${
                currentPage === item.value 
                  ? 'text-emerald-800 font-semibold' 
                  : scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              {item.label}
              {currentPage === item.value && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-800 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Right Nav CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => alert('Farmer & Partner Authentication panel coming soon.')} 
            className={`font-display text-sm font-medium hover:scale-95 transition-all ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-700 hover:text-slate-950'}`}
          >
            Login
          </button>
          <button
            onClick={() => setCurrentPage('twin')}
            className="px-5 py-2.5 rounded-full font-display text-xs font-semibold uppercase tracking-wider text-white bg-emerald-800 hover:bg-emerald-950 shadow-sm transition-all duration-300"
          >
            Create Farm Twin
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-800 hover:text-emerald-800 transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[60px] bg-white border-b border-stone-200 shadow-xl backdrop-blur-md px-6 py-6 flex flex-col gap-5">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleNavClick(item.value)}
              className={`font-display text-left text-base font-semibold py-2 border-b border-stone-100 ${
                currentPage === item.value ? 'text-emerald-800' : 'text-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="flex flex-col gap-3 pt-3">
            <button 
              onClick={() => { setIsOpen(false); alert('Farmer Login Panel'); }} 
              className="py-2.5 rounded-xl border border-stone-200 text-slate-800 font-display text-sm font-semibold text-center hover:bg-stone-50 transition-all"
            >
              Login
            </button>
            <button
              onClick={() => { setIsOpen(false); setCurrentPage('twin'); }}
              className="py-3 rounded-xl bg-emerald-800 text-white font-display text-sm font-bold text-center shadow-md active:scale-95 transition-all"
            >
              Create Farm Twin
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
