import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Coins, Star, Headphones, CheckCircle2, Award } from 'lucide-react';

export const SupervisorAgentLeaderboard: React.FC = () => {
  const { users } = useApp();

  const agentUsers = users
    .filter((u) => u.role === 'agent')
    .sort((a, b) => b.points - a.points);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-3 pb-6 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Monitoring Kinerja & Poin Tim Agent CS
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Pantau poin yang telah dikumpulkan, kuis yang berhasil diselesaikan, dan performa CSAT setiap agent.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          {agentUsers.map((agent, index) => (
            <div key={agent.id} className="bg-slate-50 rounded-3xl p-5 border border-slate-200 space-y-4">
              <div className="flex items-center space-x-3">
                <img src={agent.avatar} alt={agent.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-200" />
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-bold text-sm text-slate-900">{agent.name}</span>
                    <span className="text-[10px] bg-purple-100 text-purple-800 px-1.5 py-0.2 rounded-md font-bold">
                      Rank #{index + 1}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500">{agent.level}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{agent.email}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Saldo Poin</span>
                  <span className="text-sm font-extrabold text-amber-700">{agent.points} PTS</span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">CSAT Score</span>
                  <span className="text-sm font-bold text-slate-800">⭐ {agent.csatScore}</span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Tiket Selesai</span>
                  <span className="text-sm font-bold text-slate-800">{agent.totalTicketsResolved}</span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Quiz Lulus</span>
                  <span className="text-sm font-bold text-slate-800">{agent.completedQuizIds.length}</span>
                </div>
              </div>

              <div className="py-2 px-3 bg-white rounded-xl border border-slate-200 text-xs flex items-center justify-between text-slate-600">
                <span className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[11px] font-semibold">Status Otorisasi</span>
                </span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  Agent Terverifikasi
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

