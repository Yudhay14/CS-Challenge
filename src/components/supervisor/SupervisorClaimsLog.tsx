import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, CheckCircle2, Clock, Coins, Search, Filter } from 'lucide-react';

export const SupervisorClaimsLog: React.FC = () => {
  const { claims, updateClaimStatus } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');

  const filteredClaims = claims.filter((c) => {
    const matchSearch =
      c.agentName.toLowerCase().includes(search.toLowerCase()) ||
      c.rewardTitle.toLowerCase().includes(search.toLowerCase()) ||
      c.claimCode.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'Semua' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center space-x-2">
              <FileText className="w-6 h-6 text-purple-600" />
              <span>Log Penukaran Voucher & Reward Agent</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Catatan lengkap setiap kali Agent menukarkan poin reward beserta kode verifikasi voucher.
            </p>
          </div>
        </div>

        {/* Filter controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 my-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama agent, kode voucher, atau reward..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-purple-500 focus:bg-white"
            />
          </div>

          <div className="flex items-center space-x-1.5 overflow-x-auto text-xs">
            {['Semua', 'Terklaim', 'Diproses', 'Selesai'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  statusFilter === st
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-2">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-y border-slate-200">
              <tr>
                <th className="py-3 px-4">Waktu Klaim</th>
                <th className="py-3 px-4">Nama Agent CS</th>
                <th className="py-3 px-4">Item Reward</th>
                <th className="py-3 px-4">Poin Terpotong</th>
                <th className="py-3 px-4">Kode Voucher Digital</th>
                <th className="py-3 px-4">Status & Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClaims.map((claim) => (
                <tr key={claim.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">{claim.claimedAt}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center space-x-2">
                      <img src={claim.agentAvatar} alt={claim.agentName} className="w-6 h-6 rounded-full object-cover" />
                      <span className="font-bold text-slate-900">{claim.agentName}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    <div className="flex items-center space-x-2">
                      <img
                        src={claim.rewardImageUrl}
                        alt={claim.rewardTitle}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-lg object-cover"
                      />
                      <span>{claim.rewardTitle}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-amber-700">
                    -{claim.pointsSpent} PTS
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200">
                      {claim.claimCode}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={claim.status}
                      onChange={(e) => updateClaimStatus(claim.id, e.target.value as any)}
                      className={`text-xs font-bold px-2 py-1 rounded-lg border focus:outline-hidden ${
                        claim.status === 'Selesai'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : claim.status === 'Diproses'
                          ? 'bg-blue-50 text-blue-800 border-blue-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      <option value="Terklaim">Terklaim</option>
                      <option value="Diproses">Diproses</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
