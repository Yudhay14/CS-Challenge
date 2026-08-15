import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Clock, 
  Coins, 
  ToggleLeft, 
  ToggleRight, 
  HelpCircle, 
  CheckCircle2, 
  Filter,
  Eye
} from 'lucide-react';
import { CreateQuizModal } from './CreateQuizModal';
import { QuizChallenge } from '../../types';

export const SupervisorQuizManager: React.FC = () => {
  const { quizzes, toggleQuizStatus, deleteQuiz } = useApp();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [previewQuiz, setPreviewQuiz] = useState<QuizChallenge | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('Semua');

  const categories = ['Semua', 'SOP Layanan', 'Product Knowledge', 'Handling Komplain', 'Etika & Empati', 'Sistem CRM'];

  const filteredQuizzes = quizzes.filter((q) => {
    if (filterCategory === 'Semua') return true;
    return q.category === filterCategory;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <span>Manajemen Quiz & Challenge Tim CS</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Supervisor dapat menambah, menonaktifkan, atau mengedit bank soal kuis berwaktu untuk melatih dan menguji kompetensi Agent CS.
          </p>
        </div>

        <button
          id="btn-add-quiz-supervisor"
          onClick={() => setIsCreateModalOpen(true)}
          className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-md shadow-purple-600/20 active:scale-95 transition-all flex items-center space-x-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Quiz Baru</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none bg-white p-2 rounded-2xl border border-slate-200">
        <Filter className="w-4 h-4 text-slate-400 ml-2 shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
              filterCategory === cat
                ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/20 font-bold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Quizzes List */}
      <div className="space-y-4">
        {filteredQuizzes.map((quiz) => (
          <div
            key={quiz.id}
            className={`bg-white rounded-3xl p-5 sm:p-6 border transition-all ${
              quiz.isActive
                ? 'border-slate-200 shadow-xs'
                : 'border-slate-200/60 bg-slate-50/70 opacity-75'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center flex-wrap gap-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-purple-100 text-purple-800">
                    {quiz.category}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                    Kesulitan: {quiz.difficulty}
                  </span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    quiz.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {quiz.isActive ? '● Aktif (Bisa Dikerjakan Agent)' : '○ Non-aktif'}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900">{quiz.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{quiz.description}</p>

                {/* Badges */}
                <div className="flex items-center flex-wrap gap-4 pt-1 text-xs text-slate-500">
                  <div className="flex items-center space-x-1.5 font-semibold text-orange-600">
                    <Clock className="w-4 h-4" />
                    <span>Countdown: {quiz.timeLimitSeconds} Detik</span>
                  </div>
                  <div className="flex items-center space-x-1.5 font-extrabold text-amber-700">
                    <Coins className="w-4 h-4 text-amber-500" />
                    <span>Reward: +{quiz.pointsReward} PTS</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <HelpCircle className="w-4 h-4 text-blue-500" />
                    <span>{quiz.questions.length} Butir Soal</span>
                  </div>
                  <div className="text-slate-400">
                    Dibuat: {quiz.createdAt}
                  </div>
                </div>
              </div>

              {/* Action Controls for Supervisor */}
              <div className="flex items-center space-x-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
                <button
                  onClick={() => setPreviewQuiz(quiz)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center space-x-1.5"
                  title="Lihat Butir Soal"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Lihat Soal</span>
                </button>

                <button
                  onClick={() => toggleQuizStatus(quiz.id)}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-colors flex items-center space-x-1.5 ${
                    quiz.isActive
                      ? 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                      : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900'
                  }`}
                  title="Ubah Status Aktif/Nonaktif"
                >
                  {quiz.isActive ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                  <span>{quiz.isActive ? 'Nonaktifkan' : 'Aktifkan'}</span>
                </button>

                <button
                  onClick={() => {
                    if (confirm(`Hapus kuis "${quiz.title}" secara permanen?`)) {
                      deleteQuiz(quiz.id);
                    }
                  }}
                  className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                  title="Hapus Quiz"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Questions Modal */}
      {previewQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <span className="text-xs font-bold text-purple-600 uppercase">{previewQuiz.category}</span>
                <h3 className="font-bold text-base text-slate-900">{previewQuiz.title}</h3>
              </div>
              <button
                onClick={() => setPreviewQuiz(null)}
                className="text-slate-400 hover:text-slate-700 text-xs font-bold p-1 rounded-lg"
              >
                ✕ Tutup
              </button>
            </div>

            <div className="space-y-4">
              {previewQuiz.questions.map((q, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <div className="font-bold text-slate-900">
                    Soal #{idx + 1}: {q.question}
                  </div>
                  <div className="space-y-1 pl-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = q.correctOptionIndex === optIdx;
                      return (
                        <div
                          key={optIdx}
                          className={`p-2 rounded-lg ${
                            isCorrect
                              ? 'bg-emerald-100 font-bold text-emerald-900 border border-emerald-300'
                              : 'text-slate-700'
                          }`}
                        >
                          {['A', 'B', 'C', 'D'][optIdx]}. {opt} {isCorrect && '✓ (Kunci Jawaban)'}
                        </div>
                      );
                    })}
                  </div>
                  {q.explanation && (
                    <div className="text-[11px] text-slate-500 italic pt-1 border-t border-slate-200">
                      💡 Penjelasan: {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setPreviewQuiz(null)}
                className="px-5 py-2 bg-slate-800 text-white font-bold text-xs rounded-xl"
              >
                Tutup Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Modal */}
      <CreateQuizModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
};
