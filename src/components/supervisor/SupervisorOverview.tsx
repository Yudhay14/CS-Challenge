import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, 
  Sparkles, 
  Gift, 
  Coins, 
  TrendingUp, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  Headphones, 
  Star,
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';
import { CreateQuizModal } from './CreateQuizModal';
import { CreateRewardModal } from './CreateRewardModal';

export const SupervisorOverview: React.FC = () => {
  const { 
    users, 
    quizzes, 
    rewards, 
    claims, 
    quizHistories, 
    setActiveSupervisorTab 
  } = useApp();

  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [isRewardModalOpen, setIsRewardModalOpen] = useState(false);

  const agentUsers = users.filter((u) => u.role === 'agent');
  const totalPointsDistributed = agentUsers.reduce((acc, curr) => acc + curr.points, 0);
  const activeQuizzesCount = quizzes.filter((q) => q.isActive).length;
  const totalClaimsCount = claims.length;

  return (
    <div className="space-y-6">
      {/* Header with Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 font-bold">
              Supervisor Overview
            </span>
            <span className="text-xs text-slate-400">Live Analytics</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
            Dashboard Kontrol & Gamifikasi CS
          </h1>
          <p className="text-xs text-slate-500">
            Kelola tantangan kuis berwaktu, pantau akumulasi poin tim agent, dan approve klaim reward.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            id="btn-quick-create-quiz"
            onClick={() => setIsQuizModalOpen(true)}
            className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-md shadow-purple-600/20 active:scale-95 transition-all flex items-center space-x-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Buat Quiz Baru</span>
          </button>
          <button
            id="btn-quick-create-reward"
            onClick={() => setIsRewardModalOpen(true)}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center space-x-1.5"
          >
            <Gift className="w-4 h-4" />
            <span>Tambah Reward</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Tim Agent CS</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Headphones className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{agentUsers.length} Agent</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center space-x-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>100% Aktif Bulan Ini</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Poin Agent</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-900">
            {totalPointsDistributed.toLocaleString('id-ID')} <span className="text-sm font-semibold text-amber-600">PTS</span>
          </div>
          <div className="text-[11px] text-slate-500">Saldo aktif siap ditukar reward</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Quiz & Challenge Aktif</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{activeQuizzesCount} Tantangan</div>
          <div className="text-[11px] text-purple-600 font-semibold">Tersedia untuk dikerjakan agent</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Klaim Voucher</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Gift className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{totalClaimsCount} Klaim</div>
          <div className="text-[11px] text-emerald-600 font-semibold">Reward berhasil ditebus</div>
        </div>
      </div>

      {/* Two Columns: Live Quiz Submissions & Recent Claims Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Quiz Attempts */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="font-extrabold text-base text-slate-900">Hasil Pengerjaan Quiz Terkini</h3>
            </div>
            <button
              onClick={() => setActiveSupervisorTab('quizzes')}
              className="text-xs font-bold text-purple-600 hover:underline flex items-center space-x-1"
            >
              <span>Kelola Quiz</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {quizHistories.slice(0, 5).map((qh) => (
              <div key={qh.id} className="py-3 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-800 flex items-center space-x-1.5">
                    <span>{qh.agentName}</span>
                    <span className={`text-[10px] px-2 py-0.2 rounded-md font-bold ${
                      qh.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {qh.passed ? 'Lulus' : 'Gagal'}
                    </span>
                  </div>
                  <div className="text-slate-500 line-clamp-1">{qh.quizTitle}</div>
                  <div className="text-[10px] text-slate-400">
                    ⏱️ {qh.timeSpentSeconds}s • Skor: {qh.score}/{qh.totalQuestions} • {qh.completedAt}
                  </div>
                </div>
                <div className="font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                  +{qh.pointsEarned} PTS
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Claims Logs */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Gift className="w-5 h-5 text-amber-500" />
              <h3 className="font-extrabold text-base text-slate-900">Penukaran Reward Terbaru</h3>
            </div>
            <button
              onClick={() => setActiveSupervisorTab('claims')}
              className="text-xs font-bold text-purple-600 hover:underline flex items-center space-x-1"
            >
              <span>Lihat Semua Klaim</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {claims.slice(0, 5).map((claim) => (
              <div key={claim.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <img
                    src={claim.rewardImageUrl}
                    alt={claim.rewardTitle}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-800">{claim.agentName}</div>
                    <div className="text-slate-600 line-clamp-1 font-medium">{claim.rewardTitle}</div>
                    <div className="text-[10px] font-mono text-purple-700 font-bold">{claim.claimCode}</div>
                  </div>
                </div>
                <div className="text-right space-y-0.5">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                    {claim.status}
                  </span>
                  <div className="text-[11px] font-extrabold text-amber-800">-{claim.pointsSpent} PTS</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Modals */}
      <CreateQuizModal isOpen={isQuizModalOpen} onClose={() => setIsQuizModalOpen(false)} />
      <CreateRewardModal isOpen={isRewardModalOpen} onClose={() => setIsRewardModalOpen(false)} />
    </div>
  );
};
