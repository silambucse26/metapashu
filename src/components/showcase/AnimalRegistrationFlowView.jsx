import React, { useState } from 'react';
import { 
  Camera, 
  ArrowLeft, 
  ArrowRight, 
  HelpCircle, 
  Volume2, 
  Languages, 
  ShieldCheck,
  Sparkles,
  Droplets,
  Plus
} from 'lucide-react';
import { farmerProfile } from '../../data/mockShowcaseData';

export default function AnimalRegistrationFlowView({ setCurrentView }) {
  const [currentStep, setCurrentStep] = useState(0); // 0 to 7
  const [isSuccess, setIsSuccess] = useState(false);

  // Form mock state
  const [formData, setFormData] = useState({
    name: 'Mangala',
    breed: 'Gir Cow',
    age: '3 Years',
    milkPeak: '18 L',
    vetVerifyId: 'VET-3402'
  });

  const stepsList = [
    "Photo Upload",
    "Identity Details",
    "Owner & Location",
    "Lactation Data",
    "Health Status",
    "Breeding Records",
    "Veterinary Sync",
    "Verification Confirm"
  ];

  const handleNext = () => {
    if (currentStep === stepsList.length - 1) {
      setIsSuccess(true);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-stone-200 shadow-md p-8 rounded-3xl text-center space-y-6 animate-in zoom-in duration-300">
        
        {/* Success badge */}
        <div className="w-16 h-16 rounded-full bg-emerald-800/10 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-800/20">
          <ShieldCheck size={36} />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            Twin Registered Successfully!
          </h1>
          <p className="text-slate-600 text-sm">
            Bovine biometric details have been synced with Anand Cooperative Union ledger.
          </p>
        </div>

        {/* Pashu Card */}
        <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 text-left grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          
          <div className="relative w-full h-32 bg-stone-200 rounded-xl overflow-hidden flex items-center justify-center border border-stone-300">
            <span className="text-4xl">🐄</span>
            <div className="absolute top-2 left-2 bg-emerald-800 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded">
              GIR LINEAGE
            </div>
          </div>

          <div className="space-y-1.5 text-xs font-semibold text-slate-700">
            <div className="font-mono text-emerald-800 font-bold uppercase tracking-wider text-[10px]">
              MP-COW-009 (Generated ID)
            </div>
            <div className="text-lg font-display font-bold text-slate-900 leading-none">
              {formData.name}
            </div>
            <div>Breed: <span className="text-slate-900 font-bold">{formData.breed}</span></div>
            <div>Age: <span className="text-slate-900 font-bold">{formData.age}</span></div>
            <div>Owner: <span className="text-slate-900 font-bold">{farmerProfile.name}</span></div>
            <div className="text-slate-500 font-medium">Anand Collective Union Sync Active</div>
          </div>

        </div>

        <button
          onClick={() => setCurrentView('dashboard')}
          className="px-8 py-3.5 rounded-full font-display text-sm font-bold text-white bg-emerald-800 hover:bg-emerald-950 shadow-md transition-all flex items-center justify-center gap-2 mx-auto"
        >
          <span>Return to Dashboard</span>
        </button>

      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300 text-left">
      
      {/* Left Columns: Wizard Sidebar & Form Content */}
      <div className="lg:col-span-8 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        
        {/* Header Actions */}
        <div className="flex justify-between items-center pb-4 border-b border-stone-100">
          <div>
            <h2 className="text-xl font-display font-bold text-slate-900">Register New Cattle</h2>
            <p className="text-xs text-slate-500 font-semibold">Step {currentStep + 1} of {stepsList.length}: {stepsList[currentStep]}</p>
          </div>
          
          {/* Quick Voice / Language triggers */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => alert('Hindi voice guide activated')}
              className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-slate-700 hover:bg-stone-100 flex items-center gap-1 text-xs font-bold font-mono"
            >
              <Volume2 size={14} className="text-emerald-800" />
              <span>बोले (Speak)</span>
            </button>
            <button 
              onClick={() => alert('Language switched to Hindi')}
              className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-slate-700 hover:bg-stone-100 flex items-center gap-1 text-xs font-bold font-mono"
            >
              <Languages size={14} className="text-emerald-800" />
              <span>हिन्दी</span>
            </button>
          </div>
        </div>

        {/* Wizard Steps indicator strip */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-1">
          {stepsList.map((step, idx) => (
            <div 
              key={idx}
              className={`h-2 rounded-full shrink-0 flex-grow ${
                idx === currentStep 
                  ? 'bg-emerald-800 w-12' 
                  : idx < currentStep ? 'bg-emerald-800/35 w-6' : 'bg-stone-100 w-6 border border-stone-200'
              }`}
            />
          ))}
        </div>

        {/* Step Contents */}
        <div className="py-4 space-y-4">
          
          {currentStep === 0 && (
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-800">Cattle Photograph</label>
              <p className="text-xs text-slate-500">Provide a clear, realistic head and side-profile photo of the animal.</p>
              
              <div className="w-full h-48 border-2 border-dashed border-stone-200 bg-stone-50 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-stone-100 transition-colors">
                <Camera size={36} className="text-slate-400 mb-2" />
                <span className="text-xs text-slate-700 font-bold">Upload photo from phone camera</span>
                <span className="text-[10px] text-slate-400 font-semibold font-mono mt-1">SUPPORTED formats: JPEG, PNG</span>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-800">Animal Information</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-semibold">Animal Name</span>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full p-3.5 rounded-xl border border-stone-200 text-slate-900 font-bold focus:ring-emerald-800 focus:border-emerald-800" 
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-semibold">Breed Lineage</span>
                  <select 
                    value={formData.breed}
                    onChange={e => setFormData({...formData, breed: e.target.value})}
                    className="w-full p-3.5 rounded-xl border border-stone-200 text-slate-900 font-bold focus:ring-emerald-800 focus:border-emerald-800"
                  >
                    <option>Gir Cow</option>
                    <option>Sahiwal</option>
                    <option>Red Sindhi</option>
                    <option>Tharparkar</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-semibold">Age Profile</span>
                  <input 
                    type="text" 
                    value={formData.age}
                    onChange={e => setFormData({...formData, age: e.target.value})}
                    className="w-full p-3.5 rounded-xl border border-stone-200 text-slate-900 font-bold focus:ring-emerald-800 focus:border-emerald-800" 
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep > 1 && (
            <div className="space-y-4 text-center py-6">
              <span className="text-4xl text-emerald-800">📝</span>
              <h3 className="text-lg font-display font-bold text-slate-950">
                Mock Step: {stepsList[currentStep]}
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                This registration block forms are pre-filled using cooperative records and veterinarian recommendations. Proceed to confirm details.
              </p>
            </div>
          )}

        </div>

        {/* Footer Navigation Buttons */}
        <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`px-6 py-3 rounded-full font-display text-xs font-bold border flex items-center gap-1.5 transition-all ${
              currentStep === 0 
                ? 'opacity-40 cursor-not-allowed border-stone-200 text-slate-400' 
                : 'border-stone-200 text-slate-800 hover:bg-stone-50'
            }`}
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>

          <button
            onClick={handleNext}
            className="px-7 py-3 rounded-full font-display text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-950 flex items-center gap-1.5 shadow-sm"
          >
            <span>{currentStep === stepsList.length - 1 ? 'Register Animal' : 'Save & Continue'}</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>

      {/* Right Column: Help Guidelines card */}
      <div className="lg:col-span-4 bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
          <HelpCircle size={18} className="text-emerald-800" />
          <h3 className="font-display font-bold text-sm text-slate-900">Registration Help</h3>
        </div>
        
        <div className="space-y-3 text-xs leading-relaxed text-slate-600 font-semibold">
          <p>
            • Creating a digital twin requires verification from an inspector or veterinarian within 14 days of registration.
          </p>
          <p>
            • Please ensure that the collar/RFID tag matches the generated ID profile to guarantee somatic cells telemetry logs accurately sync.
          </p>
          <div className="p-3 bg-emerald-800/5 border border-emerald-800/20 text-emerald-800 rounded-xl">
            <strong>Cooperative Bonus:</strong> Registering animal twins logs +500 rewards points to your farmer wallet.
          </div>
        </div>
      </div>

    </div>
  );
}
