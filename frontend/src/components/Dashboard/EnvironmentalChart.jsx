import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BarChart2, Calendar, Download } from 'lucide-react';
import { useTelemetry } from '../../context/TelemetryContext';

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
  const { history, loading } = useTelemetry();

  if (loading || history.length === 0) {
    return (
      <div className="bg-[#131c2e] border border-slate-800/80 p-6 rounded-2xl shadow-lg flex items-center justify-center h-full min-h-[300px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-[#00ff88] border-t-transparent animate-spin"></div>
          <p className="text-sm text-gray-400">Loading Telemetry History Chart...</p>
        </div>
      </div>
    );
  }

  // Parse history into chronological chart series (last 8 points)
  const chartData = history
    .slice(0, 8)
    .map(item => {
      let timeLabel = 'N/A';
      if (item.values_updated_at) {
        try {
          const date = new Date(item.values_updated_at);
          timeLabel = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch {
          timeLabel = item.values_updated_at;
        }
      }
      return {
        time: timeLabel,
        temp: item.temperature || 0,
        humidity: item.humidity_pe || 0
      };
    })
    .reverse();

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
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="neonGreenBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00ff88" stopOpacity={1} />
                <stop offset="100%" stopColor="#059669" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={{ stroke: '#334155' }} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 'auto']} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }} />
            <Bar dataKey="temp" fill="url(#neonGreenBar)" radius={[6, 6, 0, 0]} barSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EnvironmentalChart;
