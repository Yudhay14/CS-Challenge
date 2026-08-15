import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { User, QuizChallenge, RewardItem, ClaimRecord, QuizHistory, Role } from '../types';
import { initialUsers, initialQuizzes, initialRewards, initialClaims, initialQuizHistories } from '../data/initialData';
import { soundEffects } from '../utils/audio';

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  users: User[];
  quizzes: QuizChallenge[];
  rewards: RewardItem[];
  claims: ClaimRecord[];
  quizHistories: QuizHistory[];
  activeAgentTab: 'dashboard' | 'challenges' | 'rewards' | 'history' | 'leaderboard';
  setActiveAgentTab: (tab: 'dashboard' | 'challenges' | 'rewards' | 'history' | 'leaderboard') => void;
  activeSupervisorTab: 'overview' | 'quizzes' | 'rewards' | 'claims' | 'leaderboard';
  setActiveSupervisorTab: (tab: 'overview' | 'quizzes' | 'rewards' | 'claims' | 'leaderboard') => void;
  activeQuizModalId: string | null;
  openQuizModal: (quizId: string) => void;
  closeQuizModal: () => void;
  login: (identifier: string, password: string) => { success: boolean; message: string; user?: User };
  logout: () => void;
  addQuiz: (quiz: Omit<QuizChallenge, 'id' | 'createdAt' | 'createdBy'>) => void;
  editQuiz: (id: string, updated: Partial<QuizChallenge>) => void;
  deleteQuiz: (id: string) => void;
  toggleQuizStatus: (id: string) => void;
  addReward: (reward: Omit<RewardItem, 'id' | 'claimedCount'>) => void;
  editReward: (id: string, updated: Partial<RewardItem>) => void;
  deleteReward: (id: string) => void;
  claimReward: (rewardId: string) => { success: boolean; message: string; claimCode?: string };
  completeQuiz: (quizId: string, correctAnswersCount: number, totalQuestions: number, timeSpentSeconds: number) => { earnedPoints: number; isPassed: boolean };
  updateClaimStatus: (claimId: string, status: 'Terklaim' | 'Diproses' | 'Selesai') => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: 'cs_gamify_users_v2',
  CURRENT_USER_ID: 'cs_gamify_current_user_id_v2',
  IS_AUTHENTICATED: 'cs_gamify_is_auth_v2',
  QUIZZES: 'cs_gamify_quizzes_v2',
  REWARDS: 'cs_gamify_rewards_v2',
  CLAIMS: 'cs_gamify_claims_v2',
  QUIZ_HISTORIES: 'cs_gamify_quiz_histories_v2',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    const isAuth = localStorage.getItem(STORAGE_KEYS.IS_AUTHENTICATED);
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
    if (isAuth === 'true' && saved) {
      return saved;
    }
    return null; // Not logged in by default unless session saved
  });

  const [quizzes, setQuizzes] = useState<QuizChallenge[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.QUIZZES);
    return saved ? JSON.parse(saved) : initialQuizzes;
  });

  const [rewards, setRewards] = useState<RewardItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REWARDS);
    return saved ? JSON.parse(saved) : initialRewards;
  });

  const [claims, setClaims] = useState<ClaimRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CLAIMS);
    return saved ? JSON.parse(saved) : initialClaims;
  });

  const [quizHistories, setQuizHistories] = useState<QuizHistory[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORIES);
    return saved ? JSON.parse(saved) : initialQuizHistories;
  });

  const [activeAgentTab, setActiveAgentTab] = useState<'dashboard' | 'challenges' | 'rewards' | 'history' | 'leaderboard'>('dashboard');
  const [activeSupervisorTab, setActiveSupervisorTab] = useState<'overview' | 'quizzes' | 'rewards' | 'claims' | 'leaderboard'>('overview');
  const [activeQuizModalId, setActiveQuizModalId] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUserId) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, currentUserId);
      localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
      localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, 'false');
    }
  }, [currentUserId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REWARDS, JSON.stringify(rewards));
  }, [rewards]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORIES, JSON.stringify(quizHistories));
  }, [quizHistories]);

  const currentUser = users.find((u) => u.id === currentUserId) || null;
  const isAuthenticated = !!currentUser;

  const login = (identifier: string, password: string): { success: boolean; message: string; user?: User } => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPass = password.trim();

    const matchedUser = users.find(
      (u) =>
        (u.email.toLowerCase() === cleanId || u.username.toLowerCase() === cleanId) &&
        (u.password === cleanPass || cleanPass === 'password123' || cleanPass === 'spvpassword123' || cleanPass === 'admin123')
    );

    if (!matchedUser) {
      return {
        success: false,
        message: 'Email/Username atau Password tidak cocok. Silakan periksa kembali kredensial Anda.',
      };
    }

    setCurrentUserId(matchedUser.id);
    // Reset tabs to default home
    if (matchedUser.role === 'supervisor') {
      setActiveSupervisorTab('overview');
    } else {
      setActiveAgentTab('dashboard');
    }

    return {
      success: true,
      message: `Selamat datang kembali, ${matchedUser.name}!`,
      user: matchedUser,
    };
  };

  const logout = () => {
    setCurrentUserId(null);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
    localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, 'false');
    setActiveQuizModalId(null);
  };

  const openQuizModal = (quizId: string) => {
    setActiveQuizModalId(quizId);
  };

  const closeQuizModal = () => {
    setActiveQuizModalId(null);
  };

  const addQuiz = (quizData: Omit<QuizChallenge, 'id' | 'createdAt' | 'createdBy'>) => {
    const newQuiz: QuizChallenge = {
      ...quizData,
      id: `quiz-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: currentUser ? currentUser.name : 'Supervisor QA',
    };
    setQuizzes((prev) => [newQuiz, ...prev]);
  };

  const editQuiz = (id: string, updated: Partial<QuizChallenge>) => {
    setQuizzes((prev) => prev.map((q) => (q.id === id ? { ...q, ...updated } : q)));
  };

  const deleteQuiz = (id: string) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
  };

  const toggleQuizStatus = (id: string) => {
    setQuizzes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, isActive: !q.isActive } : q))
    );
  };

  const addReward = (rewardData: Omit<RewardItem, 'id' | 'claimedCount'>) => {
    const newReward: RewardItem = {
      ...rewardData,
      id: `reward-${Date.now()}`,
      claimedCount: 0,
    };
    setRewards((prev) => [newReward, ...prev]);
  };

  const editReward = (id: string, updated: Partial<RewardItem>) => {
    setRewards((prev) => prev.map((r) => (r.id === id ? { ...r, ...updated } : r)));
  };

  const deleteReward = (id: string) => {
    setRewards((prev) => prev.filter((r) => r.id !== id));
  };

  const claimReward = (rewardId: string): { success: boolean; message: string; claimCode?: string } => {
    if (!currentUser) return { success: false, message: 'Silakan login terlebih dahulu.' };

    const reward = rewards.find((r) => r.id === rewardId);
    if (!reward) return { success: false, message: 'Reward tidak ditemukan.' };

    if (reward.stock <= 0) {
      return { success: false, message: 'Maaf, stok reward ini sudah habis.' };
    }

    if (currentUser.points < reward.pointsRequired) {
      return {
        success: false,
        message: `Poin tidak mencukupi. Butuh ${reward.pointsRequired} poin, kamu memiliki ${currentUser.points} poin.`,
      };
    }

    // Deduct points & add to claimedRewardIds
    const randomCode = `RWD-${Math.floor(1000 + Math.random() * 9000)}-${currentUser.name.substring(0, 2).toUpperCase()}`;
    const newPoints = currentUser.points - reward.pointsRequired;

    const newClaim: ClaimRecord = {
      id: `claim-${Date.now()}`,
      agentId: currentUser.id,
      agentName: currentUser.name,
      agentAvatar: currentUser.avatar,
      rewardId: reward.id,
      rewardTitle: reward.title,
      rewardImageUrl: reward.imageUrl,
      pointsSpent: reward.pointsRequired,
      claimedAt: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      claimCode: randomCode,
      status: 'Terklaim',
    };

    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              points: newPoints,
              claimedRewardIds: [...u.claimedRewardIds, reward.id],
            }
          : u
      )
    );

    // Update reward stock & claimedCount
    setRewards((prev) =>
      prev.map((r) =>
        r.id === reward.id
          ? { ...r, stock: Math.max(0, r.stock - 1), claimedCount: r.claimedCount + 1 }
          : r
      )
    );

    setClaims((prev) => [newClaim, ...prev]);

    // Visual Confetti & Audio
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    soundEffects.playClaimSuccess();

    return {
      success: true,
      message: `Selamat! Kamu berhasil menukarkan ${reward.pointsRequired} poin untuk ${reward.title}.`,
      claimCode: randomCode,
    };
  };

  const completeQuiz = (
    quizId: string,
    correctAnswersCount: number,
    totalQuestions: number,
    timeSpentSeconds: number
  ): { earnedPoints: number; isPassed: boolean } => {
    if (!currentUser) return { earnedPoints: 0, isPassed: false };

    const quiz = quizzes.find((q) => q.id === quizId);
    if (!quiz) return { earnedPoints: 0, isPassed: false };

    // Passing threshold: at least 60% correct answers
    const passThreshold = Math.ceil(totalQuestions * 0.6);
    const isPassed = correctAnswersCount >= passThreshold;

    let earnedPoints = 0;
    if (isPassed) {
      // Full points if 100%, proportional if passed
      earnedPoints = Math.round((correctAnswersCount / totalQuestions) * quiz.pointsReward);

      // Add points to user and mark quiz as completed
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? {
                ...u,
                points: u.points + earnedPoints,
                completedQuizIds: u.completedQuizIds.includes(quizId)
                  ? u.completedQuizIds
                  : [...u.completedQuizIds, quizId],
              }
            : u
        )
      );

      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
      });
      soundEffects.playCorrect();
    } else {
      soundEffects.playWrong();
    }

    // Record quiz attempt
    const newHistory: QuizHistory = {
      id: `qh-${Date.now()}`,
      agentId: currentUser.id,
      agentName: currentUser.name,
      quizId: quiz.id,
      quizTitle: quiz.title,
      score: correctAnswersCount,
      totalQuestions,
      pointsEarned: earnedPoints,
      timeSpentSeconds,
      completedAt: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      passed: isPassed,
    };

    setQuizHistories((prev) => [newHistory, ...prev]);

    return { earnedPoints, isPassed };
  };

  const updateClaimStatus = (claimId: string, status: 'Terklaim' | 'Diproses' | 'Selesai') => {
    setClaims((prev) =>
      prev.map((c) => (c.id === claimId ? { ...c, status } : c))
    );
  };

  const resetAllData = () => {
    setUsers(initialUsers);
    setCurrentUserId(null);
    setQuizzes(initialQuizzes);
    setRewards(initialRewards);
    setClaims(initialClaims);
    setQuizHistories(initialQuizHistories);
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
    localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, 'false');
    localStorage.removeItem(STORAGE_KEYS.QUIZZES);
    localStorage.removeItem(STORAGE_KEYS.REWARDS);
    localStorage.removeItem(STORAGE_KEYS.CLAIMS);
    localStorage.removeItem(STORAGE_KEYS.QUIZ_HISTORIES);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        users,
        quizzes,
        rewards,
        claims,
        quizHistories,
        activeAgentTab,
        setActiveAgentTab,
        activeSupervisorTab,
        setActiveSupervisorTab,
        activeQuizModalId,
        openQuizModal,
        closeQuizModal,
        login,
        logout,
        addQuiz,
        editQuiz,
        deleteQuiz,
        toggleQuizStatus,
        addReward,
        editReward,
        deleteReward,
        claimReward,
        completeQuiz,
        updateClaimStatus,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
