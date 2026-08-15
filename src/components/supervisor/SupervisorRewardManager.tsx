import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Gift, Plus, Trash2, Coins, Edit3, ShoppingBag } from 'lucide-react';
import { CreateRewardModal } from './CreateRewardModal';

export const SupervisorRewardManager: React.FC = () => {
  const { rewards, deleteReward, editReward } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStockUpdate = (id: string, currentStock: number, change: number) => {
    const newStock = Math.max(0, currentStock + change);
    editReward(id, { stock: newStock });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center space-x-2">
            <Gift className="w-6 h-6 text-amber-500" />
            <span>Manajemen Katalog Hadiah (Rewards)</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Supervisor dapat menambah merchandise baru, menyesuaikan poin yang dibutuhkan, dan memantau stok reward.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center space-x-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Reward Baru</span>
        </button>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rewards.map((reward) => (
          <div key={reward.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between shadow-xs">
            <div>
              <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                <img
                  src={reward.imageUrl}
                  alt={reward.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-md text-slate-800">
                    {reward.category}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center space-x-1 px-3 py-1 bg-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-md">
                    <Coins className="w-3.5 h-3.5 fill-current" />
                    <span>{reward.pointsRequired} Poin</span>
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="font-bold text-base text-slate-900 line-clamp-1">{reward.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{reward.description}</p>
                <div className="text-[11px] text-slate-400">
                  Telah ditukar oleh Agent: <strong className="text-purple-700">{reward.claimedCount} kali</strong>
                </div>
              </div>
            </div>

            {/* Supervisor Controls */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              {/* Stock controller */}
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 font-semibold">Stok:</span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleStockUpdate(reward.id, reward.stock, -1)}
                    className="w-6 h-6 rounded-md bg-white border border-slate-300 text-xs font-bold hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-extrabold text-slate-800">{reward.stock}</span>
                  <button
                    onClick={() => handleStockUpdate(reward.id, reward.stock, 1)}
                    className="w-6 h-6 rounded-md bg-white border border-slate-300 text-xs font-bold hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  if (confirm(`Hapus reward "${reward.title}" dari katalog?`)) {
                    deleteReward(reward.id);
                  }
                }}
                className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                title="Hapus Reward"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <CreateRewardModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
