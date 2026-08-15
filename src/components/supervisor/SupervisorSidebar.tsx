import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Sparkles, 
  Gift, 
  FileText, 
  Users, 
  ShieldCheck, 
  LogOut,
  RotateCcw
} from 'lucide-react';

export const SupervisorSidebar: React.FC = () => {
  const { 
    activeSupervisorTab, 
    setActiveSupervisorTab, 
    quizzes, 
    rewards, 
    claims,
    users,
    logout,
    resetAllData
  } = useApp();

  const navItems = [
    {
      id: 'overview',
      label: 'Ringkasan Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'quizzes',
      label: 'Kelola Quiz & Challenge',
      icon: Sparkles,
      badge: `${quizzes.length}`,
    },
    {
      id: 'rewards',
      label: 'Kelola Katalog Rewards',
      icon: Gift,
      badge: `${rewards.length}`,
    },
    {
      id: 'claims',
      label: 'Log Klaim & Voucher',
      icon: FileText,
      badge: `${claims.length}`,
    },
    {
      id: 'leaderboard',
      label: 'Kinerja Tim CS & Poin',
      icon: Users,
      badge: `${users.filter(u => u.role === 'agent').length}`,
    },
  ] as const;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 min-h-[calc(100vh-4rem)]">
      {/* Supervisor Profile Header in Sidebar */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-purple-300 shadow-md">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">Supervisor Panel</div>
            <div className="text-[11px] text-purple-400">Kontrol Bank Soal & Reward</div>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <div className="p-3 flex-1 space-y-1">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 py-2">
          Menu Otorisasi Supervisor
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSupervisorTab === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-${item.id}`}
              onClick={() => setActiveSupervisorTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25 font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-purple-700 text-purple-100' : 'bg-slate-800 text-slate-400'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Sidebar Footer with Logout & Reset */}
      <div className="p-4 border-t border-slate-800 space-y-2 bg-slate-950/60">
        <button
          id="sidebar-btn-logout"
          onClick={() => logout()}
          className="w-full py-2.5 px-3 bg-slate-800 hover:bg-rose-900/60 text-slate-200 hover:text-rose-200 font-bold text-xs rounded-xl border border-slate-700 transition-all flex items-center justify-center space-x-2"
        >
          <LogOut className="w-3.5 h-3.5 text-rose-400" />
          <span>Keluar dari Supervisor</span>
        </button>

        <button
          onClick={() => {
            if (confirm('Reset ulang data demo kuis, rewards, dan log klaim ke setelan awal?')) {
              resetAllData();
            }
          }}
          className="w-full py-1.5 px-3 text-slate-500 hover:text-slate-300 text-[11px] transition-colors flex items-center justify-center space-x-1.5"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Data Demo</span>
        </button>
      </div>
    </aside>
  );
};

