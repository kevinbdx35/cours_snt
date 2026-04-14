export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  category: 'module' | 'simulator' | 'quiz' | 'streak' | 'achievement';
  condition: BadgeCondition;
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface BadgeCondition {
  type: 'module_complete' | 'quiz_score' | 'simulator_use' | 'streak_days' | 'total_points' | 'time_spent';
  target?: string; // module id, simulator type, etc.
  value: number; // score threshold, days, points, etc.
  operator: 'gte' | 'eq' | 'lte';
}

export interface UserProgress {
  userId: string;
  totalPoints: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  badges: string[]; // badge ids
  moduleProgress: Record<string, ModuleProgress>;
  streakDays: number;
  lastActivityDate: string;
  totalTimeSpent: number; // in minutes
  achievements: Achievement[];
}

export interface ModuleProgress {
  moduleId: string;
  sectionsCompleted: string[];
  quizScores: QuizScore[];
  simulatorsUsed: string[];
  completionPercentage: number;
  timeSpent: number;
  firstStarted?: string;
  lastAccessed?: string;
  completed?: string;
}

export interface QuizScore {
  quizId: string;
  score: number;
  maxScore: number;
  percentage: number;
  attempts: number;
  bestScore: number;
  completedAt: string;
}

export interface Achievement {
  id: string;
  unlockedAt: string;
  progress?: number;
}

export interface LevelConfig {
  level: number;
  minXP: number;
  title: string;
  color: string;
  perks: string[];
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'special';
  startDate: string;
  endDate: string;
  condition: BadgeCondition;
  reward: {
    points: number;
    badge?: string;
    title?: string;
  };
  active: boolean;
}

export interface Leaderboard {
  period: 'daily' | 'weekly' | 'monthly' | 'all-time';
  users: LeaderboardEntry[];
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar?: string;
  points: number;
  level: number;
  badges: number;
  rank: number;
}