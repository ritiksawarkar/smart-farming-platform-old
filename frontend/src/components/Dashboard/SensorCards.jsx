import React from 'react';
import { Thermometer, Droplets, FlaskConical, Activity, ArrowUpRight, ArrowDownRight, Sun, Droplet, Battery, Cloud } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useTelemetry } from '../../context/TelemetryContext';

const SensorCards = () => {
  const { telemetry, history, loading } = useTelemetry();

  if (loading || !telemetry) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-[#131c2e] border border-slate-800/80 p-5 rounded-2xl h-36 animate-pulse"></div>
        ))}
      </div>
    );
  }

  // Helper to compute change & sparklines
  const getSensorStats = (field, title, icon, unit, optimalRange) => {
    const currentVal = telemetry[field] ?? 0;
    const prevVal = history[1] ? (history[1][field] ?? currentVal) : currentVal;
    const diff = currentVal - prevVal;
    const pct = prevVal !== 0 ? parseFloat(((diff / prevVal) * 100).toFixed(1)) : 0;

    // Status assessment
    let status = 'Stable';
    if (optimalRange) {
      if (currentVal < optimalRange.min || currentVal > optimalRange.max) {
        status = 'Attention';
      } else {
        status = 'Optimal';
      }
    } else if (field === 'battery_status') {
      status = currentVal < 20 ? 'Critical' : currentVal < 50 ? 'Low' : 'Healthy';
    }

    // Sparkline points (reverse history so left is oldest, right is newest)
    const sparkline = history
      .slice(0, 10)
      .map(h => ({ v: h[field] ?? 0 }))
      .reverse();

    return {
      id: field,
      title,
      value: `${currentVal} ${unit}`,
      change: `${diff >= 0 ? '+' : ''}${pct}%`,
      isPositive: diff >= 0,
      status,
      icon,
      sparkline
    };
  };

  const sensors = [
    getSensorStats('temperature', 'Temperature', Thermometer, '°C', { min: 20, max: 28 }),
    getSensorStats('humidity_pe', 'Humidity', Droplets, '%', { min: 50, max: 75 }),
    getSensorStats('moisture_pe', 'Ambient Moisture', Cloud, '%', { min: 40, max: 80 }),
    getSensorStats('soil_moisture', 'Soil Moisture', Droplet, '%', { min: 50, max: 75 }),
    getSensorStats('soil_ph', 'Soil pH', FlaskConical, 'pH', { min: 5.8, max: 6.8 }),
    getSensorStats('light_intensity', 'Light Intensity', Sun, 'Lux', { min: 400, max: 1200 }),
    getSensorStats('water_flow_l', 'Water Flow', Activity, 'L/min', { min: 2.0, max: 5.0 }),
    getSensorStats('battery_status', 'Device Battery', Battery, '%'),
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {sensors.map((sensor) => {
        const Icon = sensor.icon;
        const isAttention = sensor.status === 'Attention' || sensor.status === 'Critical' || sensor.status === 'Low';
        return (
          <div
            key={sensor.id}
            className="bg-[#131c2e] border border-slate-800/80 hover:border-slate-700/80 p-5 rounded-2xl shadow-lg transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Top Row: Icon & Status */}
            <div className="flex items-center justify-between mb-4 z-10">
              <div className="p-3 rounded-xl bg-[#0a0f1a] border border-slate-800 text-[#00ff88] group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-medium border ${!isAttention
                    ? 'bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/30'
                    : sensor.status === 'Critical'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  }`}
              >
                {sensor.status}
              </span>
            </div>

            {/* Value Row */}
            <div className="mb-2 z-10">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{sensor.title}</p>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-2xl font-bold text-white tracking-tight">{sensor.value}</h3>
                <span
                  className={`text-xs font-semibold flex items-center ${sensor.isPositive ? 'text-[#00ff88]' : 'text-rose-400'
                    }`}
                >
                  {sensor.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {sensor.change}
                </span>
              </div>
            </div>

            {/* Sparkline Area */}
            <div className="h-12 w-full mt-2 -mb-2 z-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sensor.sparkline}>
                  <defs>
                    <linearGradient id={`gradient-${sensor.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isAttention ? '#f59e0b' : '#00ff88'} stopOpacity={0.4} />
                      <stop offset="100%" stopColor={isAttention ? '#f59e0b' : '#00ff88'} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke={isAttention ? '#f59e0b' : '#00ff88'}
                    strokeWidth={2}
                    fillOpacity={1}
                    fill={`url(#gradient-${sensor.id})`}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SensorCards;
