export type Role = 'agent' | 'supervisor';

export interface User {
  id: number | string;
  name: string;
  role: Role;
  avatar: string;
  email: string;
  username: string;
  password?: string;
  points: number;
  level: string;
  department: string;
  completedQuizIds?: string[];
  claimedRewardIds?: string[];
  totalTicketsResolved: number;
  csatScore: number | string;
  createdAt?: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation?: string;
}

export interface QuizChallenge {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty?: 'Mudah' | 'Sedang' | 'Sulit';
  timeLimitSeconds: number; // in seconds
  pointsReward: number;
  questions: Question[];
  createdAt: string;
  createdBy: string;
  isActive: boolean;
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  pointsRequired: number;
  imageUrl: string;
  category: string;
  stock: number;
  claimedCount: number;
}

export interface ClaimRecord {
  id: string;
  userId?: number;
  agentId?: string;
  agentName: string;
  agentAvatar: string;
  rewardId: string;
  rewardTitle: string;
  rewardImageUrl: string;
  pointsSpent: number;
  claimedAt: string;
  claimCode: string;
  status: 'Terklaim' | 'Diproses' | 'Selesai';
}

export interface QuizHistory {
  id: string;
  userId?: number;
  agentId?: string;
  agentName: string;
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  pointsEarned: number;
  timeSpentSeconds: number;
  completedAt: string;
  passed: boolean;
}
