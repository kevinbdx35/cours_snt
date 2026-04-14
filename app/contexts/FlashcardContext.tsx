import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import type { Flashcard, FlashcardSession, FlashcardStats, SpacedRepetitionData, ReviewGrade } from '../types/flashcard';

interface FlashcardState {
  flashcards: Flashcard[];
  sessions: FlashcardSession[];
  currentSession: FlashcardSession | null;
  spacedRepetitionData: SpacedRepetitionData[];
  stats: FlashcardStats;
  isLoading: boolean;
}

type FlashcardAction =
  | { type: 'SET_FLASHCARDS'; payload: Flashcard[] }
  | { type: 'ADD_FLASHCARD'; payload: Flashcard }
  | { type: 'UPDATE_FLASHCARD'; payload: Flashcard }
  | { type: 'START_SESSION'; payload: { theme?: string; difficulty?: string; cardIds: string[] } }
  | { type: 'END_SESSION' }
  | { type: 'REVIEW_CARD'; payload: { cardId: string; correct: boolean; timeSpent: number; grade: ReviewGrade } }
  | { type: 'UPDATE_SPACED_REPETITION'; payload: SpacedRepetitionData }
  | { type: 'SET_LOADING'; payload: boolean };

// Algorithme de répétition espacée (SM-2)
function calculateNextReview(
  easeFactor: number,
  interval: number,
  repetitions: number,
  grade: ReviewGrade
): { newEaseFactor: number; newInterval: number; newRepetitions: number } {
  let newEaseFactor = easeFactor;
  let newInterval = interval;
  let newRepetitions = repetitions;

  if (grade >= 3) {
    // Réponse correcte
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easeFactor);
    }
    newRepetitions = repetitions + 1;
  } else {
    // Réponse incorrecte
    newRepetitions = 0;
    newInterval = 1;
  }

  // Ajuster le facteur de facilité
  newEaseFactor = easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  if (newEaseFactor < 1.3) {
    newEaseFactor = 1.3;
  }

  return { newEaseFactor, newInterval, newRepetitions };
}

