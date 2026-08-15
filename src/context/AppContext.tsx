import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, QuizChallenge, RewardItem, ClaimRecord, QuizHistory, Role } from '../types';
import confetti from 'canvas-confetti';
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
  isLoadingData: boolean;
  login: (identifier: string, password: string) => Promise<{ success: boolean; message: string; role?: Role }>;
  logout: () => void;
  refreshData: () => Promise<void>;
  addQuiz: (quizData: Omit<QuizChallenge, 'id' | 'createdAt' | 'createdBy'>) => Promise<boolean>;
  editQuiz: (id: string, updated: Partial<QuizChallenge>) => Promise<boolean>;
  deleteQuiz: (id: string) => Promise<boolean>;
  toggleQuizStatus: (id: string) => Promise<boolean>;
  addReward: (rewardData: Omit<RewardItem, 'id' | 'claimedCount'>) => Promise<boolean>;
  editReward: (id: string, updated: Partial<RewardItem>) => Promise<boolean>;
  deleteReward: (id: string) => Promise<boolean>;
  claimReward: (rewardId: string) => Promise<{ success: boolean; message: string; claimCode?: string }>;
  completeQuiz: (
    quizId: string,
    correctAnswersCount: number,
    totalQuestions: number,
    timeSpentSeconds: number
  ) => Promise<{ earnedPoints: number; isPassed: boolean }>;
  updateClaimStatus: (claimId: string, status: 'Terklaim' | 'Diproses' | 'Selesai') => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'cs_gamify_auth_user';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return !!localStorage.getItem(AUTH_STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const [users, setUsers] = useState<User[]>([]);
  const [quizzes, setQuizzes] = useState<QuizChallenge[]>([]);
  const [rewards, setRewards] = useState<RewardItem[]>([]);
  const [claims, setClaims] = useState<ClaimRecord[]>([]);
  const [quizHistories, setQuizHistories] = useState<QuizHistory[]>([]);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(false);

  const [activeAgentTab, setActiveAgentTab] = useState<'dashboard' | 'challenges' | 'rewards' | 'history' | 'leaderboard'>('dashboard');
  const [activeSupervisorTab, setActiveSupervisorTab] = useState<'overview' | 'quizzes' | 'rewards' | 'claims' | 'leaderboard'>('overview');
  const [activeQuizModalId, setActiveQuizModalId] = useState<string | null>(null);

  // Fetch all data from Cloud SQL backend
  const refreshData = async () => {
    try {
      setIsLoadingData(true);
      const [quizzesRes, rewardsRes, claimsRes, historiesRes, usersRes] = await Promise.all([
        fetch('/api/quizzes').then((r) => (r.ok ? r.json() : [])),
        fetch('/api/rewards').then((r) => (r.ok ? r.json() : [])),
        fetch('/api/claims').then((r) => (r.ok ? r.json() : [])),
        fetch('/api/quiz-histories').then((r) => (r.ok ? r.json() : [])),
        fetch('/api/users-list').then((r) => (r.ok ? r.json() : [])),
      ]);

      setQuizzes(quizzesRes);
      setRewards(rewardsRes);
      setClaims(claimsRes);
      setQuizHistories(historiesRes);
      setUsers(usersRes);

      // Also refresh current user profile if logged in
      if (currentUser?.id) {
        const userRes = await fetch(`/api/users/${currentUser.id}`);
        if (userRes.ok) {
          const freshUser = await userRes.json();
          setCurrentUser(freshUser);
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(freshUser));
        }
      }
    } catch (err) {
      console.error('Failed to refresh data from Cloud SQL:', err);
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, [isAuthenticated]);

  const openQuizModal = (quizId: string) => {
    setActiveQuizModalId(quizId);
  };

  const closeQuizModal = () => {
    setActiveQuizModalId(null);
  };

  // Universal Login (Reads role directly from Cloud SQL)
  const login = async (identifier: string, password: string): Promise<{ success: boolean; message: string; role?: Role }> => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await response.json();

      if (!data.success) {
        return { success: false, message: data.message || 'Login gagal.' };
      }

      setCurrentUser(data.user);
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data.user));

      // Reset tabs according to role
      if (data.role === 'agent') {
        setActiveAgentTab('dashboard');
      } else {
        setActiveSupervisorTab('overview');
      }

      soundEffects.playClaimSuccess();
      return { success: true, message: data.message, role: data.role };
    } catch (err) {
      console.error('Login error:', err);
      return { success: false, message: 'Gagal terhubung ke server database Cloud SQL.' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setActiveAgentTab('dashboard');
    setActiveSupervisorTab('overview');
    closeQuizModal();
  };

  const addQuiz = async (quizData: Omit<QuizChallenge, 'id' | 'createdAt' | 'createdBy'>): Promise<boolean> => {
    try {
      const response = await fetch('/api/quizzes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...quizData,
          createdBy: currentUser ? currentUser.name : 'Supervisor QA',
        }),
      });
      if (response.ok) {
        await refreshData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error adding quiz:', err);
      return false;
    }
  };

  const editQuiz = async (id: string, updated: Partial<QuizChallenge>): Promise<boolean> => {
    try {
      const response = await fetch(`/api/quizzes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (response.ok) {
        await refreshData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error updating quiz:', err);
      return false;
    }
  };

  const deleteQuiz = async (id: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/quizzes/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        await refreshData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error deleting quiz:', err);
      return false;
    }
  };

  const toggleQuizStatus = async (id: string): Promise<boolean> => {
    const target = quizzes.find((q) => q.id === id);
    if (!target) return false;
    return editQuiz(id, { isActive: !target.isActive });
  };

  const addReward = async (rewardData: Omit<RewardItem, 'id' | 'claimedCount'>): Promise<boolean> => {
    try {
      const response = await fetch('/api/rewards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rewardData),
      });
      if (response.ok) {
        await refreshData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error adding reward:', err);
      return false;
    }
  };

  const editReward = async (id: string, updated: Partial<RewardItem>): Promise<boolean> => {
    try {
      const response = await fetch(`/api/rewards/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (response.ok) {
        await refreshData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error updating reward:', err);
      return false;
    }
  };

  const deleteReward = async (id: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/rewards/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        await refreshData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error deleting reward:', err);
      return false;
    }
  };

  const claimReward = async (rewardId: string): Promise<{ success: boolean; message: string; claimCode?: string }> => {
    if (!currentUser) return { success: false, message: 'Silakan login terlebih dahulu.' };

    try {
      const response = await fetch(`/api/rewards/${rewardId}/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.user) {
          setCurrentUser(data.user);
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data.user));
        }
        await refreshData();

        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
        soundEffects.playClaimSuccess();

        return {
          success: true,
          message: data.message,
          claimCode: data.claimCode,
        };
      } else {
        return {
          success: false,
          message: data.message || 'Gagal mengklaim reward.',
        };
      }
    } catch (err) {
      console.error('Claim error:', err);
      return { success: false, message: 'Terjadi kesalahan saat memproses klaim reward.' };
    }
  };

  const completeQuiz = async (
    quizId: string,
    correctAnswersCount: number,
    totalQuestions: number,
    timeSpentSeconds: number
  ): Promise<{ earnedPoints: number; isPassed: boolean }> => {
    if (!currentUser) return { earnedPoints: 0, isPassed: false };

    try {
      const response = await fetch(`/api/quizzes/${quizId}/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          correctAnswersCount,
          totalQuestions,
          timeSpentSeconds,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.user) {
          setCurrentUser(data.user);
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data.user));
        }
        await refreshData();

        if (data.isPassed) {
          confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.5 },
          });
          soundEffects.playCorrect();
        } else {
          soundEffects.playWrong();
        }

        return { earnedPoints: data.earnedPoints, isPassed: data.isPassed };
      }

      return { earnedPoints: 0, isPassed: false };
    } catch (err) {
      console.error('Complete quiz error:', err);
      return { earnedPoints: 0, isPassed: false };
    }
  };

  const updateClaimStatus = async (claimId: string, status: 'Terklaim' | 'Diproses' | 'Selesai'): Promise<boolean> => {
    try {
      const response = await fetch(`/api/claims/${claimId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (response.ok) {
        await refreshData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error updating claim status:', err);
      return false;
    }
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
        isLoadingData,
        login,
        logout,
        refreshData,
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
