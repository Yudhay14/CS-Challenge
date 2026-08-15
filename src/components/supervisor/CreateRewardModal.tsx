import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RewardItem } from '../../types';
import { X, Gift, Coins, Image, Plus } from 'lucide-react';

interface CreateRewardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateRewardModal: React.FC<CreateRewardModalProps> = ({ isOpen, onClose }) => {
  const { addReward } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pointsRequired, setPointsRequired] = useState(350);
  const [category, setCategory] = useState<RewardItem['category']>('Voucher Belanja');
  const [stock, setStock] = useState(10);
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80');

  const presetImages = [
    { label: 'Kopi / Minuman', url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80' },
    { label: 'E-Wallet / Uang', url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&auto=format&fit=crop&q=80' },
    { label: 'Headset / Tech', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80' },
    { label: 'Belanja / Mall', url: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&auto=format&fit=crop&q=80' },
    { label: 'Cinema XXI', url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80' },
    { label: 'Liburan / Cuti', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80' },
  ];

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Nama reward wajib diisi');
      return;
    }

    addReward({
      title,
      description,
      pointsRequired: Number(pointsRequired),
      category,
      stock: Number(stock),
      imageUrl: imageUrl.trim() || presetImages[0].url,
    });

    alert('Reward baru berhasil ditambahkan ke katalog!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 bg-purple-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-purple-500 flex items-center justify-center text-white">
              <Gift className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold">Tambah Reward Baru ke Katalog</h3>
              <p className="text-xs text-purple-300">Reward yang dapat ditukarkan oleh CS Agent dengan poin mereka</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-purple-300 hover:text-white p-1 rounded-lg hover:bg-purple-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Nama / Judul Reward *</label>
            <input
              type="text"
              required
              placeholder="Contoh: Voucher Makan Pepper Lunch Rp 75.000"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Deskripsi Reward</label>
            <textarea
              rows={2}
              placeholder="Deskripsi cara pemakaian atau detail voucher..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center space-x-1">
                <Coins className="w-3.5 h-3.5 text-amber-500" />
                <span>Poin yang Dibutuhkan *</span>
              </label>
              <input
                type="number"
                min={50}
                step={10}
                required
                value={pointsRequired}
                onChange={(e) => setPointsRequired(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-extrabold text-amber-900 focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Stok Tersedia</label>
              <input
                type="number"
                min={1}
                required
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-800 focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Kategori</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as RewardItem['category'])}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
            >
              <option value="F&B Kuliner">F&B Kuliner</option>
              <option value="Voucher Belanja">Voucher Belanja</option>
              <option value="Gadget & Tech">Gadget & Tech</option>
              <option value="Merchandise">Merchandise</option>
              <option value="Bonus & Cuti">Bonus & Cuti</option>
            </select>
          </div>

          {/* Image Presets */}
          <div className="space-y-2 pt-2">
            <label className="text-xs font-bold text-slate-700 block">Pilih Gambar / URL:</label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {presetImages.map((preset, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setImageUrl(preset.url)}
                  className={`group relative rounded-xl overflow-hidden border-2 transition-all h-16 ${
                    imageUrl === preset.url ? 'border-purple-600 ring-2 ring-purple-300' : 'border-slate-200'
                  }`}
                >
                  <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-slate-900/80 text-[9px] font-bold text-white py-0.5 text-center truncate px-1">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>

            <input
              type="url"
              placeholder="Atau tempel URL gambar custom (https://...)..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:ring-2 focus:ring-purple-500 focus:outline-hidden"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Batal
            </button>
            <button
              id="btn-submit-reward"
              type="submit"
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/25 active:scale-95 transition-all flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan ke Katalog Rewards</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
