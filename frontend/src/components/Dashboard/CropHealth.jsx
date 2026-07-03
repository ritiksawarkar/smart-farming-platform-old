import React from 'react';
import { Leaf, Wind, Layers } from 'lucide-react';

const CropHealth = () => {
  const vitalityIndex = 90;
  const radius = 52;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (vitalityIndex / 100) * circumference;

  return (
    <div className="bg-[#131c2e] border border-slate-800/80 p-6 rounded-2xl shadow-lg flex flex-col justify-between">
      {/* Card Title */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30">
            <Leaf className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white tracking-wide">Crop Health</h3>
        </div>
        <span className="text-xs font-semibold text-[#00ff88] bg-[#00ff88]/10 px-2.5 py-1 rounded-full border border-[#00ff88]/30">
          Batch #84 - Romaine Lettuce
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center my-2">
        {/* Circular Gauge */}
        <div className="flex flex-col items-center justify-center p-3 bg-[#0a0f1a] rounded-xl border border-slate-800/80 relative">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg height="144" width="144" className="transform -rotate-90">
              <circle
                stroke="#1e293b"
                fill="transparent"
                strokeWidth={strokeWidth}
                r={normalizedRadius}
                cx="72"
                cy="72"
              />
              <circle
                stroke="#00ff88"
                fill="transparent"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx="72"
                cy="72"
                className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-extrabold text-white">{vitalityIndex}%</span>
              <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-0.5">Vitality Index</p>
            </div>
          </div>
          <p className="text-xs text-[#00ff88] font-semibold mt-2">Peak Growth Rate (+4.8%)</p>
        </div>

        {/* Indicators Column */}
        <div className="space-y-4">
          {/* Air Quality Indicator */}
          <div className="p-3.5 rounded-xl bg-[#0a0f1a] border border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Wind className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Air Quality</p>
                <p className="text-[11px] text-gray-400">PPM: 420 • Clean Stream</p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#00ff88]">98%</span>
          </div>

          {/* Root Mass Indicator */}
          <div className="p-3.5 rounded-xl bg-[#0a0f1a] border border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Root Mass Density</p>
                <p className="text-[11px] text-gray-400">Oxygenated Nutrient Flow</p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#00ff88]">94%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropHealth;
