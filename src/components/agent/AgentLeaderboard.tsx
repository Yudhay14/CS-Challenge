import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trophy, Medal, Crown, Star, Headphones, Coins } from 'lucide-react';

export const AgentLeaderboard: React.FC = () => {
  const { users, currentUser } = useApp();

  const agentUsers = users
    .filter((u) => u.role === 'agent')
    .sort((a, b) => b.points - a.points);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-3 pb-6 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Papan Peringkat CS Agents (Leaderboard)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Peringkat agen customer service berdasarkan perolehan poin dari kuis tantangan dan performa CSAT.
            </p>
          </div>
        </div>

        {/* Top 3 Podium Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
          {agentUsers.slice(0, 3).map((agent, index) => {
            const podiumColors = [
              { bg: 'from-amber-400 to-yellow-500', border: 'border-amber-300', icon: <Crown className="w-6 h-6 text-amber-500" />, rank: 'Juara 1' },
              { bg: 'from-slate-300 to-slate-400', border: 'border-slate-300', icon: <Medal className="w-6 h-6 text-slate-400" />, rank: 'Juara 2' },
              { bg: 'from-amber-700 to-orange-800', border: 'border-amber-600', icon: <Medal className="w-6 h-6 text-orange-600" />, rank: 'Juara 3' },
            ][index];

            return (
              <div
                key={agent.id}
                className={`relative rounded-3xl p-5 border text-center flex flex-col items-center justify-between ${
                  agent.id === currentUser.id
                    ? 'bg-amber-50/60 border-amber-400 ring-2 ring-amber-300'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="space-y-2 flex flex-col items-center">
                  <div className="p-1 rounded-2xl bg-slate-50 border border-slate-200">
                    {podiumColors.icon}
                  </div>
                  <div className="relative">
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      className="w-16 h-16 rounded-full object-cover ring-4 ring-slate-100 shadow-md"
                    />
                    <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 line-clamp-1">{agent.name}</h3>
                    <p className="text-[11px] text-slate-400">{agent.department}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 w-full space-y-1">
                  <div className="flex items-center justify-center space-x-1 font-extrabold text-amber-700 text-base">
                    <Coins className="w-4 h-4 text-amber-500" />
                    <span>{agent.points.toLocaleString('id-ID')} PTS</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    ⭐ CSAT: {agent.csatScore} • 🎧 {agent.totalTicketsResolved} Tiket
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-y border-slate-200">
              <tr>
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Agent CS</th>
                <th className="py-3 px-4">Tier / Level</th>
                <th className="py-3 px-4">Tiket Selesai</th>
                <th className="py-3 px-4">CSAT Rating</th>
                <th className="py-3 px-4 text-right">Total Poin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {agentUsers.map((agent, idx) => {
                const isCurrent = agent.id === currentUser.id;
                return (
                  <tr key={agent.id} className={isCurrent ? 'bg-amber-50/70 font-semibold' : 'hover:bg-slate-50/60'}>
                    <td className="py-3 px-4 font-bold text-slate-700">#{idx + 1}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2.5">
                        <img src={agent.avatar} alt={agent.name} className="w-7 h-7 rounded-full object-cover" />
                        <div>
                          <div className="font-bold text-slate-900 flex items-center space-x-1">
                            <span>{agent.name}</span>
                            {isCurrent && <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded-md font-bold">Kamu</span>}
                          </div>
                          <div className="text-[10px] text-slate-400">{agent.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{agent.level}</td>
                    <td className="py-3 px-4 text-slate-600">{agent.totalTicketsResolved} Tiket</td>
                    <td className="py-3 px-4 text-slate-600 flex items-center space-x-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                      <span>{agent.csatScore}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-extrabold text-amber-700 text-sm">
                      {agent.points.toLocaleString('id-ID')} PTS
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
