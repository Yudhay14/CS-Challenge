import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { db } from './src/db/index.js';
import { users, quizzes, rewards, claims, quizHistories } from './src/db/schema.js';
import { eq, or, desc } from 'drizzle-orm';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ================= API ROUTES ================= //

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: 'cloud_sql_postgres' });
  });

  // 1. Authentication Login (Universal - reads user role/jabatan from database)
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { identifier, password } = req.body;
      if (!identifier || !password) {
        return res.status(400).json({ success: false, message: 'Username/Email dan kata sandi wajib diisi.' });
      }

      const trimmedIdentifier = identifier.trim().toLowerCase();

      // Find user matching username or email
      const userList = await db
        .select()
        .from(users)
        .where(
          or(
            eq(users.username, trimmedIdentifier),
            eq(users.email, trimmedIdentifier)
          )
        );

      if (userList.length === 0) {
        return res.status(401).json({
          success: false,
          message: 'Akun tidak ditemukan. Periksa kembali username atau email Anda.',
        });
      }

      const user = userList[0];

      // Verify password
      if (user.password !== password) {
        return res.status(401).json({
          success: false,
          message: 'Kata sandi tidak sesuai. Silakan coba lagi.',
        });
      }

      // Safe user object (excluding plain password)
      const { password: _, ...safeUser } = user;

      return res.json({
        success: true,
        user: safeUser,
        role: user.role, // 'agent' or 'supervisor' read directly from database
        message: `Selamat datang kembali, ${user.name}!`,
      });
    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({ success: false, message: 'Terjadi kendala pada server database.' });
    }
  });

  // 2. Get User Profile & Refresh Data
  app.get('/api/users/:id', async (req, res) => {
    try {
      const userId = parseInt(req.params.id, 10);
      if (isNaN(userId)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      const userList = await db.select().from(users).where(eq(users.id, userId));
      if (userList.length === 0) {
        return res.status(404).json({ error: 'User tidak ditemukan' });
      }

      const { password: _, ...safeUser } = userList[0];
      return res.json(safeUser);
    } catch (error) {
      console.error('Fetch user error:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  });

  // 3. Get All Agents for Supervisor Monitoring & Leaderboard
  app.get('/api/users-list', async (req, res) => {
    try {
      const allUsers = await db.select().from(users);
      const safeUsers = allUsers.map(({ password: _, ...rest }) => rest);
      return res.json(safeUsers);
    } catch (error) {
      console.error('Fetch all users error:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  });

  // 4. Quizzes API
  app.get('/api/quizzes', async (req, res) => {
    try {
      const quizList = await db.select().from(quizzes).orderBy(desc(quizzes.createdAt));
      // Parse questions JSON string to Array for frontend
      const parsed = quizList.map((q) => {
        let questionsArr = [];
        try {
          questionsArr = JSON.parse(q.questions);
        } catch {
          questionsArr = [];
        }
        return {
          ...q,
          questions: questionsArr,
        };
      });
      return res.json(parsed);
    } catch (error) {
      console.error('Fetch quizzes error:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  });

  app.post('/api/quizzes', async (req, res) => {
    try {
      const { title, description, timeLimitSeconds, pointsReward, category, isActive, createdBy, questions } = req.body;
      const newQuizId = `quiz-${Date.now()}`;
      const questionsStr = typeof questions === 'string' ? questions : JSON.stringify(questions || []);

      await db.insert(quizzes).values({
        id: newQuizId,
        title: title || 'Quiz Baru CS',
        description: description || 'Deskripsi quiz',
        timeLimitSeconds: timeLimitSeconds || 60,
        pointsReward: pointsReward || 50,
        category: category || 'Product Knowledge',
        isActive: isActive !== undefined ? isActive : true,
        createdBy: createdBy || 'Supervisor QA',
        questions: questionsStr,
      });

      return res.json({ success: true, id: newQuizId });
    } catch (error) {
      console.error('Create quiz error:', error);
      return res.status(500).json({ error: 'Gagal membuat quiz baru' });
    }
  });

  app.put('/api/quizzes/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, timeLimitSeconds, pointsReward, category, isActive, questions } = req.body;

      const updateData: Record<string, any> = {};
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (timeLimitSeconds !== undefined) updateData.timeLimitSeconds = timeLimitSeconds;
      if (pointsReward !== undefined) updateData.pointsReward = pointsReward;
      if (category !== undefined) updateData.category = category;
      if (isActive !== undefined) updateData.isActive = isActive;
      if (questions !== undefined) {
        updateData.questions = typeof questions === 'string' ? questions : JSON.stringify(questions);
      }

      await db.update(quizzes).set(updateData).where(eq(quizzes.id, id));
      return res.json({ success: true });
    } catch (error) {
      console.error('Update quiz error:', error);
      return res.status(500).json({ error: 'Gagal memperbarui quiz' });
    }
  });

  app.delete('/api/quizzes/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(quizzes).where(eq(quizzes.id, id));
      return res.json({ success: true });
    } catch (error) {
      console.error('Delete quiz error:', error);
      return res.status(500).json({ error: 'Gagal menghapus quiz' });
    }
  });

  // 5. Complete Quiz & Award Points
  app.post('/api/quizzes/:id/complete', async (req, res) => {
    try {
      const quizId = req.params.id;
      const { userId, correctAnswersCount, totalQuestions, timeSpentSeconds } = req.body;

      const userList = await db.select().from(users).where(eq(users.id, userId));
      if (userList.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      const currentUser = userList[0];

      const quizList = await db.select().from(quizzes).where(eq(quizzes.id, quizId));
      if (quizList.length === 0) {
        return res.status(404).json({ error: 'Quiz not found' });
      }
      const quiz = quizList[0];

      const passThreshold = Math.ceil(totalQuestions * 0.6);
      const isPassed = correctAnswersCount >= passThreshold;

      let earnedPoints = 0;
      if (isPassed) {
        earnedPoints = Math.round((correctAnswersCount / totalQuestions) * quiz.pointsReward);
        const newPoints = currentUser.points + earnedPoints;

        // Upgrade tier level based on total points
        let newLevel = currentUser.level;
        if (newPoints >= 1000) newLevel = 'Platinum Tier (Master CS)';
        else if (newPoints >= 500) newLevel = 'Gold Tier (Senior Agent)';
        else if (newPoints >= 200) newLevel = 'Silver Tier (Agent Terlatih)';
        else newLevel = 'Bronze Tier (Agent Baru)';

        await db
          .update(users)
          .set({ points: newPoints, level: newLevel })
          .where(eq(users.id, currentUser.id));
      }

      // Record in quiz_histories table
      const historyId = `qh-${Date.now()}`;
      await db.insert(quizHistories).values({
        id: historyId,
        userId: currentUser.id,
        agentName: currentUser.name,
        quizId: quiz.id,
        quizTitle: quiz.title,
        score: correctAnswersCount,
        totalQuestions,
        pointsEarned: earnedPoints,
        timeSpentSeconds,
        passed: isPassed,
        completedAt: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      });

      // Fetch fresh user data
      const updatedUserList = await db.select().from(users).where(eq(users.id, currentUser.id));
      const { password: _, ...safeUser } = updatedUserList[0];

      return res.json({
        success: true,
        earnedPoints,
        isPassed,
        user: safeUser,
      });
    } catch (error) {
      console.error('Complete quiz error:', error);
      return res.status(500).json({ error: 'Gagal memproses penyelesaian quiz' });
    }
  });

  // 6. Rewards Catalog API
  app.get('/api/rewards', async (req, res) => {
    try {
      const rewardList = await db.select().from(rewards).orderBy(desc(rewards.createdAt));
      return res.json(rewardList);
    } catch (error) {
      console.error('Fetch rewards error:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  });

  app.post('/api/rewards', async (req, res) => {
    try {
      const { title, description, pointsRequired, imageUrl, stock, category } = req.body;
      const newRewardId = `reward-${Date.now()}`;

      await db.insert(rewards).values({
        id: newRewardId,
        title: title || 'Reward Voucher Baru',
        description: description || 'Deskripsi reward voucher',
        pointsRequired: pointsRequired || 100,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&auto=format&fit=crop&q=80',
        stock: stock || 10,
        claimedCount: 0,
        category: category || 'Voucher Belanja',
      });

      return res.json({ success: true, id: newRewardId });
    } catch (error) {
      console.error('Create reward error:', error);
      return res.status(500).json({ error: 'Gagal membuat reward baru' });
    }
  });

  app.put('/api/rewards/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, pointsRequired, imageUrl, stock, category } = req.body;

      const updateData: Record<string, any> = {};
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (pointsRequired !== undefined) updateData.pointsRequired = pointsRequired;
      if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
      if (stock !== undefined) updateData.stock = stock;
      if (category !== undefined) updateData.category = category;

      await db.update(rewards).set(updateData).where(eq(rewards.id, id));
      return res.json({ success: true });
    } catch (error) {
      console.error('Update reward error:', error);
      return res.status(500).json({ error: 'Gagal memperbarui reward' });
    }
  });

  app.delete('/api/rewards/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(rewards).where(eq(rewards.id, id));
      return res.json({ success: true });
    } catch (error) {
      console.error('Delete reward error:', error);
      return res.status(500).json({ error: 'Gagal menghapus reward' });
    }
  });

  // 7. Claim Reward API
  app.post('/api/rewards/:id/claim', async (req, res) => {
    try {
      const rewardId = req.params.id;
      const { userId } = req.body;

      const userList = await db.select().from(users).where(eq(users.id, userId));
      if (userList.length === 0) {
        return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
      }
      const currentUser = userList[0];

      const rewardList = await db.select().from(rewards).where(eq(rewards.id, rewardId));
      if (rewardList.length === 0) {
        return res.status(404).json({ success: false, message: 'Reward tidak ditemukan.' });
      }
      const reward = rewardList[0];

      if (reward.stock <= 0) {
        return res.status(400).json({ success: false, message: 'Maaf, stok reward ini sudah habis.' });
      }

      if (currentUser.points < reward.pointsRequired) {
        return res.status(400).json({
          success: false,
          message: `Poin tidak mencukupi. Butuh ${reward.pointsRequired} poin, kamu baru memiliki ${currentUser.points} poin. Selesaikan quiz untuk menambah poin!`,
        });
      }

      // Deduct points
      const newPoints = currentUser.points - reward.pointsRequired;
      await db.update(users).set({ points: newPoints }).where(eq(users.id, currentUser.id));

      // Update reward stock & claimedCount
      await db
        .update(rewards)
        .set({
          stock: Math.max(0, reward.stock - 1),
          claimedCount: reward.claimedCount + 1,
        })
        .where(eq(rewards.id, reward.id));

      // Create claim voucher record
      const randomCode = `RWD-${Math.floor(1000 + Math.random() * 9000)}-${currentUser.name.substring(0, 2).toUpperCase()}`;
      const claimId = `claim-${Date.now()}`;

      await db.insert(claims).values({
        id: claimId,
        userId: currentUser.id,
        agentName: currentUser.name,
        agentAvatar: currentUser.avatar,
        rewardId: reward.id,
        rewardTitle: reward.title,
        rewardImageUrl: reward.imageUrl,
        pointsSpent: reward.pointsRequired,
        claimCode: randomCode,
        status: 'Terklaim',
        claimedAt: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      });

      const updatedUserList = await db.select().from(users).where(eq(users.id, currentUser.id));
      const { password: _, ...safeUser } = updatedUserList[0];

      return res.json({
        success: true,
        message: `Selamat! Kamu berhasil menukarkan ${reward.pointsRequired} poin untuk ${reward.title}.`,
        claimCode: randomCode,
        user: safeUser,
      });
    } catch (error) {
      console.error('Claim reward error:', error);
      return res.status(500).json({ success: false, message: 'Gagal memproses klaim reward.' });
    }
  });

  // 8. Claims Log API
  app.get('/api/claims', async (req, res) => {
    try {
      const claimList = await db.select().from(claims).orderBy(desc(claims.createdAt));
      return res.json(claimList);
    } catch (error) {
      console.error('Fetch claims error:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  });

  app.put('/api/claims/:id/status', async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      await db.update(claims).set({ status }).where(eq(claims.id, id));
      return res.json({ success: true });
    } catch (error) {
      console.error('Update claim status error:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  });

  // 9. Quiz Histories API
  app.get('/api/quiz-histories', async (req, res) => {
    try {
      const historyList = await db.select().from(quizHistories).orderBy(desc(quizHistories.createdAt));
      return res.json(historyList);
    } catch (error) {
      console.error('Fetch quiz histories error:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  });

  // ================= VITE MIDDLEWARE ================= //
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CS Gamify Server running on http://localhost:${PORT}`);
  });
}

startServer();
