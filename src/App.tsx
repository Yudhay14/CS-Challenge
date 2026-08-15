import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { LoginPage } from './components/auth/LoginPage';
import { AgentDashboard } from './components/agent/AgentDashboard';
import { AgentChallengeList } from './components/agent/AgentChallengeList';
import { AgentRewardsList } from './components/agent/AgentRewardsList';
import { AgentClaimHistory } from './components/agent/AgentClaimHistory';
import { AgentLeaderboard } from './components/agent/AgentLeaderboard';
import { ActiveQuizModal } from './components/agent/ActiveQuizModal';
import { SupervisorLayout } from './components/supervisor/SupervisorLayout';
import { LayoutDashboard, Sparkles, Coins, Gift, Trophy } from 'lucide-react';

const MainContent: React.FC = () => {
  const { currentUser, isAuthenticated, activeAgentTab, setActiveAgentTab } = useApp();

  // If user is not logged in, show Login Screen
  if (!isAuthenticated || !currentUser) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900">
      {/* Top Universal Navbar */}
      <Navbar />

      {/* Conditional Layout Based on Role */}
      {currentUser.role === 'supervisor' ? (
        /* SUPERVISOR VIEW: With Sidebar + Supervisor Dashboard */
        <SupervisorLayout />
      ) : (
        /* AGENT VIEW: Pure Dashboard layout with Score, Challenge & Quiz, Claim Rewards */
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 mb-16 md:mb-6">
          {activeAgentTab === 'dashboard' && <AgentDashboard />}
          {activeAgentTab === 'challenges' && <AgentChallengeList />}
          {activeAgentTab === 'rewards' && <AgentRewardsList />}
          {activeAgentTab === 'history' && <AgentClaimHistory />}
          {activeAgentTab === 'leaderboard' && <AgentLeaderboard />}
        </main>
      )}

      {/* Mobile Bottom Navigation Bar for Agent View */}
      {currentUser.role === 'agent' && (
        <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-30 px-2 py-1.5 flex items-center justify-around shadow-lg">
          <button
            onClick={() => setActiveAgentTab('dashboard')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeAgentTab === 'dashboard' ? 'text-slate-900' : 'text-slate-400'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 mb-0.5" />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setActiveAgentTab('challenges')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeAgentTab === 'challenges' ? 'text-orange-600' : 'text-slate-400'
            }`}
          >
            <Sparkles className="w-5 h-5 mb-0.5" />
            <span>Challenge</span>
          </button>
          <button
            onClick={() => setActiveAgentTab('rewards')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeAgentTab === 'rewards' ? 'text-amber-600' : 'text-slate-400'
            }`}
          >
            <Coins className="w-5 h-5 mb-0.5" />
            <span>Rewards</span>
          </button>
          <button
            onClick={() => setActiveAgentTab('history')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeAgentTab === 'history' ? 'text-slate-900' : 'text-slate-400'
            }`}
          >
            <Gift className="w-5 h-5 mb-0.5" />
            <span>Riwayat</span>
          </button>
          <button
            onClick={() => setActiveAgentTab('leaderboard')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeAgentTab === 'leaderboard' ? 'text-slate-900' : 'text-slate-400'
            }`}
          >
            <Trophy className="w-5 h-5 mb-0.5" />
            <span>Ranking</span>
          </button>
        </nav>
      )}

      {/* Global Interactive Timed Quiz Modal */}
      <ActiveQuizModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
