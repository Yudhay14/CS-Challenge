import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Coins, 
  Sparkles, 
  Trophy, 
  ArrowRight, 
  CheckCircle2, 
  Flame, 
  Gift, 
  Headphones, 
  Star, 
  Play
} from 'lucide-react';

export const AgentDashboard: React.FC = () => {
  const { 
    currentUser, 
    quizzes, 
    rewards, 
    quizHistories, 
    claims, 
    setActiveAgentTab, 
    openQuizModal 
  } = useApp();

  if (!currentUser) return null;

  const userQuizHistories = quizHistories.filter(
    (h) => String(h.userId) === String(currentUser.id) || h.agentName === currentUser.name
  );
  const userClaims = claims.filter(
    (c) => String(c.userId) === String(currentUser.id) || c.agentName === currentUser.name
  );
  
  // Available active quizzes
  const completedIds = userQuizHistories.filter(h => h.passed).map(h => h.quizId);
  const availableQuizzes = quizzes.filter((q) => q.isActive && !completedIds.includes(q.id));

  // Rewards within reach (point required <= currentUser.points)
  const affordableRewards = rewards.filter((r) => r.pointsRequired <= currentUser.points);

  return (
    <div className="space-y-6">
      {/* Hero Agent Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 top-0 w-40 h-40 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Agent info */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-amber-400/30 shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1 rounded-lg shadow-xs text-[10px] font-bold flex items-center space-x-0.5">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span>Online</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{currentUser.level}</span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-white/10 text-slate-300">{currentUser.department}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Halo, {currentUser.name}! 👋
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Semangat memberikan layanan terbaik hari ini. Kerjakan challenge kuis dan kumpulkan poinmu!
              </p>
            </div>
          </div>

          {/* Large Point Score Card */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-0.5 rounded-3xl shadow-xl shadow-orange-500/15 w-full sm:w-auto">
            <div className="bg-slate-900/90 backdrop-blur-xl rounded-[23px] p-5 text-center sm:text-right min-w-[240px]">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center justify-center sm:justify-end space-x-1">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>Total Poin Reward</span>
              </span>
              <div className="flex items-baseline justify-center sm:justify-end space-x-2 mt-1">
                <span className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-amber-100">
                  {currentUser.points.toLocaleString('id-ID')}
                </span>
                <span className="text-sm font-bold text-amber-400">PTS</span>
              </div>
              <div className="mt-3 flex items-center justify-center sm:justify-end space-x-2">
                <button
                  id="btn-claim-rewards-hero"
                  onClick={() => setActiveAgentTab('rewards')}
                  className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-transform active:scale-95 flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Gift className="w-3.5 h-3.5 fill-current" />
                  <span>Klaim Rewards</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CS Operational Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800 text-xs">
          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
            <span className="text-slate-400 block text-[11px]">Tiket CS Diselesaikan</span>
            <div className="text-lg font-bold text-white mt-0.5 flex items-center space-x-1.5">
              <Headphones className="w-4 h-4 text-emerald-400" />
              <span>{currentUser.totalTicketsResolved} Tiket</span>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
            <span className="text-slate-400 block text-[11px]">Kepuasan Pelanggan (CSAT)</span>
            <div className="text-lg font-bold text-white mt-0.5 flex items-center space-x-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <span>{currentUser.csatScore} / 5.0</span>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
            <span className="text-slate-400 block text-[11px]">Quiz Diselesaikan</span>
            <div className="text-lg font-bold text-white mt-0.5 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-400" />
              <span>{userQuizHistories.length} Quiz</span>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
            <span className="text-slate-400 block text-[11px]">Total Reward Ditukar</span>
            <div className="text-lg font-bold text-white mt-0.5 flex items-center space-x-1.5">
              <Gift className="w-4 h-4 text-purple-400" />
              <span>{userClaims.length} Voucher</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Core Gateways: "Menu Challenge" & "Menu Claim Rewards" */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card Gateway 1: Challenge & Quiz */}
        <div 
          id="card-gateway-quiz"
          onClick={() => setActiveAgentTab('challenges')}
          className="cursor-pointer group bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-6 border-2 border-orange-200 hover:border-orange-400 transition-all shadow-xs hover:shadow-xl hover:shadow-orange-500/10 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/30 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full shadow-xs">
                {availableQuizzes.length} Quiz Aktif
              </span>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors">
                Menu Challenge & Quiz
              </h2>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Jawab quiz studi kasus penanganan komplain & SOP CS dengan batas waktu hitung mundur. Jawaban benar langsung dihadiahi poin ke database!
              </p>
            </div>

            {/* Quick Challenge Preview List */}
            {availableQuizzes.slice(0, 2).map((q) => (
              <div 
                key={q.id}
                onClick={(e) => {
                  e.stopPropagation();
                  openQuizModal(q.id);
                }}
                className="bg-white p-3 rounded-2xl border border-orange-200/80 flex items-center justify-between hover:bg-orange-50 transition-colors"
              >
                <div className="space-y-0.5 pr-2">
                  <div className="text-xs font-bold text-slate-800 line-clamp-1">{q.title}</div>
                  <div className="text-[11px] text-slate-500 flex items-center space-x-2">
                    <span>⏱️ {q.timeLimitSeconds}s</span>
                    <span>•</span>
                    <span className="font-semibold text-amber-700">+{q.pointsReward} PTS</span>
                  </div>
                </div>
                <button className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-lg shrink-0 flex items-center space-x-1 shadow-xs cursor-pointer">
                  <Play className="w-3 h-3 fill-current" />
                  <span>Mulai</span>
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-orange-200/60 flex items-center justify-between text-xs font-bold text-orange-700">
            <span>Buka Semua Challenge Kuis</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card Gateway 2: Claim Rewards */}
        <div 
          id="card-gateway-rewards"
          onClick={() => setActiveAgentTab('rewards')}
          className="cursor-pointer group bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all shadow-xs hover:shadow-xl hover:shadow-amber-500/10 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-md shadow-amber-500/30 group-hover:scale-110 transition-transform font-black">
                <Gift className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 bg-amber-500 text-slate-950 text-xs font-black rounded-full shadow-xs">
                {affordableRewards.length} Bisa Diklaim
              </span>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-amber-700 transition-colors">
                Menu Claim Rewards
              </h2>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Tukarkan poin akumulasimu dengan voucher belanja minimarket, saldo e-wallet, voucher kopi Starbucks, hingga cuti berbayar ekstra.
              </p>
            </div>

            {/* Quick Reward Preview Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              {rewards.slice(0, 2).map((r) => (
                <div key={r.id} className="bg-white p-2.5 rounded-2xl border border-amber-200/80 space-y-1.5">
                  <img
                    src={r.imageUrl}
                    alt={r.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-20 rounded-xl object-cover"
                  />
                  <div className="font-bold text-xs text-slate-800 line-clamp-1">{r.title}</div>
                  <div className="text-[11px] font-extrabold text-amber-700">🪙 {r.pointsRequired} Poin</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-amber-200/60 flex items-center justify-between text-xs font-bold text-amber-800">
            <span>Buka Katalog Penukaran Hadiah</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </div>

      {/* Recent Accomplishments & Quiz History */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="font-extrabold text-base text-slate-900">Aktivitas Terakhir Kamu</h3>
          </div>
          <button
            onClick={() => setActiveAgentTab('history')}
            className="text-xs font-bold text-orange-600 hover:underline cursor-pointer"
          >
            Lihat Semua
          </button>
        </div>

        {userQuizHistories.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs">
            Belum ada aktivitas kuis. Kerjakan challenge kuis pertamamu sekarang untuk mendapatkan poin!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {userQuizHistories.slice(0, 3).map((hist) => (
              <div key={hist.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    hist.passed ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                  }`}>
                    {hist.passed ? <CheckCircle2 className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="font-bold text-slate-800">{hist.quizTitle}</div>
                    <div className="text-[11px] text-slate-400">{hist.completedAt} • Skor {hist.score}/{hist.totalQuestions}</div>
                  </div>
                </div>
                <div className="font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                  +{hist.pointsEarned} PTS
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
