import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Clock, 
  Coins, 
  CheckCircle2, 
  HelpCircle, 
  Play, 
  Flame, 
  BookOpen, 
  Zap,
  Filter
} from 'lucide-react';

export const AgentChallengeList: React.FC = () => {
  const { quizzes, currentUser, openQuizModal, setActiveAgentTab } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Semua', 'SOP Layanan', 'Product Knowledge', 'Handling Komplain', 'Etika & Empati', 'Sistem CRM'];

  const filteredQuizzes = quizzes.filter((q) => {
    if (!q.isActive) return false;
    const matchCategory = selectedCategory === 'Semua' || q.category === selectedCategory;
    const matchSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        q.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const completedCount = quizzes.filter((q) => currentUser.completedQuizIds.includes(q.id)).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-orange-500/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tantangan & Kuis Pengetahuan CS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Menu Challenge & Quiz Berhadiah Poin
          </h1>
          <p className="text-sm sm:text-base text-orange-100 font-normal">
            Selesaikan quiz studi kasus penanganan komplain & SOP CS dengan batas waktu hitung mundur. Jawab benar untuk mengumpulkan poin dan tukarkan dengan rewards impian!
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>{completedCount} dari {quizzes.filter(q => q.isActive).length} Quiz Selesai</span>
            </div>
            <button
              onClick={() => setActiveAgentTab('rewards')}
              className="bg-white text-orange-600 hover:bg-orange-50 px-4 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-transform active:scale-95 flex items-center space-x-1.5"
            >
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span>Klaim Rewards ({currentUser.points} PTS)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <input
            type="text"
            placeholder="Cari tantangan kuis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-3 pr-8 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredQuizzes.map((quiz) => {
          const isCompleted = currentUser.completedQuizIds.includes(quiz.id);

          return (
            <div
              key={quiz.id}
              className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isCompleted 
                  ? 'border-emerald-200 bg-emerald-50/20 shadow-xs' 
                  : 'border-slate-200/90 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-500/5'
              }`}
            >
              <div className="p-5 space-y-4">
                {/* Top badges */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-orange-100 text-orange-800 border border-orange-200">
                      {quiz.category}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                      quiz.difficulty === 'Mudah' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : quiz.difficulty === 'Sedang'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}>
                      {quiz.difficulty}
                    </span>
                  </div>

                  {/* Points reward pill */}
                  <div className="flex items-center space-x-1 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-amber-900 font-extrabold text-xs shadow-xs">
                    <Coins className="w-3.5 h-3.5 text-amber-500" />
                    <span>+{quiz.pointsReward} PTS</span>
                  </div>
                </div>

                {/* Title & description */}
                <div className="space-y-1.5">
                  <h3 className="font-bold text-base text-slate-900 line-clamp-1 group-hover:text-orange-600 transition-colors">
                    {quiz.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {quiz.description}
                  </p>
                </div>

                {/* Challenge specs */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                  <div className="flex items-center space-x-1.5 bg-slate-50 p-2 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-orange-500" />
                    <span>Waktu: <strong>{quiz.timeLimitSeconds} Detik</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-slate-50 p-2 rounded-lg">
                    <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                    <span>Total: <strong>{quiz.questions.length} Soal</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <div className="text-[11px] text-slate-400">
                  Dibuat oleh: <span className="font-medium text-slate-600">{quiz.createdBy}</span>
                </div>

                {isCompleted ? (
                  <button
                    id={`btn-challenge-${quiz.id}`}
                    onClick={() => openQuizModal(quiz.id)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Selesai (Coba Lagi)</span>
                  </button>
                ) : (
                  <button
                    id={`btn-challenge-${quiz.id}`}
                    onClick={() => openQuizModal(quiz.id)}
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 shadow-md shadow-orange-500/20 active:scale-95 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Mulai Challenge</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {filteredQuizzes.length === 0 && (
          <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-3">
            <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
            <h4 className="font-bold text-slate-700">Tidak ada kuis dalam kategori ini</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Coba ganti kategori filter atau tambahkan kuis baru dari menu Supervisor.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
