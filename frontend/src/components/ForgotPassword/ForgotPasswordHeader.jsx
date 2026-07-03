import React from 'react';
import { Zap } from 'lucide-react';

const ForgotPasswordHeader = () => {
  return (
    <div className="text-center mb-6">
      <div className="inline-flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-[#00ff88]/10 border border-[#00ff88]/40 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,136,0.3)]">
          <Zap className="w-7 h-7 text-[#00ff88]" />
        </div>
      </div>
      <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
        AgriIntel <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#00ff88] text-black">PRO</span>
      </h1>
      <h2 className="text-xl font-bold text-gray-100 mt-4">Reset Your Password</h2>
      <p className="text-xs text-gray-400 mt-1">Verify your identity to access your Smart Farming Platform</p>
    </div>
  );
};

export default ForgotPasswordHeader;