const SAMPLE_FLASHCARDS: Flashcard[] = [
  // Internet
  {
    id: 'internet-1',
    question: 'Qu\'est-ce qu\'une adresse IP ?',
    answer: 'Une adresse IP est un identifiant numérique unique attribué à chaque appareil connecté à un réseau informatique.',
    explanation: 'L\'adresse IP permet d\'identifier et de localiser un appareil sur le réseau, comme une adresse postale pour un ordinateur.',
    category: 'Protocoles réseau',
    theme: 'internet',
    difficulty: 'facile',
    tags: ['IP', 'réseau', 'protocole'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },
  {
    id: 'internet-2',
    question: 'Quelle est la différence entre HTTP et HTTPS ?',
    answer: 'HTTPS est la version sécurisée de HTTP, avec chiffrement des données via SSL/TLS.',
    explanation: 'HTTP transfère les données en clair, tandis que HTTPS les chiffre pour protéger la confidentialité et l\'intégrité.',
    category: 'Protocoles web',
    theme: 'internet',
    difficulty: 'moyen',
    tags: ['HTTP', 'HTTPS', 'sécurité', 'SSL'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },
  {
    id: 'internet-3',
    question: 'Qu\'est-ce qu\'un serveur DNS ?',
    answer: 'Un serveur DNS traduit les noms de domaine en adresses IP.',
    explanation: 'Le DNS (Domain Name System) permet de convertir des noms comme "google.com" en adresses IP comme "142.250.185.78".',
    category: 'Infrastructure réseau',
    theme: 'internet',
    difficulty: 'moyen',
    tags: ['DNS', 'domaine', 'résolution'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },

  // Web
  {
    id: 'web-1',
    question: 'Que signifie HTML ?',
    answer: 'HyperText Markup Language - langage de balisage pour structurer le contenu web.',
    explanation: 'HTML utilise des balises pour définir la structure et le sens du contenu d\'une page web.',
    category: 'Langages web',
    theme: 'web',
    difficulty: 'facile',
    tags: ['HTML', 'balisage', 'structure'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },
  {
    id: 'web-2',
    question: 'À quoi sert CSS ?',
    answer: 'CSS (Cascading Style Sheets) sert à définir l\'apparence et la mise en forme des pages web.',
    explanation: 'CSS sépare le contenu (HTML) de la présentation, permettant de styliser les éléments web.',
    category: 'Stylisation',
    theme: 'web',
    difficulty: 'facile',
    tags: ['CSS', 'style', 'mise en forme'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },
  {
    id: 'web-3',
    question: 'Qu\'est-ce que le responsive design ?',
    answer: 'Le responsive design adapte l\'affichage d\'un site web à différentes tailles d\'écran.',
    explanation: 'Utilise des media queries CSS et des grilles flexibles pour optimiser l\'expérience sur tous les appareils.',
    category: 'Design adaptatif',
    theme: 'web',
    difficulty: 'moyen',
    tags: ['responsive', 'mobile', 'adaptation'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },

  // Données structurées
  {
    id: 'donnees-1',
    question: 'Qu\'est-ce qu\'une base de données relationnelle ?',
    answer: 'Une base de données qui organise les données en tables liées par des relations.',
    explanation: 'Utilise des clés primaires et étrangères pour établir des relations entre les tables.',
    category: 'Bases de données',
    theme: 'donnees-structurees',
    difficulty: 'moyen',
    tags: ['BDD', 'relationnel', 'tables'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },
  {
    id: 'donnees-2',
    question: 'Que signifie SQL ?',
    answer: 'Structured Query Language - langage de requête pour bases de données.',
    explanation: 'SQL permet de créer, lire, modifier et supprimer des données dans une base de données relationnelle.',
    category: 'Langages de requête',
    theme: 'donnees-structurees',
    difficulty: 'facile',
    tags: ['SQL', 'requête', 'langage'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },

  // Intelligence artificielle
  {
    id: 'ia-1',
    question: 'Qu\'est-ce que l\'apprentissage automatique (machine learning) ?',
    answer: 'Méthode d\'IA qui permet aux machines d\'apprendre à partir de données sans programmation explicite.',
    explanation: 'L\'algorithme identifie des patterns dans les données pour faire des prédictions ou prendre des décisions.',
    category: 'Apprentissage automatique',
    theme: 'intelligence-artificielle',
    difficulty: 'moyen',
    tags: ['ML', 'apprentissage', 'algorithme'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  },
  {
    id: 'ia-2',
    question: 'Quelle est la différence entre IA faible et IA forte ?',
    answer: 'L\'IA faible est spécialisée dans une tâche, l\'IA forte aurait une intelligence générale comme l\'humain.',
    explanation: 'L\'IA faible existe aujourd\'hui (reconnaissance vocale, jeux), l\'IA forte reste théorique.',
    category: 'Types d\'IA',
    theme: 'intelligence-artificielle',
    difficulty: 'difficile',
    tags: ['IA faible', 'IA forte', 'AGI'],
    createdAt: new Date().toISOString(),
    reviewCount: 0,
    successRate: 0
  }
];

const initialState: FlashcardState = {
  flashcards: SAMPLE_FLASHCARDS,
  sessions: [],
  currentSession: null,
  spacedRepetitionData: [],
  stats: {
    totalCards: SAMPLE_FLASHCARDS.length,
    masteredCards: 0,
    reviewingCards: 0,
    newCards: SAMPLE_FLASHCARDS.length,
    streakDays: 0,
    averageSuccessRate: 0,
    totalTimeSpent: 0,
    sessionHistory: []
  },
  isLoading: false
};

function flashcardReducer(state: FlashcardState, action: FlashcardAction): FlashcardState {
  switch (action.type) {
    case 'SET_FLASHCARDS':
      return { ...state, flashcards: action.payload };

    case 'ADD_FLASHCARD':
      return {
        ...state,
        flashcards: [...state.flashcards, action.payload],
        stats: { ...state.stats, totalCards: state.stats.totalCards + 1, newCards: state.stats.newCards + 1 }
      };

    case 'START_SESSION': {
      const { theme, difficulty, cardIds } = action.payload;
      const newSession: FlashcardSession = {
        id: `session-${Date.now()}`,
        userId: 'default',
        startedAt: new Date().toISOString(),
        totalCards: cardIds.length,
        correctAnswers: 0,
        theme,
        difficulty,
        cards: []
      };
      return { ...state, currentSession: newSession };
    }

    case 'END_SESSION': {
      if (!state.currentSession) return state;
      
      const completedSession = {
        ...state.currentSession,
        completedAt: new Date().toISOString()
      };
      
      return {
        ...state,
        currentSession: null,
        sessions: [...state.sessions, completedSession],
        stats: {
          ...state.stats,
          sessionHistory: [...state.stats.sessionHistory, completedSession]
        }
      };
    }

    case 'REVIEW_CARD': {
      const { cardId, correct, timeSpent, grade } = action.payload;
      
      if (!state.currentSession) return state;

      // Mettre à jour la session courante
      const updatedSession = {
        ...state.currentSession,
        correctAnswers: state.currentSession.correctAnswers + (correct ? 1 : 0),
        cards: [...state.currentSession.cards, {
          cardId,
          correct,
          timeSpent,
          reviewedAt: new Date().toISOString()
        }]
      };

      // Mettre à jour les statistiques de la carte
      const updatedFlashcards = state.flashcards.map(card => {
        if (card.id === cardId) {
          const newReviewCount = card.reviewCount + 1;
          const newSuccessRate = ((card.successRate * card.reviewCount) + (correct ? 1 : 0)) / newReviewCount;
          return {
            ...card,
            reviewCount: newReviewCount,
            successRate: newSuccessRate,
            lastReviewed: new Date().toISOString()
          };
        }
        return card;
      });

      // Calculer les nouvelles données de répétition espacée
      const existingSRData = state.spacedRepetitionData.find(sr => sr.cardId === cardId);
      const { newEaseFactor, newInterval, newRepetitions } = calculateNextReview(
        existingSRData?.easeFactor || 2.5,
        existingSRData?.interval || 0,
        existingSRData?.repetitions || 0,
        grade
      );

      const nextReviewDate = new Date();
      nextReviewDate.setDate(nextReviewDate.getDate() + newInterval);

      const updatedSRData = state.spacedRepetitionData.filter(sr => sr.cardId !== cardId);
      updatedSRData.push({
        cardId,
        easeFactor: newEaseFactor,
        interval: newInterval,
        repetitions: newRepetitions,
        nextReviewDate: nextReviewDate.toISOString(),
        lastReviewGrade: grade
      });

      return {
        ...state,
        currentSession: updatedSession,
        flashcards: updatedFlashcards,
        spacedRepetitionData: updatedSRData
      };
    }

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
}

interface FlashcardContextType {
  state: FlashcardState;
  startSession: (theme?: string, difficulty?: string, cardIds?: string[]) => void;
  endSession: () => void;
  reviewCard: (cardId: string, correct: boolean, timeSpent: number, grade: ReviewGrade) => void;
  getCardsDueForReview: () => Flashcard[];
  getCardsByTheme: (theme: string) => Flashcard[];
  getCardsByDifficulty: (difficulty: string) => Flashcard[];
  addFlashcard: (flashcard: Omit<Flashcard, 'id' | 'createdAt' | 'reviewCount' | 'successRate'>) => void;
}

const FlashcardContext = createContext<FlashcardContextType | undefined>(undefined);

export function FlashcardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(flashcardReducer, initialState);

  // Charger les données depuis localStorage
  useEffect(() => {
    const savedFlashcards = localStorage.getItem('snt-flashcards');
    const savedSessions = localStorage.getItem('snt-flashcard-sessions');
    const savedSRData = localStorage.getItem('snt-spaced-repetition');

    if (savedFlashcards) {
      try {
        const flashcards = JSON.parse(savedFlashcards);
        dispatch({ type: 'SET_FLASHCARDS', payload: flashcards });
      } catch (error) {
        console.error('Erreur lors du chargement des flashcards:', error);
      }
    }
  }, []);

  // Sauvegarder les données avec debounce (évite les écritures trop fréquentes)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      localStorage.setItem('snt-flashcards', JSON.stringify(state.flashcards));
      localStorage.setItem('snt-flashcard-sessions', JSON.stringify(state.sessions));
      localStorage.setItem('snt-spaced-repetition', JSON.stringify(state.spacedRepetitionData));
    }, 300);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [state.flashcards, state.sessions, state.spacedRepetitionData]);

  const startSession = (theme?: string, difficulty?: string, cardIds?: string[]) => {
    let selectedCardIds = cardIds;
    
    if (!selectedCardIds) {
      // Sélectionner automatiquement les cartes selon les critères
      let filteredCards = state.flashcards;
      
      if (theme) {
        filteredCards = filteredCards.filter(card => card.theme === theme);
      }
      
      if (difficulty) {
        filteredCards = filteredCards.filter(card => card.difficulty === difficulty);
      }
      
      selectedCardIds = filteredCards.map(card => card.id);
    }
    
    dispatch({ type: 'START_SESSION', payload: { theme, difficulty, cardIds: selectedCardIds } });
  };

  const endSession = () => {
    dispatch({ type: 'END_SESSION' });
  };

  const reviewCard = (cardId: string, correct: boolean, timeSpent: number, grade: ReviewGrade) => {
    dispatch({ type: 'REVIEW_CARD', payload: { cardId, correct, timeSpent, grade } });
  };

  const getCardsDueForReview = (): Flashcard[] => {
    const now = new Date();
    const dueCards = state.flashcards.filter(card => {
      const srData = state.spacedRepetitionData.find(sr => sr.cardId === card.id);
      if (!srData) return true; // Nouvelles cartes
      return new Date(srData.nextReviewDate) <= now;
    });
    return dueCards;
  };

  const getCardsByTheme = (theme: string): Flashcard[] => {
    return state.flashcards.filter(card => card.theme === theme);
  };

  const getCardsByDifficulty = (difficulty: string): Flashcard[] => {
    return state.flashcards.filter(card => card.difficulty === difficulty);
  };

  const addFlashcard = (flashcardData: Omit<Flashcard, 'id' | 'createdAt' | 'reviewCount' | 'successRate'>) => {
    const newFlashcard: Flashcard = {
      ...flashcardData,
      id: `card-${Date.now()}`,
      createdAt: new Date().toISOString(),
      reviewCount: 0,
      successRate: 0
    };
    dispatch({ type: 'ADD_FLASHCARD', payload: newFlashcard });
  };

  return (
    <FlashcardContext.Provider value={{
      state,
      startSession,
      endSession,
      reviewCard,
      getCardsDueForReview,
      getCardsByTheme,
      getCardsByDifficulty,
      addFlashcard
    }}>
      {children}
    </FlashcardContext.Provider>
  );
}

export function useFlashcards() {
  const context = useContext(FlashcardContext);
  if (context === undefined) {
    throw new Error('useFlashcards must be used within a FlashcardProvider');
  }
  return context;
}