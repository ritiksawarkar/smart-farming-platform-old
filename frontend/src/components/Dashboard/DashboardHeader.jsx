import React from 'react';
import { Search, Bell, ChevronDown, Building2, Wifi, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTelemetry } from '../../context/TelemetryContext';
import { useAuth } from '../../context/AuthContext';

const DashboardHeader = () => {
  const { telemetry, isMockMode, activeSensorId } = useTelemetry();
  const { user } = useAuth();

  const getInitials = (name) => {
    if (!name) return 'US';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return 'N/A';
    try {
      const date = new Date(timeStr);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return timeStr;
    }
  };

  return (
    <header className="bg-[#0d1424]/80 backdrop-blur-md border-b border-slate-800/80 px-8 py-4 flex items-center justify-between sticky top-0 z-20">
      {/* Facility Name */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-[#131c2e] border border-slate-700/60 text-[#00ff88]">
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">Facility #04 - Hydroponics Alpha</h2>
          <div className="text-xs text-gray-400 flex flex-wrap items-center gap-x-2 gap-y-1 mt-0.5">
            <span className="font-mono text-emerald-400 font-semibold">{activeSensorId}</span>
            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
            <span>Last Sync: {telemetry ? formatTime(telemetry.values_updated_at) : 'Connecting...'}</span>
            <span className="w-1 h-1 rounded-full bg-gray-600"></span>

            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${isMockMode
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                : 'bg-emerald-500/10 text-[#00ff88] border-[#00ff88]/30'
              }`}>
              {isMockMode ? <WifiOff className="w-2.5 h-2.5" /> : <Wifi className="w-2.5 h-2.5" />}
              {isMockMode ? 'Simulated Feed' : 'Firestore Live'}
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar & Actions */}
      <div className="flex items-center gap-6">
        <div className="relative w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search sensors, metrics, alerts..."
            className="w-full bg-[#131c2e] text-sm text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-xl border border-slate-700/60 focus:outline-none focus:border-[#00ff88] focus:ring-1 focus:ring-[#00ff88] transition-all"
          />
        </div>

        {/* Notification Bell */}
        <button className="relative p-2.5 rounded-xl bg-[#131c2e] text-gray-300 hover:text-white border border-slate-700/60 hover:border-slate-600 transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#00ff88] ring-4 ring-[#0d1424]"></span>
        </button>

        {/* User Avatar */}
        <Link to="/profile" className="flex items-center gap-3 pl-2 border-l border-slate-800 hover:opacity-90 transition-opacity">
          {user?.photoURL ? (
            <img 
              src={user.photoURL} 
              alt={user.displayName} 
              className="w-10 h-10 rounded-xl border border-[#00ff88]/50 object-cover shadow-[0_0_10px_rgba(0,255,136,0.2)]" 
            />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00ff88]/30 to-emerald-600/30 border border-[#00ff88]/50 flex items-center justify-center font-bold text-[#00ff88] shadow-[0_0_10px_rgba(0,255,136,0.2)]">
              {getInitials(user?.displayName)}
            </div>
          )}
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-white leading-none">{user?.displayName || 'User'}</p>
            <p className="text-xs text-gray-400 mt-1 max-w-[150px] truncate">{user?.email || 'Operator'}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
        </Link>
      </div>
    </header>
  );
};

export default DashboardHeader;
