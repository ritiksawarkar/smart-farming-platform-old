import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BarChart2, Calendar, Download } from 'lucide-react';

const analyticsData = [
  { time: '00:00', temp: 21.5, humidity: 65, light: 10 },
  { time: '03:00', temp: 21.0, humidity: 68, light: 10 },
  { time: '06:00', temp: 22.4, humidity: 70, light: 45 },
  { time: '09:00', temp: 24.8, humidity: 72, light: 85 },
  { time: '12:00', temp: 26.2, humidity: 64, light: 98 },
  { time: '15:00', temp: 25.5, humidity: 66, light: 92 },
  { time: '18:00', temp: 24.0, humidity: 69, light: 60 },
  { time: '21:00', temp: 22.8, humidity: 67, light: 15 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0a0f1a] border border-slate-700 p-3 rounded-xl shadow-2xl text-xs space-y-1">
        <p className="font-semibold text-gray-300 border-b border-slate-800 pb-1 mb-1">{`Time: ${label}`}</p>
        <p className="text-[#00ff88] font-medium">{`Temperature: ${payload[0].value} °C`}</p>
        <p className="text-emerald-400 font-medium">{`Humidity Index: ${payload[0].payload.humidity}%`}</p>
      </div>
    );
  }
  return null;
};

const EnvironmentalChart = () => {
  return (
    <div className="bg-[#131c2e] border border-slate-800/80 p-6 rounded-2xl shadow-lg flex flex-col justify-between h-full">
      {/* Chart Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-[#00ff88]" />
            <h3 className="text-lg font-bold text-white tracking-wide">24h Environmental Analytics</h3>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">Average hourly sensor readings across Grow Zone A</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#0a0f1a] px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-gray-300">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>Today (Live)</span>
          </div>
          <button className="p-2 bg-[#0a0f1a] hover:bg-slate-800 text-gray-400 hover:text-white rounded-lg border border-slate-800 transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="neonGreenBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00ff88" stopOpacity={1} />
                <stop offset="100%" stopColor="#059669" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={{ stroke: '#334155' }} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 30]} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }} />
            <Bar dataKey="temp" fill="url(#neonGreenBar)" radius={[6, 6, 0, 0]} barSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EnvironmentalChart;
