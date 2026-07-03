import React from 'react';
import { Mail, Calendar, ShieldCheck, Sprout, AlertTriangle, FileSpreadsheet } from 'lucide-react';

const ProfileCard = () => {
  return (
    <div className="bg-[#131c2e] border border-slate-800/80 rounded-2xl p-6 shadow-lg relative overflow-hidden">
      {/* Background Banner Glow */}
      <div className="h-28 -mx-6 -mt-6 bg-gradient-to-r from-[#00ff88]/10 via-emerald-600/10 to-transparent border-b border-slate-800/60 mb-12 relative">
        <span className="absolute top-4 right-6 text-[11px] font-semibold text-[#00ff88] bg-[#00ff88]/10 px-3 py-1 rounded-full border border-[#00ff88]/30 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" /> Verified Agronomist
        </span>
      </div>

      {/* Profile Header Block */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-20 px-2 mb-6">
        {/* Avatar */}
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#00ff88] to-emerald-600 p-0.5 shadow-[0_0_20px_rgba(0,255,136,0.3)]">
            <div className="w-full h-full bg-[#0a0f1a] rounded-[14px] flex items-center justify-center font-black text-2xl text-[#00ff88]">
              SV
            </div>
          </div>
          <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#00ff88] ring-4 ring-[#131c2e]"></span>
        </div>

        {/* User Details */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white tracking-tight">Dr. Sarah Vance</h2>
          <p className="text-sm text-[#00ff88] font-semibold">Enterprise Operator</p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mt-2">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-gray-500" />
              s.vance@agriintel.io
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gray-500" />
              Joined March 2024
            </span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
        <div className="bg-[#0a0f1a] p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
          <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-white">12</p>
            <p className="text-xs text-gray-400">Total Grow Rooms</p>
          </div>
        </div>

        <div className="bg-[#0a0f1a] p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
          <div className="p-3 rounded-lg bg-amber-500/10 text-amber-400">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-white">3</p>
            <p className="text-xs text-gray-400">Active Alerts</p>
          </div>
        </div>

        <div className="bg-[#0a0f1a] p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
          <div className="p-3 rounded-lg bg-teal-500/10 text-teal-400">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-white">148</p>
            <p className="text-xs text-gray-400">Reports Generated</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
