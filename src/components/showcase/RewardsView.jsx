import React from 'react';
import { 
  Sparkles, 
  Award, 
  CheckCircle, 
  ArrowRight,
  TrendingUp,
  Coins
} from 'lucide-react';
import { rewardsData, farmerProfile } from '../../data/mockShowcaseData';

export default function RewardsView() {
  const earningMethods = [
    { title: "Upload Cattle Photos", pts: "+100 PTS", desc: "For each new verified biological render", icon: "📸" },
    { title: "Log Daily Milk Data", pts: "+50 PTS", desc: "Maintain weekly yield compliance logs", icon: "🥛" },
    { title: "Complete Health Records", pts: "+200 PTS", desc: "Upload vaccination or deworming checks", icon: "📋" },
    { title: "Vet Verification check", pts: "+500 PTS", desc: "Get stamp approval from registered inspector", icon: "🛡️" },
    { title: "Refer Fellow Farmer", pts: "+1000 PTS", desc: "When they activate their first collar twin", icon: "🤝" }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300 text-left">
      
      {/* 1. Rewards Hero Banner (Purple theme) */}
      <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-700 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-xs font-mono tracking-widest font-bold">
            <Sparkles size={12} className="text-yellow-300" />
            <span>PASHU REWARDS STORE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white leading-tight">
            Earn Points. Unlock Benefits.<br />Grow Together.
          </h1>
          <p className="text-white/80 text-sm max-w-xl">
            Update your cow's digital twin daily to build a ledger of high-productivity trust. Convert points to veterinary consults and premium minerals.
          </p>
        </div>

        {/* Big Balance Card */}
        <div className="bg-white/15 backdrop-blur-sm border border-white/20 p-6 rounded-2xl w-full md:w-72 shrink-0 space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="font-mono text-xs uppercase text-white/70 font-bold">Points Balance</span>
            <Coins size={18} className="text-yellow-300 animate-bounce" />
          </div>
          <div className="flex justify-between items-baseline">
            <div className="text-4xl font-display font-bold">{rewardsData.points}</div>
            <div className="text-xs bg-yellow-300/25 border border-yellow-300/40 text-yellow-300 font-bold px-2 py-0.5 rounded">
              {farmerProfile.tier}
            </div>
          </div>
          <div className="space-y-1 text-[11px] text-white/70">
            <div className="flex justify-between font-bold">
              <span>Next Level: Platinum</span>
              <span>{rewardsData.points} / {rewardsData.nextTierPoints} PTS</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-300" style={{ width: `${(rewardsData.points / rewardsData.nextTierPoints)*100}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Streak & Badges Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Badges Grid (Left, 8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-display font-bold text-slate-900">Earned Badges & achievements</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {rewardsData.badges.map((badge, idx) => (
              <div 
                key={idx}
                className="bg-white border border-stone-200 shadow-sm p-4 rounded-2xl text-center flex flex-col items-center justify-between"
              >
                <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center text-xl shadow-sm mb-3">
                  {badge.icon}
                </div>
                <h4 className="text-xs font-bold text-slate-950 font-display leading-tight">{badge.name}</h4>
                <p className="text-[10px] text-slate-500 mt-1 leading-normal font-semibold">{badge.desc}</p>
              </div>
            ))}
          </div>

          {/* Earning methods strip */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest pb-2 border-b border-stone-100">
              How to Earn Points
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {earningMethods.map((method, idx) => (
                <div key={idx} className="flex gap-3 items-center p-3.5 bg-stone-50 border border-stone-200 rounded-2xl">
                  <span className="text-2xl shrink-0">{method.icon}</span>
                  <div className="space-y-0.5 leading-tight">
                    <div className="font-bold text-slate-900 text-xs">{method.title}</div>
                    <div className="text-[10px] text-slate-500 font-semibold">{method.desc}</div>
                  </div>
                  <span className="ml-auto text-xs font-mono font-bold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full shrink-0">
                    {method.pts}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboards (Right, 4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <h2 className="text-xl font-display font-bold text-slate-900">Cooperative Leaders</h2>
          
          {/* Top Farmers */}
          <div className="bg-white border border-stone-200 shadow-sm p-5 rounded-3xl text-left space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest pb-1 border-b border-stone-100">
              Top Farmers (Anand District)
            </h3>
            
            <div className="space-y-3">
              {rewardsData.leaderboard.map((farmer) => (
                <div 
                  key={farmer.rank}
                  className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold ${
                    farmer.active ? 'bg-purple-50 border border-purple-200 text-purple-700' : 'text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-slate-400">#{farmer.rank}</span>
                    <div>
                      <div className="font-bold text-slate-900">{farmer.name}</div>
                      <div className="text-[10px] text-slate-500">{farmer.village} Village</div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-purple-600">{farmer.points} PTS</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 3. Redeem Points Store Grid */}
      <div className="bg-white border border-stone-200 shadow-sm p-6 sm:p-8 rounded-3xl text-left space-y-6">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Redeem Points Store</h2>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Unlock diagnostic tools and insurance savings</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewardsData.redeemItems.map((item, idx) => (
            <div 
              key={idx}
              className="bg-stone-50 border border-stone-200 hover:border-purple-200 p-5 rounded-2xl flex flex-col justify-between items-start gap-4 transition-all duration-300"
            >
              <div className="space-y-1 w-full text-left">
                <div className="flex justify-between items-start w-full">
                  <h4 className="font-display font-bold text-slate-900 text-sm leading-snug">{item.name}</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal font-semibold pt-1">{item.desc}</p>
              </div>

              <div className="flex justify-between items-center w-full pt-2 border-t border-stone-200/60">
                <span className="font-mono text-xs font-bold text-purple-600 bg-purple-50 border border-purple-200/40 px-2 py-0.5 rounded">
                  {item.points} PTS
                </span>
                
                <button 
                  onClick={() => alert(`Redeemed: ${item.name} coupon generated!`)}
                  className="px-3.5 py-1.5 rounded-full font-display text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-800 transition-colors"
                >
                  Redeem
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
