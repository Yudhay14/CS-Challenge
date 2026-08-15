import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { soundEffects } from '../../utils/audio';
import { 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  X, 
  Trophy, 
  AlertTriangle,
  Flame,
  ArrowRight,
  Coins
} from 'lucide-react';

export const ActiveQuizModal: React.FC = () => {
  const { 
    activeQuizModalId, 
    quizzes, 
    closeQuizModal, 
    completeQuiz,
    setActiveAgentTab 
  } = useApp();

  const quiz = quizzes.find((q) => q.id === activeQuizModalId);

  // States
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [questionIdx: number]: number }>({});
  const [timeLeft, setTimeLeft] = useState<number>(quiz ? quiz.timeLimitSeconds : 30);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [quizResult, setQuizResult] = useState<{ earnedPoints: number; isPassed: boolean } | null>(null);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  
  // Timer ref
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (quiz) {
      setTimeLeft(quiz.timeLimitSeconds);
      setCurrentQuestionIdx(0);
      setSelectedAnswers({});
      setIsFinished(false);
      setQuizResult(null);
      setHasStarted(false);
    }
  }, [quiz]);

  // Start timer once user clicks "Mulai Kuis"
  useEffect(() => {
    if (!hasStarted || isFinished || !quiz) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleTimeUp();
          return 0;
        }
        if (prev <= 6) {
          soundEffects.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hasStarted, isFinished, quiz]);

  if (!quiz) return null;

  const currentQ = quiz.questions[currentQuestionIdx];
  const totalQuestions = quiz.questions.length;
  const timeLimit = quiz.timeLimitSeconds;
  const progressPercent = ((timeLimit - timeLeft) / timeLimit) * 100;
  const isTimeRunningOut = timeLeft <= 10;

  const handleSelectOption = (optionIndex: number) => {
    if (isFinished) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIdx]: optionIndex,
    }));
  };

  const handleNextOrFinish = () => {
    if (currentQuestionIdx < totalQuestions - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const handleTimeUp = () => {
    finishQuiz();
  };

  const finishQuiz = () => {
    if (isFinished) return;
    if (timerRef.current) clearInterval(timerRef.current);

    // Calculate score
    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctOptionIndex) {
        correctCount += 1;
      }
    });

    const timeSpent = Math.max(1, timeLimit - timeLeft);
    const result = completeQuiz(quiz.id, correctCount, totalQuestions, timeSpent);
    
    setQuizResult(result);
    setIsFinished(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs text-orange-400 font-semibold uppercase tracking-wider">{quiz.category}</span>
              <h3 className="text-base font-bold text-white line-clamp-1">{quiz.title}</h3>
            </div>
          </div>
          <button
            onClick={closeQuizModal}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Start Screen (Instructions before timer starts) */}
        {!hasStarted && !isFinished && (
          <div className="p-6 md:p-8 text-center space-y-6 overflow-y-auto">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-inner">
              <Clock className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{quiz.title}</h2>
              <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">{quiz.description}</p>
            </div>

            {/* Challenge Info Chips */}
            <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Waktu Mundur</span>
                <span className="text-base font-bold text-slate-800">{quiz.timeLimitSeconds} Detik</span>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                <span className="text-[10px] uppercase font-bold text-amber-700 block">Hadiah Poin</span>
                <span className="text-base font-bold text-amber-900">+{quiz.pointsReward} PTS</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Jumlah Soal</span>
                <span className="text-base font-bold text-slate-800">{quiz.questions.length} Pertanyaan</span>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-800 text-left space-y-1.5">
              <div className="font-bold flex items-center space-x-1 text-blue-900">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>Aturan Challenge:</span>
              </div>
              <p>• Timer hitung mundur akan langsung berjalan saat kamu klik tombol "Mulai Kuis Sekarang".</p>
              <p>• Jawab minimal 60% soal dengan tepat untuk mengklaim poin reward.</p>
              <p>• Poin yang didapatkan dapat langsung digunakan untuk menukar voucher & merchandise di menu Claim Rewards.</p>
            </div>

            <div className="pt-2">
              <button
                id="btn-start-quiz"
                onClick={() => setHasStarted(true)}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/25 flex items-center justify-center space-x-2 mx-auto transition-transform active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>Mulai Kuis Sekarang</span>
              </button>
            </div>
          </div>
        )}

        {/* Active Quiz Screen */}
        {hasStarted && !isFinished && currentQ && (
          <div className="flex-1 flex flex-col overflow-y-auto">
            {/* Realtime Countdown Timer Bar */}
            <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-slate-600">
                  Pertanyaan {currentQuestionIdx + 1} dari {totalQuestions}
                </span>
              </div>

              {/* Countdown badge */}
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full font-mono font-bold text-sm transition-colors ${
                isTimeRunningOut
                  ? 'bg-rose-100 text-rose-700 animate-pulse border border-rose-300'
                  : 'bg-orange-100 text-orange-800 border border-orange-200'
              }`}>
                <Clock className={`w-4 h-4 ${isTimeRunningOut ? 'text-rose-600 animate-spin' : 'text-orange-600'}`} />
                <span>{timeLeft}s</span>
              </div>
            </div>

            {/* Linear Progress Bar */}
            <div className="w-full bg-slate-200 h-1.5">
              <div
                className={`h-1.5 transition-all duration-1000 ${
                  isTimeRunningOut ? 'bg-rose-500' : 'bg-orange-500'
                }`}
                style={{ width: `${100 - progressPercent}%` }}
              />
            </div>

            {/* Question Content */}
            <div className="p-6 flex-1 space-y-5">
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                  Soal #{currentQuestionIdx + 1}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {currentQ.question}
                </h4>
              </div>

              {/* Options */}
              <div className="space-y-3 pt-2">
                {currentQ.options.map((option, idx) => {
                  const isSelected = selectedAnswers[currentQuestionIdx] === idx;
                  const optionLetters = ['A', 'B', 'C', 'D', 'E'];
                  return (
                    <button
                      key={idx}
                      id={`quiz-option-${idx}`}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start space-x-3.5 ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50/70 text-slate-900 shadow-sm ring-2 ring-orange-200'
                          : 'border-slate-200 bg-white hover:bg-slate-50/80 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                        isSelected
                          ? 'bg-orange-500 text-white'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {optionLetters[idx] || idx + 1}
                      </div>
                      <span className="text-sm font-medium leading-normal pt-0.5">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Footer Controls */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                {selectedAnswers[currentQuestionIdx] !== undefined ? (
                  <span className="text-emerald-600 font-semibold flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Jawaban dipilih</span>
                  </span>
                ) : (
                  <span>Pilih satu jawaban di atas</span>
                )}
              </div>

              <button
                id="btn-quiz-next"
                disabled={selectedAnswers[currentQuestionIdx] === undefined}
                onClick={handleNextOrFinish}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all ${
                  selectedAnswers[currentQuestionIdx] !== undefined
                    ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20 active:scale-95'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{currentQuestionIdx < totalQuestions - 1 ? 'Pertanyaan Berikutnya' : 'Kirim Jawaban & Selesai'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Finished / Result Screen */}
        {isFinished && quizResult && (
          <div className="p-6 sm:p-8 text-center space-y-6 overflow-y-auto">
            {quizResult.isPassed ? (
              <div className="space-y-3">
                <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-xl shadow-orange-500/30">
                  <Trophy className="w-10 h-10 animate-bounce" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Selamat! Kamu Berhasil!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Kamu telah menyelesaikan challenge <span className="font-semibold text-slate-900">"{quiz.title}"</span> dengan gemilang!
                </p>

                {/* Score & Points Earned Box */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl p-5 max-w-sm mx-auto shadow-sm">
                  <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">Poin Berhasil Didapatkan</div>
                  <div className="text-4xl font-extrabold text-amber-900 mt-1 flex items-center justify-center space-x-1.5">
                    <Coins className="w-8 h-8 text-amber-500" />
                    <span>+{quizResult.earnedPoints}</span>
                    <span className="text-base font-bold text-amber-700">PTS</span>
                  </div>
                  <div className="text-xs text-amber-800 mt-2 font-medium">
                    Poin telah otomatis ditambahkan ke saldo akun kamu.
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-20 h-20 mx-auto rounded-3xl bg-rose-100 text-rose-600 flex items-center justify-center">
                  <AlertTriangle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Belum Berhasil</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Nilai kamu belum mencapai ambang batas kelulusan 60%. Jangan berkecil hati, kamu bisa mempelajari SOP kembali dan mencoba tantangan lainnya.
                </p>
              </div>
            )}

            {/* Answer Review Section */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Ulasan Kunci Jawaban:</span>
              </h4>
              <div className="space-y-3 text-xs">
                {quiz.questions.map((q, idx) => {
                  const userAns = selectedAnswers[idx];
                  const isCorrect = userAns === q.correctOptionIndex;
                  return (
                    <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <div className="flex items-start justify-between font-semibold text-slate-900">
                        <span>{idx + 1}. {q.question}</span>
                        {isCorrect ? (
                          <span className="text-emerald-600 flex items-center space-x-1 shrink-0 ml-2">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Benar</span>
                          </span>
                        ) : (
                          <span className="text-rose-600 flex items-center space-x-1 shrink-0 ml-2">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Salah</span>
                          </span>
                        )}
                      </div>
                      <div className="text-slate-600">
                        Kunci Jawaban: <span className="font-semibold text-emerald-700">{q.options[q.correctOptionIndex]}</span>
                      </div>
                      {q.explanation && (
                        <div className="text-slate-500 italic text-[11px] pt-1">
                          💡 Penjelasan: {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              {quizResult.isPassed && (
                <button
                  id="btn-goto-rewards-after-quiz"
                  onClick={() => {
                    closeQuizModal();
                    setActiveAgentTab('rewards');
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-md shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all"
                >
                  <Coins className="w-4 h-4" />
                  <span>Lihat & Klaim Rewards</span>
                </button>
              )}
              <button
                id="btn-close-quiz-result"
                onClick={closeQuizModal}
                className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-colors"
              >
                Tutup Selesai
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
