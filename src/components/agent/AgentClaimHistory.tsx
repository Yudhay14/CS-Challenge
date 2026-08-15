import React from 'react';
import { useApp } from '../../context/AppContext';
import { Gift, CheckCircle2, Copy, Coins, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react';

export const AgentClaimHistory: React.FC = () => {
  const { claims, currentUser, setActiveAgentTab } = useApp();

  const userClaims = claims.filter((c) => c.agentId === currentUser.id);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    alert(`Kode klaim ${code} berhasil disalin ke clipboard!`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center space-x-2">
              <Gift className="w-6 h-6 text-amber-500" />
              <span>Riwayat Penukaran Rewards Kamu</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Daftar seluruh voucher dan hadiah yang telah kamu klaim menggunakan akumulasi poin kerja.
            </p>
          </div>
          <button
            onClick={() => setActiveAgentTab('rewards')}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs flex items-center space-x-1.5 self-start sm:self-auto"
          >
            <span>Katalog Rewards</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {userClaims.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto">
              <Gift className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-slate-700">Belum Ada Reward yang Diklaim</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Kumpulkan poin dengan menjawab kuis di Menu Challenge, lalu tukarkan dengan voucher favoritmu di Menu Claim Rewards.
            </p>
            <button
              onClick={() => setActiveAgentTab('challenges')}
              className="px-5 py-2.5 bg-orange-500 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              Mulai Kerjakan Quiz
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 mt-4">
            {userClaims.map((claim) => (
              <div key={claim.id} className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={claim.rewardImageUrl}
                    alt={claim.rewardTitle}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold">
                        {claim.status}
                      </span>
                      <span className="text-xs text-slate-400">{claim.claimedAt}</span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">{claim.rewardTitle}</h4>
                    <div className="text-xs text-amber-800 font-semibold flex items-center space-x-1">
                      <Coins className="w-3.5 h-3.5 text-amber-500" />
                      <span>-{claim.pointsSpent} Poin Terpotong</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <div className="text-left">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Kode Klaim Digital</div>
                    <div className="font-mono text-sm font-extrabold text-slate-800">{claim.claimCode}</div>
                  </div>
                  <button
                    onClick={() => copyCode(claim.claimCode)}
                    className="p-2 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-200 shadow-xs transition-colors"
                    title="Salin Kode"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
