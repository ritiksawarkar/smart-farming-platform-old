import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Sprout, Sliders, FileText, Settings, ShieldCheck, LogOut, User } from 'lucide-react';
import logo from '../assets/logo.png';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { logout, user } = useAuth();

  const isAdmin = user?.role === 'admin';

  const navItems = isAdmin
    ? [
        { name: 'Admin Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Admin Profile', path: '/profile', icon: User },
        { name: 'Settings', path: '/settings', icon: Settings },
      ]
    : [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Grow Rooms', path: '/grow-rooms', icon: Sprout },
        { name: 'Controls', path: '/controls', icon: Sliders },
        { name: 'Reports', path: '/reports', icon: FileText },
        { name: 'Settings', path: '/settings', icon: Settings },
      ];

  return (
    <aside className="w-64 bg-[#0d1424] border-r border-slate-800/80 flex flex-col justify-between h-screen sticky top-0 z-30 select-none">
      <div>
        {/* Logo Section */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-800/60">
          <div className="w-10 h-10 rounded-xl bg-[#00ff88]/5 border border-[#00ff88]/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,255,136,0.15)] overflow-hidden">
            <img src={logo} alt="कृषीDristi Logo" className="w-8 h-8 object-contain scale-110" />
          </div>
          <div>
            <h1 className="font-bold text-[17px] tracking-wide text-white flex items-center gap-1">
              कृषीDristi <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#00ff88] text-black">PRO</span>
            </h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Smart Farm OS</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/');
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                    ? 'bg-[#00ff88]/10 text-[#00ff88] border-l-4 border-[#00ff88] shadow-[0_0_20px_rgba(0,255,136,0.15)] font-semibold'
                    : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
                  }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#00ff88]' : 'text-gray-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sign Out Section */}
      <div className="px-4 mt-auto">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 cursor-pointer"
        >
          <LogOut className="w-5 h-5 text-red-400" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* System Status at Bottom */}
      <div className="p-4 m-4 rounded-xl bg-[#131c2e] border border-slate-800 flex items-center gap-3 shadow-inner">
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff88] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00ff88]"></span>
        </div>
        <div>
          <div className="text-xs font-semibold text-white flex items-center gap-1">
            System Online <ShieldCheck className="w-3.5 h-3.5 text-[#00ff88]" />
          </div>
          <div className="text-[11px] text-gray-400">Telemetry v4.2 • Live</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
