import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { QuizChallenge, Question } from '../../types';
import { 
  X, 
  Plus, 
  Trash2, 
  Sparkles, 
  Clock, 
  Coins, 
  HelpCircle, 
  CheckCircle2, 
  Wand2 
} from 'lucide-react';

interface CreateQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateQuizModal: React.FC<CreateQuizModalProps> = ({ isOpen, onClose }) => {
  const { addQuiz } = useApp();

  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<QuizChallenge['category']>('SOP Layanan');
  const [difficulty, setDifficulty] = useState<QuizChallenge['difficulty']>('Sedang');
  const [timeLimitSeconds, setTimeLimitSeconds] = useState<number>(45);
  const [pointsReward, setPointsReward] = useState<number>(150);

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: `q-${Date.now()}-1`,
      question: '',
      options: ['', '', '', ''],
      correctOptionIndex: 0,
      explanation: '',
    },
  ]);

  if (!isOpen) return null;

  const handleAddQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}-${prev.length + 1}`,
        question: '',
        options: ['', '', '', ''],
        correctOptionIndex: 0,
        explanation: '',
      },
    ]);
  };

  const handleRemoveQuestion = (index: number) => {
    if (questions.length <= 1) {
      alert('Minimal harus ada 1 pertanyaan dalam kuis.');
      return;
    }
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleQuestionTextChange = (index: number, val: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === index ? { ...q, question: val } : q))
    );
  };

  const handleOptionChange = (qIndex: number, optIndex: number, val: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIndex) return q;
        const newOptions = [...q.options];
        newOptions[optIndex] = val;
        return { ...q, options: newOptions };
      })
    );
  };

  const handleSetCorrectIndex = (qIndex: number, optIndex: number) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === qIndex ? { ...q, correctOptionIndex: optIndex } : q))
    );
  };

  const handleExplanationChange = (qIndex: number, val: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === qIndex ? { ...q, explanation: val } : q))
    );
  };

  // Pre-load a quick template for convenience
  const loadTemplate = (type: 'sla' | 'crm') => {
    if (type === 'sla') {
      setTitle('SLA & Eskalasi Insiden Kritis Level 1');
      setDescription('Uji batas waktu response time penanganan kendala transaksi gagal dan rute eskalasi ke Tim Engineering.');
      setCategory('SOP Layanan');
      setDifficulty('Sedang');
      setTimeLimitSeconds(35);
      setPointsReward(180);
      setQuestions([
        {
          id: `q-${Date.now()}-1`,
          question: 'Berapa SLA maksimal First Response Time untuk tiket prioritas Critical / Server Down?',
          options: ['5 Menit', '15 Menit', '1 Jam', '24 Jam'],
          correctOptionIndex: 0,
          explanation: 'Tiket Critical wajib direspon dalam kurun waktu < 5 menit sesuai KPI CS.',
        },
        {
          id: `q-${Date.now()}-2`,
          question: 'Kanal mana yang harus digunakan untuk eskalasi bug pembayaran ke On-Call Engineer?',
          options: ['Email umum', 'Tag @oncall-eng di Slack/Teams Channel #incident-urgent', 'Menunggu besok pagi', 'Menyuruh pelanggan mencoba nanti'],
          correctOptionIndex: 1,
          explanation: 'Gunakan kanal #incident-urgent dengan format template tiket insiden.',
        }
      ]);
    } else {
      setTitle('Etika Handling Pelanggan Komplain Finansial');
      setDescription('Pendekatan psikologis dan penyampaian informasi saat saldo e-wallet terpotong namun transaksi pending.');
      setCategory('Handling Komplain');
      setDifficulty('Mudah');
      setTimeLimitSeconds(30);
      setPointsReward(120);
      setQuestions([
        {
          id: `q-${Date.now()}-1`,
          question: 'Bagaimana menenangkan pelanggan yang panik saldonya berkurang?',
          options: [
            'Menjelaskan bahwa sistem perbankan memiliki rekonsiliasi otomatis 1x24 jam dan menjamin dana aman',
            'Menyalahkan bank penerbit kartu',
            'Menutup telepon',
            'Menyuruh pelanggan komplain ke kantor pusat'
          ],
          correctOptionIndex: 0,
          explanation: 'Validasi kepanikan pelanggan dan berikan jaminan keamanan dana (Safe Guarantee).',
        }
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Judul quiz wajib diisi');
      return;
    }

    // Validate questions
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question.trim()) {
        alert(`Pertanyaan #${i + 1} belum diisi.`);
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].trim()) {
          alert(`Pilihan jawaban #${j + 1} pada Pertanyaan #${i + 1} belum lengkap.`);
          return;
        }
      }
    }

    addQuiz({
      title,
      description,
      category,
      difficulty,
      timeLimitSeconds: Number(timeLimitSeconds),
      pointsReward: Number(pointsReward),
      questions,
      isActive: true,
    });

    alert('Quiz baru berhasil dipublikasikan untuk seluruh CS Agent!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-purple-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-purple-500 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold">Buat Challenge Quiz Baru (Supervisor)</h3>
              <p className="text-xs text-purple-300">Tentukan soal, waktu hitung mundur, dan hadiah poin untuk Agent</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-purple-300 hover:text-white p-1 rounded-lg hover:bg-purple-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Template Buttons */}
          <div className="bg-purple-50 border border-purple-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-2 text-xs text-purple-900 font-semibold">
              <Wand2 className="w-4 h-4 text-purple-600" />
              <span>Gunakan Contoh Template Cepat:</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => loadTemplate('sla')}
                className="px-3 py-1 bg-white hover:bg-purple-100 border border-purple-300 rounded-lg text-xs font-bold text-purple-800 transition-colors"
              >
                Template SLA Critical
              </button>
              <button
                type="button"
                onClick={() => loadTemplate('crm')}
                className="px-3 py-1 bg-white hover:bg-purple-100 border border-purple-300 rounded-lg text-xs font-bold text-purple-800 transition-colors"
              >
                Template Komplain Saldo
              </button>
            </div>
          </div>

          {/* General Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-bold text-slate-700">Judul Challenge Quiz *</label>
              <input
                type="text"
                required
                placeholder="Contoh: SOP Verifikasi Data Pelanggan Baru..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-bold text-slate-700">Deskripsi / Penjelasan Singkat</label>
              <textarea
                rows={2}
                placeholder="Uraian singkat tujuan kuis ini..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Kategori Topik</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as QuizChallenge['category'])}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              >
                <option value="SOP Layanan">SOP Layanan</option>
                <option value="Product Knowledge">Product Knowledge</option>
                <option value="Handling Komplain">Handling Komplain</option>
                <option value="Etika & Empati">Etika & Empati</option>
                <option value="Sistem CRM">Sistem CRM</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Tingkat Kesulitan</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as QuizChallenge['difficulty'])}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              >
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                <span>Batas Waktu Countdown (Detik) *</span>
              </label>
              <select
                value={timeLimitSeconds}
                onChange={(e) => setTimeLimitSeconds(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              >
                <option value={15}>15 Detik (Super Cepat)</option>
                <option value={30}>30 Detik (Standar)</option>
                <option value={45}>45 Detik (Ideal)</option>
                <option value={60}>60 Detik (1 Menit)</option>
                <option value={90}>90 Detik (1.5 Menit)</option>
                <option value={120}>120 Detik (2 Menit)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center space-x-1">
                <Coins className="w-3.5 h-3.5 text-amber-500" />
                <span>Hadiah Poin (Jika Lulus/Benar) *</span>
              </label>
              <input
                type="number"
                min={10}
                max={1000}
                step={10}
                required
                value={pointsReward}
                onChange={(e) => setPointsReward(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-extrabold text-amber-900 focus:ring-2 focus:ring-purple-500 focus:bg-white focus:outline-hidden"
              />
            </div>
          </div>

          {/* Question Builder Section */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-purple-600" />
                <span>Daftar Pertanyaan ({questions.length})</span>
              </h4>
              <button
                type="button"
                onClick={handleAddQuestion}
                className="px-3 py-1.5 bg-purple-100 hover:bg-purple-200 text-purple-900 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Soal</span>
              </button>
            </div>

            <div className="space-y-4">
              {questions.map((q, qIdx) => (
                <div key={q.id || qIdx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-900 bg-purple-100 px-2.5 py-0.5 rounded-md">
                      Soal #{qIdx + 1}
                    </span>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(qIdx)}
                        className="text-rose-500 hover:text-rose-700 p-1 rounded-md transition-colors"
                        title="Hapus Soal Ini"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder={`Tulis pertanyaan kuis #${qIdx + 1}...`}
                    value={q.question}
                    onChange={(e) => handleQuestionTextChange(qIdx, e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-purple-500 focus:outline-hidden"
                  />

                  {/* 4 Choices */}
                  <div className="space-y-2 pt-1">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Pilihan Jawaban (Tandai radio button untuk Kunci Jawaban Benar):
                    </label>
                    {q.options.map((opt, optIdx) => {
                      const letters = ['A', 'B', 'C', 'D'];
                      const isCorrect = q.correctOptionIndex === optIdx;
                      return (
                        <div key={optIdx} className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name={`correct-ans-${qIdx}`}
                            checked={isCorrect}
                            onChange={() => handleSetCorrectIndex(qIdx, optIdx)}
                            className="w-4 h-4 text-purple-600 focus:ring-purple-500 cursor-pointer"
                            title="Tandai sebagai jawaban benar"
                          />
                          <span className={`w-6 text-center text-xs font-bold ${isCorrect ? 'text-emerald-700' : 'text-slate-500'}`}>
                            {letters[optIdx]}.
                          </span>
                          <input
                            type="text"
                            required
                            placeholder={`Pilihan ${letters[optIdx]}...`}
                            value={opt}
                            onChange={(e) => handleOptionChange(qIdx, optIdx, e.target.value)}
                            className={`flex-1 px-3 py-1.5 bg-white border rounded-xl text-xs ${
                              isCorrect ? 'border-emerald-500 ring-1 ring-emerald-400 bg-emerald-50/30 font-semibold text-emerald-950' : 'border-slate-300 text-slate-800'
                            } focus:ring-2 focus:ring-purple-500 focus:outline-hidden`}
                          />
                          {isCorrect && (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded-md shrink-0">
                              ✓ Kunci Jawaban
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation for QA */}
                  <div className="pt-1">
                    <input
                      type="text"
                      placeholder="Penjelasan/Alasan kunci jawaban (opsional, muncul di ulasan agent)..."
                      value={q.explanation || ''}
                      onChange={(e) => handleExplanationChange(qIdx, e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-[11px] text-slate-600 italic focus:ring-2 focus:ring-purple-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Batal
            </button>
            <button
              id="btn-publish-quiz"
              type="submit"
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/25 active:scale-95 transition-all flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publikasikan Quiz ke Tim CS</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
