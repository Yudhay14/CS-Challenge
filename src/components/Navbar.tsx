import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  Headphones, 
  Coins, 
  Sparkles,
  LogOut,
  User,
  ChevronDown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentUser, 
    logout,
    activeAgentTab,
    setActiveAgentTab
  } = useApp();

  const [showProfileMenu, setShowProfileMenu] = useState(false);

  if (!currentUser) return null;

  const isSupervisor = currentUser.role === 'supervisor';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 flex items-center justify-center shadow-md shadow-orange-500/20 text-white font-bold text-lg">
              CS
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 text-lg tracking-tight">CS Gamify</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center space-x-1 ${
                  isSupervisor 
                    ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                    : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                }`}>
                  {isSupervisor ? (
                    <>
                      <ShieldCheck className="w-3 h-3" />
                      <span>Supervisor QA</span>
                    </>
                  ) : (
                    <>
                      <Headphones className="w-3 h-3" />
                      <span>Agent CS</span>
                    </>
                  )}
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">Customer Service Excellence & Rewards</p>
            </div>
          </div>

          {/* Quick Agent Navigation if in Agent Mode */}
          {!isSupervisor && (
            <nav className="hidden md:flex items-center space-x-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                id="nav-agent-dashboard"
                onClick={() => setActiveAgentTab('dashboard')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeAgentTab === 'dashboard'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dashboard
              </button>
              <button
                id="nav-agent-challenges"
                onClick={() => setActiveAgentTab('challenges')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                  activeAgentTab === 'challenges'
                    ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Challenge & Quiz</span>
              </button>
              <button
                id="nav-agent-rewards"
                onClick={() => setActiveAgentTab('rewards')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                  activeAgentTab === 'rewards'
                    ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/20'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Coins className="w-3.5 h-3.5" />
                <span>Claim Rewards</span>
              </button>
              <button
                id="nav-agent-history"
                onClick={() => setActiveAgentTab('history')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeAgentTab === 'history'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Riwayat Klaim
              </button>
              <button
                id="nav-agent-leaderboard"
                onClick={() => setActiveAgentTab('leaderboard')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeAgentTab === 'leaderboard'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Leaderboard
              </button>
            </nav>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Agent Points Counter Pill (highlighted in Agent mode) */}
            {!isSupervisor && (
              <div 
                onClick={() => setActiveAgentTab('rewards')}
                className="cursor-pointer group flex items-center space-x-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 px-3.5 py-1.5 rounded-full hover:border-amber-400 transition-all shadow-sm"
                title="Klik untuk melihat katalog reward"
              >
                <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs">
                  <Coins className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] uppercase font-bold text-amber-700 leading-none">Skor Poin</span>
                  <span className="text-sm font-extrabold text-amber-900 leading-tight">
                    {currentUser.points.toLocaleString('id-ID')} <span className="text-xs font-semibold text-amber-600">PTS</span>
                  </span>
                </div>
              </div>
            )}

            {/* Profile Info & Logout */}
            <div className="relative">
              <button
                id="btn-user-profile-menu"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 border border-slate-200/60 transition-all text-left"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className={`w-8 h-8 rounded-full object-cover ring-2 ${
                    isSupervisor ? 'ring-purple-400' : 'ring-orange-400'
                  }`}
                />
                <div className="hidden sm:block">
                  <div className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name}</div>
                  <div className="text-[10px] text-slate-500 leading-none">
                    {isSupervisor ? 'Supervisor QA' : currentUser.level}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Profile Dropdown with User Details and Logout */}
              {showProfileMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowProfileMenu(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 py-2 divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-4 py-3 bg-slate-50/50">
                      <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
                        <span>Departemen:</span>
                        <span className="font-semibold">{currentUser.department.split(' ')[0]}</span>
                      </div>
                      {!isSupervisor && (
                        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-600">
                          <span>Total Poin:</span>
                          <span className="font-bold text-amber-700">{currentUser.points} PTS</span>
                        </div>
                      )}
                    </div>

                    <div className="p-2">
                      <button
                        id="btn-logout"
                        onClick={() => {
                          setShowProfileMenu(false);
                          logout();
                        }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        <span>Keluar Akun (Logout)</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Direct Logout Button */}
            <button
              id="btn-nav-direct-logout"
              onClick={() => logout()}
              className="hidden lg:flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-all"
              title="Keluar dari akun saat ini"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

