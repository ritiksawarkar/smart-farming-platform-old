import { Leaf, ArrowUp, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useTelemetry } from '../../context/TelemetryContext';

const CropHealth = () => {
  const { telemetry, loading } = useTelemetry();

  if (loading || !telemetry) {
    return (
      <div className="bg-[#131c2e] border border-slate-800/80 p-6 rounded-2xl shadow-lg flex items-center justify-center min-h-[220px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-[#00ff88] border-t-transparent animate-spin"></div>
          <p className="text-sm text-gray-400">Loading Crop Telemetry...</p>
        </div>
      </div>
    );
  }

  // Calculate dynamic vitality index
  let vitalityIndex = 95;
  if (telemetry.crop_health_st === 'Warning') vitalityIndex = 72;
  else if (telemetry.crop_health_st === 'Critical') vitalityIndex = 38;

  if (telemetry.pest_occurrence === 'Low') vitalityIndex -= 5;
  else if (telemetry.pest_occurrence === 'Medium') vitalityIndex -= 15;
  else if (telemetry.pest_occurrence === 'High') vitalityIndex -= 35;

  vitalityIndex = Math.max(0, Math.min(100, vitalityIndex));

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
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Crop Health Status</h3>
            <p className="text-xs text-gray-400">Biological sensor integration</p>
          </div>
        </div>
        <span className="text-xs font-semibold text-[#00ff88] bg-[#00ff88]/10 px-2.5 py-1 rounded-full border border-[#00ff88]/30">
          {telemetry.typeofcrop || 'Unknown'} - {telemetry.crop_status || 'Active'}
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
                stroke={telemetry.crop_health_st === 'Critical' ? '#f43f5e' : telemetry.crop_health_st === 'Warning' ? '#f59e0b' : '#00ff88'}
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
          <p className="text-xs font-semibold mt-2 text-gray-300">
            Health: <span className={telemetry.crop_health_st === 'Critical' ? 'text-rose-400' : telemetry.crop_health_st === 'Warning' ? 'text-amber-400' : 'text-[#00ff88]'}>{telemetry.crop_health_st || 'Healthy'}</span>
          </p>
        </div>

        {/* Indicators Column */}
        <div className="space-y-4">
          {/* Plant Height Indicator */}
          <div className="p-3.5 rounded-xl bg-[#0a0f1a] border border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
                <ArrowUp className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Plant Height</p>
                <p className="text-[11px] text-gray-400">Growth Stage: {telemetry.crop_growth_st || 'N/A'}</p>
              </div>
            </div>
            <span className="text-sm font-bold text-white">{telemetry.plant_height || 0} cm</span>
          </div>

          {/* Pest Occurrence Indicator */}
          <div className="p-3.5 rounded-xl bg-[#0a0f1a] border border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${telemetry.pest_occurrence === 'None' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'} border`}>
                {telemetry.pest_occurrence === 'None' ? <ShieldCheck className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Pest Presence</p>
                <p className="text-[11px] text-gray-400">Sensory Pest Analysis</p>
              </div>
            </div>
            <span className={`text-xs font-bold ${telemetry.pest_occurrence === 'None' ? 'text-[#00ff88]' : 'text-rose-400'}`}>
              {telemetry.pest_occurrence || 'None'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropHealth;
