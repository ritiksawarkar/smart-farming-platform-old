import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { DashboardHeader } from '../../components/Dashboard';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, Mail, Calendar, Phone, ShieldAlert, Award, Server, Database, Key, CheckCircle, RefreshCw } from 'lucide-react';

const AdminProfile = () => {
  const { user } = useAuth();
  const [clearing, setClearing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const getInitials = (name) => {
    if (!name) return 'AD';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getJoinedDate = () => {
    if (user?.createdAt) {
      try {
        const date = new Date(user.createdAt);
        return 'Joined ' + date.toLocaleDateString([], { month: 'long', year: 'numeric' });
      } catch {
        return 'Joined July 2026';
      }
    }
    return 'Joined July 2026';
  };

  const clearMockRegistry = () => {
    setClearing(true);
    setTimeout(() => {
      // Clear mock users list in localstorage except admin
      const adminUser = {
        uid: "mock-admin-uid",
        email: "rebhedwip6@gmail.com",
        displayName: "Admin Dwip",
        phoneNumber: "9876543210",
        name: "Admin Dwip",
        phone: "9876543210",
        role: "admin",
        password: "framing123",
        createdAt: new Date().toISOString()
      };
      localStorage.setItem("mock_users_list", JSON.stringify([adminUser]));
      setClearing(false);
      setSuccessMsg('Mock registry cleared successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-[#0a0f1a] text-white font-sans selection:bg-[#00ff88] selection:text-black">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <DashboardHeader />

        <main className="p-6 md:p-8 space-y-8 flex-1 max-w-7xl w-full mx-auto">
          {/* Admin Header Info Card */}
          <div className="bg-[#131c2e] border border-slate-800/80 rounded-2xl p-6 shadow-lg relative overflow-hidden">
            {/* Background Banner Glow */}
            <div className="h-28 -mx-6 -mt-6 bg-gradient-to-r from-red-500/10 via-[#00ff88]/5 to-transparent border-b border-slate-800/60 mb-12 relative">
              <span className="absolute top-4 right-6 text-[11px] font-bold text-red-400 bg-red-400/10 px-3 py-1 rounded-full border border-red-500/30 flex items-center gap-1.5 shadow-md">
                <ShieldAlert className="w-3.5 h-3.5" /> Root System Administrator
              </span>
            </div>

            {/* Profile Header Block */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-20 px-2 mb-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-red-500 to-[#00ff88] p-0.5 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                  {user?.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt={user.displayName} 
                      className="w-full h-full object-cover rounded-[14px]"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0a0f1a] rounded-[14px] flex items-center justify-center font-black text-2xl text-red-400">
                      {getInitials(user?.displayName)}
                    </div>
                  )}
                </div>
                <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-red-500 ring-4 ring-[#131c2e] animate-pulse"></span>
              </div>

              {/* User Details */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white tracking-tight">{user?.displayName || 'Admin User'}</h2>
                <p className="text-sm text-red-400 font-semibold tracking-wide uppercase text-xs mt-1">Global System Manager</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mt-3">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-gray-500" />
                    {user?.email || 'rebhedwip6@gmail.com'}
                  </span>
                  {user?.phone && (
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-gray-500" />
                      {user.phone}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-500" />
                    {getJoinedDate()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* System Status Metrics Card */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-[#131c2e] border border-slate-800/80 rounded-2xl p-6 shadow-md">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
                  <Server className="w-5 h-5 text-red-400" /> Node & Server Operations
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#0a0f1a] border border-slate-800/60 p-4 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-400">Database Engine</p>
                      <p className="text-sm font-bold text-white mt-1">Firebase Firestore</p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
                  </div>

                  <div className="bg-[#0a0f1a] border border-slate-800/60 p-4 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-400">Auth Controller</p>
                      <p className="text-sm font-bold text-white mt-1">Firebase Authentication</p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
                  </div>

                  <div className="bg-[#0a0f1a] border border-slate-800/60 p-4 rounded-xl">
                    <p className="text-xs text-gray-400">Server Latency</p>
                    <p className="text-sm font-bold text-[#00ff88] mt-1">12ms (Optimal)</p>
                  </div>

                  <div className="bg-[#0a0f1a] border border-slate-800/60 p-4 rounded-xl">
                    <p className="text-xs text-gray-400">Environment Node</p>
                    <p className="text-sm font-bold text-blue-400 mt-1">Production-Mock Hybrid</p>
                  </div>
                </div>
              </div>

              {/* System Credentials summary */}
              <div className="bg-[#131c2e] border border-slate-800/80 rounded-2xl p-6 shadow-md">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <Key className="w-5 h-5 text-red-400" /> Admin Privileges & Directives
                </h3>
                <div className="space-y-3 mt-4">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/10 text-xs">
                    <ShieldCheck className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-white">Full Database Control</h4>
                      <p className="text-gray-400 mt-0.5">Admin has permissions to search all user records, query registrations, and verify active user configurations.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#00ff88]/5 border border-[#00ff88]/10 text-xs">
                    <ShieldCheck className="w-5 h-5 text-[#00ff88] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-white">User Registry Audits</h4>
                      <p className="text-gray-400 mt-0.5">Permission to inspect specific user profiles details such as name, email, phone numbers, and creation timestamps.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Admin Profile Actions Panel */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-[#131c2e] border border-slate-800/80 rounded-2xl p-6 shadow-md">
                <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                  <Database className="w-4.5 h-4.5 text-[#00ff88]" /> Developer Tools
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-6">
                  Use these tools to verify simulated datasets or flush the mock storage registry during code analysis.
                </p>

                <button
                  onClick={clearMockRegistry}
                  disabled={clearing}
                  className="w-full flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/25 border border-red-500/30 hover:border-red-500/50 text-red-400 hover:text-white py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${clearing ? 'animate-spin' : ''}`} />
                  {clearing ? 'Resetting Registry...' : 'Reset Mock User History'}
                </button>

                {successMsg && (
                  <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminProfile;
