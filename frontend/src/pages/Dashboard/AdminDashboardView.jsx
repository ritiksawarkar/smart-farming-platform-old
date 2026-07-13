import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, ShieldCheck, Mail, Calendar, Phone, Activity, Search, RefreshCw, X, ShieldAlert, Award, Hash, Key } from 'lucide-react';

const AdminDashboardView = () => {
  const { fetchAllUsers } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const loadUsersList = async () => {
    setLoading(true);
    try {
      const usersData = await fetchAllUsers();
      // Sort by creation date descending
      const sorted = [...usersData].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setUsers(sorted);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsersList();
  }, []);

  const filteredUsers = users.filter(u => {
    const term = searchQuery.toLowerCase();
    return (
      (u.name || '').toLowerCase().includes(term) ||
      (u.email || '').toLowerCase().includes(term) ||
      (u.phone || '').toLowerCase().includes(term)
    );
  });

  const getInitials = (name) => {
    if (!name) return 'US';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Helper to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString([], {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <main className="p-6 md:p-8 space-y-8 flex-1 max-w-7xl w-full mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Admin Control Panel</h1>
          <p className="text-gray-400 text-sm mt-1">Manage global crop operators, credentials registry, and system database logs.</p>
        </div>
        <button 
          onClick={loadUsersList}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-[#131c2e] hover:bg-[#1b2740] border border-slate-800 hover:border-slate-700 text-gray-300 hover:text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Reload Registry
        </button>
      </div>

      {/* Stats Matrix Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#131c2e] border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 relative overflow-hidden">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white leading-none">{users.length}</h3>
            <p className="text-xs text-gray-400 mt-2 font-medium">Total Registered Users</p>
          </div>
          <div className="absolute right-0 bottom-0 translate-y-3 translate-x-3 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl"></div>
        </div>

        <div className="bg-[#131c2e] border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 relative overflow-hidden">
          <div className="p-3 bg-[#00ff88]/10 text-[#00ff88] rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white leading-none">
              {users.filter(u => u.role === 'admin').length}
            </h3>
            <p className="text-xs text-gray-400 mt-2 font-medium">System Admins</p>
          </div>
          <div className="absolute right-0 bottom-0 translate-y-3 translate-x-3 w-16 h-16 bg-[#00ff88]/5 rounded-full blur-xl"></div>
        </div>

        <div className="bg-[#131c2e] border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 relative overflow-hidden">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white leading-none">
              {users.filter(u => {
                if (!u.createdAt) return false;
                const created = new Date(u.createdAt);
                const diffTime = Math.abs(new Date() - created);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                return diffDays <= 7;
              }).length}
            </h3>
            <p className="text-xs text-gray-400 mt-2 font-medium">New Users (Last 7 Days)</p>
          </div>
          <div className="absolute right-0 bottom-0 translate-y-3 translate-x-3 w-16 h-16 bg-blue-500/5 rounded-full blur-xl"></div>
        </div>

        <div className="bg-[#131c2e] border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 relative overflow-hidden">
          <div className="p-3 bg-teal-500/10 text-teal-400 rounded-xl">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white leading-none">Online</h3>
            <p className="text-xs text-gray-400 mt-2 font-medium">Database Node Status</p>
          </div>
          <div className="absolute right-0 bottom-0 translate-y-3 translate-x-3 w-16 h-16 bg-teal-500/5 rounded-full blur-xl"></div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-[#131c2e] border border-slate-800/80 rounded-2xl shadow-xl overflow-hidden">
        {/* Table Controls */}
        <div className="p-5 border-b border-slate-800/60 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-[#00ff88]" /> User Registration History
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by name, email..."
              className="w-full bg-[#0a0f1a] text-sm text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-[#00ff88] transition-all"
            />
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3">
              <RefreshCw className="w-8 h-8 text-[#00ff88] animate-spin" />
              <p className="text-gray-400 text-sm">Querying system database users...</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="py-20 text-center text-gray-400 text-sm">
              No matching user records found in registry.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0a0f1a]/50 text-xs text-gray-400 font-semibold border-b border-slate-800/80">
                  <th className="px-6 py-4">User Identity</th>
                  <th className="px-6 py-4">Contact Information</th>
                  <th className="px-6 py-4">Permission Level</th>
                  <th className="px-6 py-4">Registration Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {filteredUsers.map((u) => (
                  <tr key={u.uid} className="hover:bg-slate-800/10 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00ff88]/20 to-emerald-600/20 border border-[#00ff88]/30 flex items-center justify-center font-bold text-[#00ff88] shadow-sm">
                        {getInitials(u.name)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{u.name || 'Anonymous User'}</div>
                        <div className="text-xs text-gray-500 font-mono">ID: {u.uid.substring(0, 12)}...</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-300 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-gray-500" /> {u.email}
                      </div>
                      {u.phone && (
                        <div className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-gray-500" /> {u.phone}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {u.role === 'admin' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400 bg-red-400/10 px-2.5 py-1 rounded-full border border-red-500/20">
                          <ShieldAlert className="w-3 h-3" /> System Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                          <Award className="w-3 h-3" /> Crop Operator
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300 font-medium">
                      {formatDate(u.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedUser(u)}
                        className="bg-[#0a0f1a] hover:bg-[#00ff88]/10 border border-slate-800 hover:border-[#00ff88]/30 text-gray-300 hover:text-[#00ff88] px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer"
                      >
                        User Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div 
            className="bg-[#0d1424] border border-slate-800 rounded-3xl w-full max-w-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5.5 h-5.5 text-[#00ff88]" /> User Information Summary
              </h3>
              <button 
                onClick={() => setSelectedUser(null)}
                className="text-gray-400 hover:text-white p-1 bg-[#131c2e] hover:bg-[#1b2740] rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Profile Block */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#131c2e] border border-slate-800/60">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#00ff88] to-emerald-600 p-0.5 flex items-center justify-center">
                  <div className="w-full h-full bg-[#0a0f1a] rounded-[14px] flex items-center justify-center font-black text-xl text-[#00ff88]">
                    {getInitials(selectedUser.name)}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white leading-none">{selectedUser.name || 'N/A'}</h4>
                  <p className="text-xs font-semibold text-[#00ff88] mt-1.5 uppercase tracking-wider">
                    {selectedUser.role === 'admin' ? 'System Administrator' : 'Enterprise Operator'}
                  </p>
                </div>
              </div>

              {/* Information List */}
              <div className="space-y-3.5">
                <div className="flex justify-between items-center py-2 border-b border-slate-800/40 text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" /> Email Address
                  </span>
                  <span className="text-white font-medium">{selectedUser.email || 'N/A'}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800/40 text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" /> Phone Number
                  </span>
                  <span className="text-white font-medium">{selectedUser.phone || 'Not Provided'}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800/40 text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" /> Registered Date
                  </span>
                  <span className="text-white font-medium">{formatDate(selectedUser.createdAt)}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800/40 text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Hash className="w-4 h-4 text-gray-500" /> Database Unique ID (UID)
                  </span>
                  <span className="text-white font-mono text-xs max-w-[200px] truncate">{selectedUser.uid}</span>
                </div>

                {/* Account Password if present */}
                {selectedUser.password && (
                  <div className="flex justify-between items-center py-2 border-b border-slate-800/40 text-sm">
                    <span className="text-gray-400 flex items-center gap-2">
                      <Key className="w-4 h-4 text-gray-500" /> Account Password
                    </span>
                    <span className="text-[#00ff88] font-mono select-all bg-[#0a0f1a] px-2 py-0.5 rounded border border-slate-800">{selectedUser.password}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-800/80 bg-[#0a0f1a]/50 flex justify-end">
              <button 
                onClick={() => setSelectedUser(null)}
                className="bg-[#131c2e] hover:bg-[#1b2740] border border-slate-800 hover:border-slate-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Close Summary
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminDashboardView;
