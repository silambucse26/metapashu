import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Calendar, 
  Heart, 
  MapPin, 
  CheckCircle,
  FileText,
  Upload,
  UserCheck
} from 'lucide-react';
import { vetProfile } from '../../data/mockShowcaseData';

export default function VeterinarianDashboardView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 text-left">
      
      {/* 1. Vet Profile Summary Banner */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-800/10 text-emerald-800 text-xs font-bold font-mono">
              ★ LICENSED INSPECTOR
            </span>
            <span className="text-slate-500 font-mono text-xs font-bold">
              ID: {vetProfile.vetId}
            </span>
          </div>

          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            {vetProfile.name}
          </h1>
          <p className="text-slate-600 text-xs font-semibold uppercase tracking-wider font-mono">
            {vetProfile.qualification}
          </p>

          <div className="flex items-center gap-4 text-slate-700 text-sm font-semibold">
            <div className="flex items-center gap-1">
              <MapPin size={16} className="text-emerald-800" />
              <span>{vetProfile.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-800 animate-pulse"></span>
              <span>Online Consulting Active</span>
            </div>
          </div>
        </div>

        {/* Action button triggers */}
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={() => alert('Verification reports generated')}
            className="flex-grow md:flex-none px-6 py-3 rounded-full font-display text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-950 flex items-center justify-center gap-1.5 shadow-sm"
          >
            <ShieldCheck size={14} />
            <span>Approve Verifications</span>
          </button>
          
          <button 
            onClick={() => alert('Triggering notification broadcast...')}
            className="flex-grow md:flex-none px-6 py-3 rounded-full font-display text-xs font-bold text-slate-700 hover:text-slate-900 border border-stone-200 bg-white hover:bg-stone-50 flex items-center justify-center gap-1.5"
          >
            <AlertTriangle size={14} className="text-orange-600 animate-pulse" />
            <span>Broadcast Alerts</span>
          </button>
        </div>
      </div>

      {/* 2. Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Pending Syncs</span>
          <div>
            <div className="text-3xl font-display font-bold text-slate-900">{vetProfile.pendingVerifications}</div>
            <div className="text-xs text-slate-500 mt-1 font-semibold">Verification requests</div>
          </div>
        </div>

        <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-200/50 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-orange-600 uppercase tracking-widest font-bold">Health Alerts</span>
          <div>
            <div className="text-3xl font-display font-bold text-orange-600">{vetProfile.healthAlerts}</div>
            <div className="text-xs text-orange-500 mt-1 font-semibold">Active warning collars</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Visits Today</span>
          <div>
            <div className="text-3xl font-display font-bold text-slate-900">{vetProfile.visitsToday}</div>
            <div className="text-xs text-slate-500 mt-1 font-semibold">Scheduled visits</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between aspect-[1.5/1]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">Herd Under Care</span>
          <div>
            <div className="text-3xl font-display font-bold text-emerald-800">{vetProfile.animalsUnderCare}</div>
            <div className="text-xs text-slate-500 mt-1 font-semibold">Registered cattle profiles</div>
          </div>
        </div>

      </div>

      {/* 3. Pending Requests & Today's Appointments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Verification requests (Left, 8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-display font-bold text-slate-900">Verification Requests</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {vetProfile.verificationRequests.map((req) => (
              <div 
                key={req.id}
                className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm text-left flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5 text-xs font-semibold text-slate-700">
                  <div className="font-mono text-emerald-800 font-bold uppercase tracking-wider text-[10px]">
                    PENDING VERIFICATION
                  </div>
                  <h4 className="text-lg font-display font-bold text-slate-900 leading-none">
                    {req.cowName}
                  </h4>
                  <div>Breed: <span className="text-slate-900 font-bold">{req.breed}</span></div>
                  <div>Owner: <span className="text-slate-900 font-bold">{req.owner}</span></div>
                  <div>Village: <span className="text-slate-900 font-bold">{req.location}</span></div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-stone-100">
                  <button 
                    onClick={() => alert(`Verified: ${req.cowName} twin approved!`)}
                    className="flex-grow py-2 rounded-xl bg-emerald-800 hover:bg-emerald-950 text-white font-display text-xs font-bold text-center"
                  >
                    Verify & Sync
                  </button>
                  <button 
                    onClick={() => alert(`Details requested for ${req.cowName}`)}
                    className="px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-slate-700 font-display text-xs font-bold"
                  >
                    Review Logs
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Test results upload interface */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4 text-left">
            <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
              <Upload size={18} className="text-emerald-800" />
              <h3 className="font-display font-bold text-sm text-slate-900">Upload Diagnostics / somatic cells reports</h3>
            </div>

            <div className="w-full h-32 border-2 border-dashed border-stone-200 bg-stone-50 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-stone-100 transition-colors">
              <FileText size={28} className="text-slate-400 mb-1" />
              <span className="text-xs text-slate-700 font-bold">Select Somatic Cell Counts files (PDF or CSV)</span>
            </div>
          </div>
        </div>

        {/* Schedule Calendar (Right, 4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <h2 className="text-xl font-display font-bold text-slate-900">Visits & Schedules</h2>
          
          <div className="bg-white border border-stone-200 shadow-sm p-5 rounded-3xl text-left space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest pb-1 border-b border-stone-100">
              Today's Field Schedule
            </h3>

            <div className="space-y-4">
              {vetProfile.appointments.map((app) => (
                <div key={app.id} className="flex gap-3 items-start text-xs font-semibold text-slate-700">
                  <span className="font-mono font-bold text-emerald-800 bg-emerald-800/10 px-2 py-1 rounded shrink-0">
                    {app.time}
                  </span>
                  <div className="space-y-0.5 leading-tight">
                    <div className="font-bold text-slate-900 text-sm">{app.cowName}</div>
                    <div>Owner: <span className="font-bold text-slate-800">{app.owner}</span></div>
                    <div className="text-slate-400 font-medium font-mono">{app.village} Village</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
