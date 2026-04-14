export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  explanation?: string;
  category: string;
  theme: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
  tags: string[];
  createdAt: string;
  lastReviewed?: string;
  reviewCount: number;
  successRate: number;
  nextReviewDate?: string;
}

export interface FlashcardSession {
  id: string;
  userId: string;
  startedAt: string;
  completedAt?: string;
  totalCards: number;
  correctAnswers: number;
  theme?: string;
  difficulty?: string;
  cards: {
    cardId: string;
    correct: boolean;
    timeSpent: number; // en secondes
    reviewedAt: string;
  }[];
}

export interface FlashcardStats {
  totalCards: number;
  masteredCards: number;
  reviewingCards: number;
  newCards: number;
  streakDays: number;
  averageSuccessRate: number;
  totalTimeSpent: number; // en minutes
  sessionHistory: FlashcardSession[];
}

export interface SpacedRepetitionData {
  cardId: string;
  easeFactor: number; // 1.3 à 2.5+
  interval: number; // en jours
  repetitions: number;
  nextReviewDate: string;
  lastReviewGrade: number; // 0-5 (0=échec total, 5=parfait)
}

export type ReviewGrade = 0 | 1 | 2 | 3 | 4 | 5;
export type ReviewMode = 'nouveau' | 'revision' | 'difficile' | 'mixte';