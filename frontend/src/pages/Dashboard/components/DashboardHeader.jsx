import React from 'react';
import { Search, Bell, ChevronDown, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardHeader = () => {
  return (
    <header className="bg-[#0d1424]/80 backdrop-blur-md border-b border-slate-800/80 px-8 py-4 flex items-center justify-between sticky top-0 z-20">
      {/* Facility Name */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-[#131c2e] border border-slate-700/60 text-[#00ff88]">
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">Facility #04 - Hydroponics Alpha</h2>
          <p className="text-xs text-gray-400 flex items-center gap-2">
            <span>Sector A-12</span>
            <span className="w-1 h-1 rounded-full bg-gray-500"></span>
            <span className="text-[#00ff88]">Optimal Climate</span>
          </p>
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00ff88]/30 to-emerald-600/30 border border-[#00ff88]/50 flex items-center justify-center font-bold text-[#00ff88] shadow-[0_0_10px_rgba(0,255,136,0.2)]">
            SV
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-white leading-none">Dr. Sarah Vance</p>
            <p className="text-xs text-gray-400 mt-1">Lead Agronomist</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
        </Link>
      </div>
    </header>
  );
};

export default DashboardHeader;
