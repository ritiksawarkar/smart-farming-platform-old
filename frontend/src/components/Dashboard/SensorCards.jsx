import React from 'react';
import { Thermometer, Droplets, FlaskConical, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

const sensorData = [
  {
    id: 'temp',
    title: 'Temperature',
    value: '24.2 °C',
    change: '+1.2%',
    isPositive: true,
    status: 'Optimal',
    icon: Thermometer,
    sparkline: [
      { v: 22 }, { v: 22.5 }, { v: 23 }, { v: 23.8 }, { v: 23.5 }, { v: 24 }, { v: 24.2 }
    ]
  },
  {
    id: 'humidity',
    title: 'Humidity',
    value: '68.5 %',
    change: '-0.8%',
    isPositive: true,
    status: 'Stable',
    icon: Droplets,
    sparkline: [
      { v: 72 }, { v: 71 }, { v: 70 }, { v: 69.5 }, { v: 69 }, { v: 68.8 }, { v: 68.5 }
    ]
  },
  {
    id: 'ph',
    title: 'Soil pH',
    value: '6.4 pH',
    change: '+0.1%',
    isPositive: true,
    status: 'Ideal',
    icon: FlaskConical,
    sparkline: [
      { v: 6.2 }, { v: 6.2 }, { v: 6.3 }, { v: 6.3 }, { v: 6.4 }, { v: 6.4 }, { v: 6.4 }
    ]
  },
  {
    id: 'flow',
    title: 'Flow Rate',
    value: '4.2 L/min',
    change: '-2.4%',
    isPositive: false,
    status: 'Attention',
    icon: Activity,
    sparkline: [
      { v: 4.8 }, { v: 4.6 }, { v: 4.5 }, { v: 4.3 }, { v: 4.4 }, { v: 4.1 }, { v: 4.2 }
    ]
  }
];

const SensorCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {sensorData.map((sensor) => {
        const Icon = sensor.icon;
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
                className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
                  sensor.isPositive
                    ? 'bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/30'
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
                  className={`text-xs font-semibold flex items-center ${
                    sensor.isPositive ? 'text-[#00ff88]' : 'text-rose-400'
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
                      <stop offset="0%" stopColor={sensor.isPositive ? '#00ff88' : '#f43f5e'} stopOpacity={0.4} />
                      <stop offset="100%" stopColor={sensor.isPositive ? '#00ff88' : '#f43f5e'} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke={sensor.isPositive ? '#00ff88' : '#f43f5e'}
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
