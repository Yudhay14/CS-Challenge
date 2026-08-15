import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Headphones, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Sparkles,
  AlertCircle,
  CheckCircle2,
  KeyRound
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, users } = useApp();
  const [roleMode, setRoleMode] = useState<'agent' | 'supervisor'>('agent');
  const [identifier, setIdentifier] = useState('sarah.amelia@cs-center.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      const res = login(identifier, password);
      setIsLoading(false);
      if (!res.success) {
        setErrorMsg(res.message);
      }
    }, 300);
  };

  const handleSelectQuickAccount = (userEmail: string, userPass: string, role: 'agent' | 'supervisor') => {
    setRoleMode(role);
    setIdentifier(userEmail);
    setPassword(userPass);
    setErrorMsg('');
  };

  const agentUsers = users.filter((u) => u.role === 'agent');
  const supervisorUser = users.find((u) => u.role === 'supervisor') || users[3];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-850 to-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 px-4 text-slate-100 selection:bg-orange-500 selection:text-white">
      {/* Decorative backdrop glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        {/* Brand Logo */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 text-white font-extrabold text-2xl shadow-xl shadow-orange-500/20 mb-4 ring-4 ring-slate-800">
          CS
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          CS Gamify Portal
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-400">
          Sistem Terpusat Motivasi, Quiz Kompetensi, & Katalog Rewards
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10">
        <div className="bg-white text-slate-900 py-8 px-6 sm:px-10 rounded-3xl shadow-2xl border border-slate-200">
          {/* Role Portal Selector Tabs */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-6 border border-slate-200">
            <button
              type="button"
              id="tab-login-agent"
              onClick={() => {
                setRoleMode('agent');
                setIdentifier('sarah.amelia@cs-center.com');
                setPassword('password123');
                setErrorMsg('');
              }}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                roleMode === 'agent'
                  ? 'bg-white text-orange-600 shadow-md shadow-orange-500/10'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Headphones className="w-4 h-4" />
              <span>Portal CS Agent</span>
            </button>
            <button
              type="button"
              id="tab-login-supervisor"
              onClick={() => {
                setRoleMode('supervisor');
                setIdentifier('budi.santoso@cs-center.com');
                setPassword('spvpassword123');
                setErrorMsg('');
              }}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                roleMode === 'supervisor'
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Portal Supervisor QA</span>
            </button>
          </div>

          {/* Role Access Information Banner */}
          <div className={`p-3.5 rounded-2xl mb-6 text-xs flex items-start space-x-2.5 ${
            roleMode === 'supervisor'
              ? 'bg-purple-50 text-purple-900 border border-purple-200'
              : 'bg-orange-50 text-orange-900 border border-orange-200'
          }`}>
            {roleMode === 'supervisor' ? (
              <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            ) : (
              <Sparkles className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
            )}
            <div className="leading-relaxed">
              {roleMode === 'supervisor' ? (
                <span>
                  <strong>Akses Khusus Supervisor:</strong> Manajemen bank soal quiz, pengaturan katalog reward, validasi voucher, dan monitoring kinerja agent.
                </span>
              ) : (
                <span>
                  <strong>Akses CS Agent:</strong> Pengerjaan quiz berwaktu, pengumpulan skor poin, klaim hadiah voucher, dan melihat ranking leaderboard.
                </span>
              )}
            </div>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="mb-6 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-2xl flex items-start space-x-2.5 animate-shake">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email Perusahaan atau Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="input-login-identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={roleMode === 'supervisor' ? 'budi.santoso@cs-center.com' : 'sarah.amelia@cs-center.com'}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Kata Sandi (Password)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="input-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              id="btn-submit-login"
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-xl text-xs font-extrabold text-white shadow-lg transition-all flex items-center justify-center space-x-2 active:scale-98 ${
                roleMode === 'supervisor'
                  ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/25'
                  : 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/25'
              }`}
            >
              {isLoading ? (
                <span>Memverifikasi kredensial...</span>
              ) : (
                <>
                  <span>Masuk ke {roleMode === 'supervisor' ? 'Portal Supervisor' : 'Portal CS Agent'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Select Demo Accounts Box */}
          <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1.5">
                <KeyRound className="w-3.5 h-3.5 text-amber-500" />
                <span>Pilih Akun Cepat (Kredensial Demo)</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Agent Options */}
              {agentUsers.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => handleSelectQuickAccount(agent.email, agent.password || 'password123', 'agent')}
                  className={`p-2.5 rounded-xl border text-left flex items-center space-x-2.5 transition-all ${
                    identifier === agent.email
                      ? 'border-orange-400 bg-orange-50/70 ring-1 ring-orange-400'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <img src={agent.avatar} alt={agent.name} className="w-7 h-7 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-800 truncate">{agent.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">Agent • {agent.points} PTS</div>
                  </div>
                </button>
              ))}

              {/* Supervisor Option */}
              {supervisorUser && (
                <button
                  type="button"
                  onClick={() => handleSelectQuickAccount(supervisorUser.email, supervisorUser.password || 'spvpassword123', 'supervisor')}
                  className={`p-2.5 rounded-xl border text-left flex items-center space-x-2.5 transition-all ${
                    identifier === supervisorUser.email
                      ? 'border-purple-400 bg-purple-50/70 ring-1 ring-purple-400'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <img src={supervisorUser.avatar} alt={supervisorUser.name} className="w-7 h-7 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-purple-900 truncate">{supervisorUser.name}</div>
                    <div className="text-[10px] text-purple-700 font-semibold truncate">Supervisor QA</div>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="mt-6 text-center text-xs text-slate-500">
          Akun terenkripsi & tersimpan secara lokal. Hak akses dibatasi ketat sesuai hak otorisasi role masing-masing.
        </p>
      </div>
    </div>
  );
};
