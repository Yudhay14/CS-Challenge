import React from 'react';
import { useApp } from '../../context/AppContext';
import { SupervisorSidebar } from './SupervisorSidebar';
import { SupervisorOverview } from './SupervisorOverview';
import { SupervisorQuizManager } from './SupervisorQuizManager';
import { SupervisorRewardManager } from './SupervisorRewardManager';
import { SupervisorClaimsLog } from './SupervisorClaimsLog';
import { SupervisorAgentLeaderboard } from './SupervisorAgentLeaderboard';

export const SupervisorLayout: React.FC = () => {
  const { activeSupervisorTab } = useApp();

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-slate-100">
      {/* Persistent Left Sidebar */}
      <SupervisorSidebar />

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl">
        {activeSupervisorTab === 'overview' && <SupervisorOverview />}
        {activeSupervisorTab === 'quizzes' && <SupervisorQuizManager />}
        {activeSupervisorTab === 'rewards' && <SupervisorRewardManager />}
        {activeSupervisorTab === 'claims' && <SupervisorClaimsLog />}
        {activeSupervisorTab === 'leaderboard' && <SupervisorAgentLeaderboard />}
      </main>
    </div>
  );
};
