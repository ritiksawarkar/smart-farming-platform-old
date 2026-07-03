import React from 'react';
import { Sparkles, Calendar, TrendingUp, Award, DollarSign } from 'lucide-react';

const HarvestPrediction = () => {
  return (
    <div className="bg-[#131c2e] border border-slate-800/80 p-6 rounded-2xl shadow-lg flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-gradient-to-tr from-[#00ff88]/20 to-emerald-500/20 text-[#00ff88] border border-[#00ff88]/40 shadow-[0_0_10px_rgba(0,255,136,0.2)]">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">AI Harvest Predictions</h3>
            <p className="text-xs text-gray-400">Yield engine confidence model: 98.4%</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold text-gray-300 bg-[#0a0f1a] px-2.5 py-1 rounded-lg border border-slate-800">
          Neural Net v2
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 my-2">
        {/* Est Date */}
        <div className="p-4 rounded-xl bg-[#0a0f1a] border border-slate-800/80 hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <Calendar className="w-3.5 h-3.5 text-[#00ff88]" />
            <span>Est. Harvest Date</span>
          </div>
          <p className="text-lg font-bold text-white">July 14, 2026</p>
          <p className="text-[11px] text-[#00ff88] mt-0.5 font-medium">17 Days Remaining</p>
        </div>

        {/* Peak Yield Window */}
        <div className="p-4 rounded-xl bg-[#0a0f1a] border border-slate-800/80 hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <TrendingUp className="w-3.5 h-3.5 text-[#00ff88]" />
            <span>Peak Yield Window</span>
          </div>
          <p className="text-lg font-bold text-white">Jul 12 - Jul 18</p>
          <p className="text-[11px] text-gray-400 mt-0.5">Optimal Nutrient Brix</p>
        </div>

        {/* Projected Revenue */}
        <div className="p-4 rounded-xl bg-[#0a0f1a] border border-slate-800/80 hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <DollarSign className="w-3.5 h-3.5 text-[#00ff88]" />
            <span>Projected Revenue</span>
          </div>
          <p className="text-xl font-extrabold text-[#00ff88]">$24,200</p>
          <p className="text-[11px] text-emerald-400 mt-0.5 font-medium">+14.2% vs last batch</p>
        </div>

        {/* Quality Grade */}
        <div className="p-4 rounded-xl bg-[#0a0f1a] border border-slate-800/80 hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <Award className="w-3.5 h-3.5 text-[#00ff88]" />
            <span>Predicted Quality Grade</span>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-xl font-black text-white tracking-widest">AAAA</p>
            <span className="text-[10px] bg-[#00ff88]/20 text-[#00ff88] px-1.5 py-0.5 rounded font-bold border border-[#00ff88]/40">
              PREMIUM
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">Zero Organic Defects</p>
        </div>
      </div>
    </div>
  );
};

export default HarvestPrediction;
