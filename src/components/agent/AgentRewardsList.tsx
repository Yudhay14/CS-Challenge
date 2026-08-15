import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Coins, 
  Sparkles, 
  CheckCircle2, 
  Gift, 
  Lock, 
  ExternalLink, 
  ShoppingBag,
  Zap,
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';

export const AgentRewardsList: React.FC = () => {
  const { 
    rewards, 
    currentUser, 
    claimReward, 
    setActiveAgentTab 
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [successModal, setSuccessModal] = useState<{
    open: boolean;
    title: string;
    code: string;
    pointsSpent: number;
  } | null>(null);

  const categories = ['Semua', 'F&B Kuliner', 'Voucher Belanja', 'Gadget & Tech', 'Merchandise', 'Bonus & Cuti'];

  const filteredRewards = rewards.filter((r) => {
    if (selectedCategory === 'Semua') return true;
    return r.category === selectedCategory;
  });

  const handleClaim = (rewardId: string, rewardTitle: string, pointsReq: number) => {
    const result = claimReward(rewardId);
    if (result.success && result.claimCode) {
      setSuccessModal({
        open: true,
        title: rewardTitle,
        code: result.claimCode,
        pointsSpent: pointsReq,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-amber-500/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5" />
              <span>Katalog Reward & Hadiah CS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Tukarkan Poin Kerjamu Jadi Hadiah Nyata!
            </h1>
            <p className="text-sm text-amber-100 font-normal leading-relaxed">
              Pilih reward yang kamu inginkan di bawah ini. Selesaikan kuis dan raih tiket CSAT tinggi untuk terus mengumpulkan poin.
            </p>
          </div>

          {/* User Points Card in Banner */}
          <div className="bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl p-5 shrink-0 text-center sm:text-right flex flex-col items-center sm:items-end justify-center">
            <span className="text-xs font-bold text-amber-200 uppercase tracking-wider">Saldo Poin Kamu Saat Ini</span>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center font-black">
                <Coins className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {currentUser.points.toLocaleString('id-ID')}
              </span>
              <span className="text-sm font-bold text-amber-200">PTS</span>
            </div>
            <button
              onClick={() => setActiveAgentTab('challenges')}
              className="mt-3 text-xs bg-white text-amber-900 font-bold px-3.5 py-1.5 rounded-xl shadow-xs hover:bg-amber-50 transition-all flex items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Tambah Poin via Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none bg-white p-2 rounded-2xl border border-slate-200">
        <Filter className="w-4 h-4 text-slate-400 ml-2 shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
              selectedCategory === cat
                ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/20'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRewards.map((reward) => {
          const isAlreadyClaimed = currentUser.claimedRewardIds.includes(reward.id);
          const hasEnoughPoints = currentUser.points >= reward.pointsRequired;
          const isOutOfStock = reward.stock <= 0;

          return (
            <div
              key={reward.id}
              className={`bg-white rounded-3xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isAlreadyClaimed 
                  ? 'border-slate-200 shadow-xs opacity-90' 
                  : hasEnoughPoints 
                  ? 'border-amber-200 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/10' 
                  : 'border-slate-200 opacity-80'
              }`}
            >
              <div>
                {/* Reward Image Card Header */}
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden group">
                  <img
                    src={reward.imageUrl}
                    alt={reward.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  
                  {/* Category Pill on Image */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 backdrop-blur-md text-slate-800 shadow-xs">
                      {reward.category}
                    </span>
                  </div>

                  {/* Stock Status */}
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                      reward.stock > 0 
                        ? 'bg-slate-900/70 text-white backdrop-blur-xs' 
                        : 'bg-rose-500 text-white'
                    }`}>
                      {reward.stock > 0 ? `Tersisa ${reward.stock}` : 'Habis'}
                    </span>
                  </div>

                  {/* Required Points Badge Directly Below Image */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 px-3 py-1.5 bg-amber-500 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-amber-500/30">
                      <Coins className="w-4 h-4 fill-current" />
                      <span>{reward.pointsRequired.toLocaleString('id-ID')} Poin</span>
                    </div>

                    {isAlreadyClaimed && (
                      <span className="bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow-xs">
                        <Check className="w-3 h-3" />
                        <span>Telah Diklaim</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Reward Content Body */}
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-base text-slate-900 line-clamp-1 leading-snug">
                    {reward.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {reward.description}
                  </p>
                </div>
              </div>

              {/* Action Button & Point Deduction Logic */}
              <div className="p-5 pt-0">
                {/* State 1: Already Claimed by Agent -> Button turns GRAY and Disabled as requested */}
                {isAlreadyClaimed ? (
                  <button
                    disabled
                    className="w-full py-3 px-4 rounded-xl bg-slate-200 text-slate-500 font-bold text-xs flex items-center justify-center space-x-2 cursor-not-allowed border border-slate-300/60"
                  >
                    <CheckCircle2 className="w-4 h-4 text-slate-500" />
                    <span>Sudah Diklaim (Terklaim)</span>
                  </button>
                ) : isOutOfStock ? (
                  /* State 2: Out of Stock */
                  <button
                    disabled
                    className="w-full py-3 px-4 rounded-xl bg-slate-100 text-slate-400 font-bold text-xs flex items-center justify-center space-x-2 cursor-not-allowed"
                  >
                    <span>Stok Reward Habis</span>
                  </button>
                ) : hasEnoughPoints ? (
                  /* State 3: Point is Enough -> Active Clickable Button */
                  <button
                    id={`btn-claim-reward-${reward.id}`}
                    onClick={() => handleClaim(reward.id, reward.title, reward.pointsRequired)}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs shadow-md shadow-amber-500/25 active:scale-98 transition-all flex items-center justify-center space-x-2"
                  >
                    <Gift className="w-4 h-4" />
                    <span>Klaim Reward Ini (-{reward.pointsRequired} PTS)</span>
                  </button>
                ) : (
                  /* State 4: Insufficient Points -> Disabled Gray Button */
                  <div className="space-y-1.5">
                    <button
                      disabled
                      className="w-full py-3 px-4 rounded-xl bg-slate-100 text-slate-400 font-bold text-xs flex items-center justify-center space-x-2 cursor-not-allowed border border-slate-200"
                    >
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Poin Kurang ({reward.pointsRequired - currentUser.points} PTS Lagi)</span>
                    </button>
                    <button
                      onClick={() => setActiveAgentTab('challenges')}
                      className="w-full text-center text-[11px] text-orange-600 hover:underline font-semibold flex items-center justify-center space-x-1"
                    >
                      <span>Kerjakan Quiz untuk kumpulkan poin</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Claim Success Celebration Modal */}
      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-2xl border border-amber-100 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-xl shadow-amber-500/30">
              <Gift className="w-10 h-10 animate-bounce" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
                ✓ Penukaran Poin Berhasil
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 pt-2">
                Selamat! Reward Berhasil Diklaim
              </h3>
              <p className="text-xs text-slate-600">
                Poin sebesar <strong className="text-amber-900">{successModal.pointsSpent} PTS</strong> telah dipotong dari saldo akunmu. Tombol reward kini telah berubah menjadi status klaim.
              </p>
            </div>

            {/* Voucher Code Box */}
            <div className="bg-slate-50 border-2 border-dashed border-amber-300 rounded-2xl p-4 space-y-1">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Kode Voucher / Klaim Digital</div>
              <div className="font-mono text-xl font-extrabold text-slate-900 tracking-widest selection:bg-amber-200">
                {successModal.code}
              </div>
              <div className="text-[11px] text-slate-500">Tunjukkan kode ini ke Supervisor atau bagian HR & Admin CS</div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
              <button
                onClick={() => {
                  setSuccessModal(null);
                  setActiveAgentTab('history');
                }}
                className="w-full sm:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
              >
                Lihat Riwayat Klaim
              </button>
              <button
                onClick={() => setSuccessModal(null)}
                className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
