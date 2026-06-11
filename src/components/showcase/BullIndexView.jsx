import React, { useState } from 'react';
import { 
  Search, 
  ShieldCheck, 
  MapPin, 
  Dna, 
  Filter, 
  Star,
  Activity
} from 'lucide-react';
import { bullIndexList } from '../../data/mockShowcaseData';

export default function BullIndexView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBreed, setSelectedBreed] = useState('All');

  const breeds = ['All', 'Gir', 'Sahiwal', 'Tharparkar'];

  const filteredBulls = bullIndexList.filter(bull => {
    const matchesSearch = bull.name.toLowerCase().includes(searchTerm.toLowerCase()) || bull.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBreed = selectedBreed === 'All' || bull.breed === selectedBreed;
    return matchesSearch && matchesBreed;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300 text-left">
      
      {/* 1. Hero Section */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Verified Breeding Bull Index
          </h1>
          <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
            Discover verified pedigreed breeding bulls with high genomic metrics, disease screenings, and proven daughter yield improvements to raise your dairy farm's long-term profitability.
          </p>
        </div>

        {/* Breeding badge illustration */}
        <div className="relative w-full md:w-64 h-28 bg-emerald-800/5 border border-emerald-800/10 rounded-2xl flex items-center justify-center shrink-0">
          <div className="text-center space-y-0.5">
            <span className="text-2xl">🧬🐂</span>
            <div className="font-display font-bold text-emerald-800 text-sm uppercase tracking-wide">Genomic Pedigrees</div>
            <div className="text-[10px] text-slate-400 font-mono font-bold">A2A2 CERTIFIED STATIONS</div>
          </div>
        </div>
      </div>

      {/* 2. Breeding Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Verified Bulls</span>
          <div>
            <div className="text-3xl font-display font-bold text-slate-900">142</div>
            <div className="text-xs text-slate-500 mt-1">Active semen lines</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">High Index Bulls</span>
          <div>
            <div className="text-3xl font-display font-bold text-emerald-800">48</div>
            <div className="text-xs text-slate-500 mt-1">Index Rank &gt; 90</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Breeds Covered</span>
          <div>
            <div className="text-3xl font-display font-bold text-slate-900">6</div>
            <div className="text-xs text-slate-500 mt-1">Pure indigenous lines</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Districts Active</span>
          <div>
            <div className="text-3xl font-display font-bold text-slate-900">18</div>
            <div className="text-xs text-slate-500 mt-1">Gujarat & Rajasthan</div>
          </div>
        </div>

      </div>

      {/* 3. Pedigree Filters row */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm text-left space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
          <Filter size={18} className="text-emerald-800" />
          <h3 className="font-display font-bold text-sm text-slate-900">Filters & Search</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Search bar */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search size={16} className="text-slate-400" />
            </span>
            <input 
              type="text" 
              placeholder="Search bull name or ID..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 text-slate-800 text-xs font-semibold focus:ring-emerald-800 focus:border-emerald-800"
            />
          </div>

          {/* Breed selection */}
          <div className="space-y-1">
            <select
              value={selectedBreed}
              onChange={e => setSelectedBreed(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-200 text-slate-800 text-xs font-semibold focus:ring-emerald-800 focus:border-emerald-800"
            >
              {breeds.map(b => (
                <option key={b} value={b}>{b === 'All' ? 'Filter by Breed (All)' : `${b} Breed`}</option>
              ))}
            </select>
          </div>

          {/* Verification Dropdown */}
          <div className="space-y-1">
            <select className="w-full p-3 rounded-xl border border-stone-200 text-slate-800 text-xs font-semibold focus:ring-emerald-800 focus:border-emerald-800">
              <option>Verification Level (All)</option>
              <option>Vet Verified Only</option>
              <option>Genomic Sequenced</option>
            </select>
          </div>

          {/* Location / District */}
          <div className="space-y-1">
            <select className="w-full p-3 rounded-xl border border-stone-200 text-slate-800 text-xs font-semibold focus:ring-emerald-800 focus:border-emerald-800">
              <option>Select District (All)</option>
              <option>Mehsana</option>
              <option>Rohtak</option>
              <option>Bikaner</option>
            </select>
          </div>

        </div>
      </div>

      {/* 4. Bull Listing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBulls.map((bull) => (
          <div 
            key={bull.id}
            className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between"
          >
            {/* Header info */}
            <div className="p-5 space-y-4">
              <div className="flex gap-4">
                <img 
                  src={bull.image} 
                  alt={bull.name} 
                  className="w-20 h-20 rounded-2xl object-cover border border-stone-200 shrink-0" 
                />
                
                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-1">
                    <span className="font-display font-bold text-slate-900 text-lg leading-none">{bull.name}</span>
                    <ShieldCheck size={16} className="text-emerald-800 shrink-0" />
                  </div>
                  <div className="text-xs text-slate-500 font-semibold">{bull.breed} • {bull.age}</div>
                  <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-800/10 text-emerald-800 text-[9px] font-mono font-bold tracking-wider uppercase border border-emerald-800/15">
                    Index Score: {bull.indexScore}
                  </span>
                </div>
              </div>

              {/* Pedigree & Progeny statistics */}
              <div className="space-y-2 border-t border-b border-stone-100 py-3 text-xs font-semibold text-slate-700 text-left">
                <div className="flex items-center gap-2">
                  <Dna size={14} className="text-emerald-800 shrink-0" />
                  <span>Genomics: <strong className="text-slate-900">{bull.genomicProfile}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={14} className="text-amber-700 shrink-0" />
                  <span>Progeny: <strong className="text-slate-900">{bull.progenyYield}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity size={14} className="text-emerald-800 shrink-0" />
                  <span>Fertility Rating: <strong className="text-emerald-800">{bull.fertilityScore}</strong></span>
                </div>
              </div>

              {/* Owner location details */}
              <div className="space-y-1 text-left text-xs">
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">Semen Owner & Station</div>
                <div className="font-bold text-slate-900">{bull.owner}</div>
                <div className="text-slate-500 flex items-center gap-1">
                  <MapPin size={12} />
                  <span>{bull.location}</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions strip */}
            <div className="p-4 bg-stone-50 border-t border-stone-200 flex gap-2">
              <button 
                onClick={() => alert(`Connecting with ${bull.owner}...`)}
                className="flex-grow py-2 rounded-xl bg-emerald-800 hover:bg-emerald-950 text-white font-display text-xs font-bold text-center"
              >
                Contact Owner
              </button>
              <button 
                onClick={() => alert(`Breeding details for ${bull.name} requested`)}
                className="px-3 py-2 rounded-xl bg-white border border-stone-200 text-slate-700 font-display text-xs font-bold"
              >
                Request Details
              </button>
            </div>
          </div>
        ))}

        {filteredBulls.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 font-display font-semibold bg-white border border-stone-200 rounded-3xl">
            No bulls match the selected breeding query filters.
          </div>
        )}
      </div>

    </div>
  );
}
