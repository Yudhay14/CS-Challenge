import { pgTable, serial, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users Table (Role: 'agent' or 'supervisor')
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  name: text('name').notNull(),
  role: text('role').notNull().default('agent'), // 'agent' | 'supervisor'
  department: text('department').notNull().default('CS Operations'),
  points: integer('points').notNull().default(0), // Initial points 0
  csatScore: text('csat_score').notNull().default('4.85'),
  totalTicketsResolved: integer('total_tickets_resolved').notNull().default(0),
  avatar: text('avatar').notNull(),
  level: text('level').notNull().default('Silver Tier (Agent Pemula)'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Quizzes Table (Managed by Supervisor, Taken by Agent)
export const quizzes = pgTable('quizzes', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  timeLimitSeconds: integer('time_limit_seconds').notNull().default(60),
  pointsReward: integer('points_reward').notNull().default(50),
  category: text('category').notNull().default('Product Knowledge'),
  isActive: boolean('is_active').notNull().default(true),
  createdBy: text('created_by').notNull().default('Supervisor QA'),
  questions: text('questions').notNull(), // JSON string representation of questions array
  createdAt: timestamp('created_at').defaultNow(),
});

// Rewards Table (Redeemable with agent points)
export const rewards = pgTable('rewards', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  pointsRequired: integer('points_required').notNull(),
  imageUrl: text('image_url').notNull(),
  stock: integer('stock').notNull().default(10),
  claimedCount: integer('claimed_count').notNull().default(0),
  category: text('category').notNull().default('Voucher & Belanja'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Claims Table (Log of reward redemptions)
export const claims = pgTable('claims', {
  id: text('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  agentName: text('agent_name').notNull(),
  agentAvatar: text('agent_avatar').notNull(),
  rewardId: text('reward_id').notNull(),
  rewardTitle: text('reward_title').notNull(),
  rewardImageUrl: text('reward_image_url').notNull(),
  pointsSpent: integer('points_spent').notNull(),
  claimCode: text('claim_code').notNull(),
  status: text('status').notNull().default('Terklaim'), // 'Terklaim' | 'Diproses' | 'Selesai'
  claimedAt: text('claimed_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Quiz Histories Table (Log of quiz completions)
export const quizHistories = pgTable('quiz_histories', {
  id: text('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  agentName: text('agent_name').notNull(),
  quizId: text('quiz_id').notNull(),
  quizTitle: text('quiz_title').notNull(),
  score: integer('score').notNull(),
  totalQuestions: integer('total_questions').notNull(),
  pointsEarned: integer('points_earned').notNull(),
  timeSpentSeconds: integer('time_spent_seconds').notNull(),
  passed: boolean('passed').notNull(),
  completedAt: text('completed_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  claims: many(claims),
  quizHistories: many(quizHistories),
}));

export const claimsRelations = relations(claims, ({ one }) => ({
  user: one(users, {
    fields: [claims.userId],
    references: [users.id],
  }),
}));

export const quizHistoriesRelations = relations(quizHistories, ({ one }) => ({
  user: one(users, {
    fields: [quizHistories.userId],
    references: [users.id],
  }),
}));
