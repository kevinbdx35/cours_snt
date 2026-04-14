import React, { createContext, useContext, useReducer, useEffect, useRef, type ReactNode } from 'react';
import type { UserProgress, Badge, LevelConfig, Challenge, Achievement } from '../types/gamification';

interface GamificationState {
  userProgress: UserProgress;
  badges: Badge[];
  levels: LevelConfig[];
  challenges: Challenge[];
  isLoading: boolean;
}

type GamificationAction =
  | { type: 'SET_USER_PROGRESS'; payload: UserProgress }
  | { type: 'ADD_POINTS'; payload: number }
  | { type: 'UNLOCK_BADGE'; payload: string }
  | { type: 'COMPLETE_SECTION'; payload: { moduleId: string; sectionId: string } }
  | { type: 'COMPLETE_QUIZ'; payload: { moduleId: string; quizId: string; score: number; maxScore: number } }
  | { type: 'USE_SIMULATOR'; payload: { moduleId: string; simulatorType: string } }
  | { type: 'UPDATE_TIME_SPENT'; payload: number }
  | { type: 'SET_LOADING'; payload: boolean };

const LEVELS: LevelConfig[] = [
  { level: 1, minXP: 0, title: 'Débutant Numérique', color: '#8e44ad', perks: ['Accès aux cours de base'] },
  { level: 2, minXP: 100, title: 'Explorateur Web', color: '#3498db', perks: ['Déblocage des simulateurs'] },
  { level: 3, minXP: 300, title: 'Codeur en Herbe', color: '#2ecc71', perks: ['Accès aux défis avancés'] },
  { level: 4, minXP: 600, title: 'Architecte Digital', color: '#f39c12', perks: ['Templates premium', 'Mode collaboratif'] },
  { level: 5, minXP: 1000, title: 'Expert Numérique', color: '#e74c3c', perks: ['Création de contenu', 'Mentoring'] },
  { level: 6, minXP: 1500, title: 'Maître SNT', color: '#9b59b6', perks: ['Accès complet', 'Statistiques avancées'] },
  { level: 7, minXP: 2500, title: 'Innovateur Tech', color: '#1abc9c', perks: ['Bêta-testeur', 'Influence développement'] },
  { level: 8, minXP: 4000, title: 'Pionnier Digital', color: '#34495e', perks: ['Certification SNT', 'Réseau pro'] },
  { level: 9, minXP: 6000, title: 'Guru Informatique', color: '#c0392b', perks: ['Mentorat expert', 'Conférences'] },
  { level: 10, minXP: 10000, title: 'Légende SNT', color: '#d4af37', perks: ['Hall of Fame', 'Impact éducatif'] }
];

const BADGES: Badge[] = [
  // Badges de module
  {
    id: 'internet-master',
    name: 'Maître d\'Internet',
    description: 'Complété le module Internet avec excellence',
    icon: '🌐',
    color: '#3498db',
    category: 'module',
    condition: { type: 'module_complete', target: 'internet', value: 100, operator: 'gte' },
    points: 100,
    rarity: 'common'
  },
  {
    id: 'web-wizard',
    name: 'Sorcier du Web',
    description: 'Maîtrisé tous les aspects du développement web',
    icon: '🧙‍♂️',
    color: '#2ecc71',
    category: 'module',
    condition: { type: 'module_complete', target: 'web', value: 100, operator: 'gte' },
    points: 100,
    rarity: 'common'
  },
  {
    id: 'data-scientist',
    name: 'Scientifique des Données',
    description: 'Expert en données structurées et traitements',
    icon: '📊',
    color: '#f39c12',
    category: 'module',
    condition: { type: 'module_complete', target: 'donnees-structurees', value: 100, operator: 'gte' },
    points: 100,
    rarity: 'common'
  },
  {
    id: 'ai-pioneer',
    name: 'Pionnier de l\'IA',
    description: 'Exploré les mystères de l\'intelligence artificielle',
    icon: '🤖',
    color: '#9b59b6',
    category: 'module',
    condition: { type: 'module_complete', target: 'intelligence-artificielle', value: 100, operator: 'gte' },
    points: 150,
    rarity: 'rare'
  },
  {
    id: 'iot-expert',
    name: 'Expert IoT',
    description: 'Maître des objets connectés et systèmes embarqués',
    icon: '🔌',
    color: '#e74c3c',
    category: 'module',
    condition: { type: 'module_complete', target: 'informatique-embarquee', value: 100, operator: 'gte' },
    points: 150,
    rarity: 'rare'
  },

  // Badges de quiz
  {
    id: 'quiz-perfectionist',
    name: 'Perfectionniste',
    description: 'Score parfait à 5 quiz différents',
    icon: '💯',
    color: '#2ecc71',
    category: 'quiz',
    condition: { type: 'quiz_score', value: 5, operator: 'gte' },
    points: 200,
    rarity: 'rare'
  },
  {
    id: 'quiz-champion',
    name: 'Champion de Quiz',
    description: 'Réussi 20 quiz avec plus de 90%',
    icon: '🏆',
    color: '#f1c40f',
    category: 'quiz',
    condition: { type: 'quiz_score', value: 20, operator: 'gte' },
    points: 300,
    rarity: 'epic'
  },

  // Badges de simulateur
  {
    id: 'simulator-explorer',
    name: 'Explorateur de Simulateurs',
    description: 'Utilisé tous les types de simulateurs',
    icon: '🔬',
    color: '#3498db',
    category: 'simulator',
    condition: { type: 'simulator_use', value: 6, operator: 'gte' },
    points: 150,
    rarity: 'rare'
  },
  {
    id: 'code-ninja',
    name: 'Ninja du Code',
    description: 'Passé 5 heures sur les playgrounds Python',
    icon: '🥷',
    color: '#34495e',
    category: 'simulator',
    condition: { type: 'time_spent', target: 'playground', value: 300, operator: 'gte' },
    points: 250,
    rarity: 'epic'
  },

  // Badges de streak
  {
    id: 'daily-learner',
    name: 'Apprenant Quotidien',
    description: 'Connecté 7 jours consécutifs',
    icon: '📅',
    color: '#e67e22',
    category: 'streak',
    condition: { type: 'streak_days', value: 7, operator: 'gte' },
    points: 100,
    rarity: 'common'
  },
  {
    id: 'dedication-master',
    name: 'Maître de la Dévotion',
    description: 'Streak de 30 jours',
    icon: '🔥',
    color: '#e74c3c',
    category: 'streak',
    condition: { type: 'streak_days', value: 30, operator: 'gte' },
    points: 500,
    rarity: 'legendary'
  },

  // Badges d'achievement
  {
    id: 'point-collector',
    name: 'Collectionneur de Points',
    description: 'Accumulé 1000 points',
    icon: '💎',
    color: '#9b59b6',
    category: 'achievement',
    condition: { type: 'total_points', value: 1000, operator: 'gte' },
    points: 100,
    rarity: 'rare'
  },
  {
    id: 'snt-legend',
    name: 'Légende SNT',
    description: 'Atteint le niveau maximum',
    icon: '👑',
    color: '#d4af37',
    category: 'achievement',
    condition: { type: 'total_points', value: 10000, operator: 'gte' },
    points: 1000,
    rarity: 'legendary'
  }
];

const initialState: GamificationState = {
  userProgress: {
    userId: 'default',
    totalPoints: 0,
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    badges: [],
    moduleProgress: {},
    streakDays: 0,
    lastActivityDate: '',
    totalTimeSpent: 0,
    achievements: []
  },
  badges: BADGES,
  levels: LEVELS,
  challenges: [],
  isLoading: false
};

function gamificationReducer(state: GamificationState, action: GamificationAction): GamificationState {
  switch (action.type) {
    case 'SET_USER_PROGRESS':
      return { ...state, userProgress: action.payload };
    
    case 'ADD_POINTS': {
      const newXP = state.userProgress.xp + action.payload;
      const newTotalPoints = state.userProgress.totalPoints + action.payload;
      let newLevel = state.userProgress.level;
      
      // Calculer le nouveau niveau
      for (let i = state.levels.length - 1; i >= 0; i--) {
        if (newXP >= state.levels[i].minXP) {
          newLevel = state.levels[i].level;
          break;
        }
      }
      
      const nextLevelConfig = state.levels.find(l => l.level === newLevel + 1);
      const xpToNextLevel = nextLevelConfig ? nextLevelConfig.minXP - newXP : 0;
      
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          totalPoints: newTotalPoints,
          xp: newXP,
          level: newLevel,
          xpToNextLevel
        }
      };
    }
    
    case 'UNLOCK_BADGE': {
      if (state.userProgress.badges.includes(action.payload)) {
        return state;
      }
      
      const badge = state.badges.find(b => b.id === action.payload);
      const bonusPoints = badge ? badge.points : 0;
      
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          badges: [...state.userProgress.badges, action.payload],
          totalPoints: state.userProgress.totalPoints + bonusPoints,
          xp: state.userProgress.xp + bonusPoints
        }
      };
    }
    
    case 'COMPLETE_SECTION': {
      const { moduleId, sectionId } = action.payload;
      const moduleProgress = state.userProgress.moduleProgress[moduleId] || {
        moduleId,
        sectionsCompleted: [],
        quizScores: [],
        simulatorsUsed: [],
        completionPercentage: 0,
        timeSpent: 0
      };
      
      if (moduleProgress.sectionsCompleted.includes(sectionId)) {
        return state;
      }
      
      const updatedSections = [...moduleProgress.sectionsCompleted, sectionId];
      
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          moduleProgress: {
            ...state.userProgress.moduleProgress,
            [moduleId]: {
              ...moduleProgress,
              sectionsCompleted: updatedSections,
              lastAccessed: new Date().toISOString()
            }
          }
        }
      };
    }
    
    case 'COMPLETE_QUIZ': {
      const { moduleId, quizId, score, maxScore } = action.payload;
      const percentage = Math.round((score / maxScore) * 100);
      const points = Math.round(percentage / 10) * 5; // 5-50 points selon le score
      
      const moduleProgress = state.userProgress.moduleProgress[moduleId] || {
        moduleId,
        sectionsCompleted: [],
        quizScores: [],
        simulatorsUsed: [],
        completionPercentage: 0,
        timeSpent: 0
      };
      
      const existingQuiz = moduleProgress.quizScores.find(q => q.quizId === quizId);
      let updatedQuizScores;
      
      if (existingQuiz) {
        updatedQuizScores = moduleProgress.quizScores.map(q => 
          q.quizId === quizId 
            ? { 
                ...q, 
                score, 
                percentage, 
                attempts: q.attempts + 1,
                bestScore: Math.max(q.bestScore, score),
                completedAt: new Date().toISOString()
              }
            : q
        );
      } else {
        updatedQuizScores = [...moduleProgress.quizScores, {
          quizId,
          score,
          maxScore,
          percentage,
          attempts: 1,
          bestScore: score,
          completedAt: new Date().toISOString()
        }];
      }
      
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          totalPoints: state.userProgress.totalPoints + points,
          xp: state.userProgress.xp + points,
          moduleProgress: {
            ...state.userProgress.moduleProgress,
            [moduleId]: {
              ...moduleProgress,
              quizScores: updatedQuizScores,
              lastAccessed: new Date().toISOString()
            }
          }
        }
      };
    }
    
    case 'USE_SIMULATOR': {
      const { moduleId, simulatorType } = action.payload;
      const points = 10; // Points pour utiliser un simulateur
      
      const moduleProgress = state.userProgress.moduleProgress[moduleId] || {
        moduleId,
        sectionsCompleted: [],
        quizScores: [],
        simulatorsUsed: [],
        completionPercentage: 0,
        timeSpent: 0
      };
      
      if (moduleProgress.simulatorsUsed.includes(simulatorType)) {
        return state;
      }
      
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          totalPoints: state.userProgress.totalPoints + points,
          xp: state.userProgress.xp + points,
          moduleProgress: {
            ...state.userProgress.moduleProgress,
            [moduleId]: {
              ...moduleProgress,
              simulatorsUsed: [...moduleProgress.simulatorsUsed, simulatorType],
              lastAccessed: new Date().toISOString()
            }
          }
        }
      };
    }
    
    case 'UPDATE_TIME_SPENT': {
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          totalTimeSpent: state.userProgress.totalTimeSpent + action.payload
        }
      };
    }
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    default:
      return state;
  }
}

interface GamificationContextType {
  state: GamificationState;
  addPoints: (points: number) => void;
  unlockBadge: (badgeId: string) => void;
  completeSection: (moduleId: string, sectionId: string) => void;
  completeQuiz: (moduleId: string, quizId: string, score: number, maxScore: number) => void;
  useSimulator: (moduleId: string, simulatorType: string) => void;
  updateTimeSpent: (minutes: number) => void;
  checkBadgeUnlocks: () => void;
  getBadgeById: (id: string) => Badge | undefined;
  getLevelConfig: (level: number) => LevelConfig | undefined;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export function GamificationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gamificationReducer, initialState);

  // Charger les données depuis localStorage au démarrage
  useEffect(() => {
    const savedProgress = localStorage.getItem('snt-user-progress');
    if (savedProgress) {
      try {
        const progress = JSON.parse(savedProgress);
        dispatch({ type: 'SET_USER_PROGRESS', payload: progress });
      } catch (error) {
        console.error('Erreur lors du chargement des progrès:', error);
      }
    }
  }, []);

  // Sauvegarder les données dans localStorage avec debounce (évite les écritures trop fréquentes)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      localStorage.setItem('snt-user-progress', JSON.stringify(state.userProgress));
    }, 300);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [state.userProgress]);

  const addPoints = (points: number) => {
    dispatch({ type: 'ADD_POINTS', payload: points });
  };

  const unlockBadge = (badgeId: string) => {
    dispatch({ type: 'UNLOCK_BADGE', payload: badgeId });
  };

  const completeSection = (moduleId: string, sectionId: string) => {
    dispatch({ type: 'COMPLETE_SECTION', payload: { moduleId, sectionId } });
    addPoints(20); // Points pour compléter une section
    checkBadgeUnlocks();
  };

  const completeQuiz = (moduleId: string, quizId: string, score: number, maxScore: number) => {
    dispatch({ type: 'COMPLETE_QUIZ', payload: { moduleId, quizId, score, maxScore } });
    checkBadgeUnlocks();
  };

  const useSimulator = (moduleId: string, simulatorType: string) => {
    dispatch({ type: 'USE_SIMULATOR', payload: { moduleId, simulatorType } });
    checkBadgeUnlocks();
  };

  const updateTimeSpent = (minutes: number) => {
    dispatch({ type: 'UPDATE_TIME_SPENT', payload: minutes });
  };

  const checkBadgeUnlocks = () => {
    state.badges.forEach(badge => {
      if (state.userProgress.badges.includes(badge.id)) return;
      
      let shouldUnlock = false;
      
      switch (badge.condition.type) {
        case 'total_points':
          shouldUnlock = state.userProgress.totalPoints >= badge.condition.value;
          break;
        case 'streak_days':
          shouldUnlock = state.userProgress.streakDays >= badge.condition.value;
          break;
        case 'quiz_score':
          const perfectQuizzes = Object.values(state.userProgress.moduleProgress)
            .flatMap(m => m.quizScores)
            .filter(q => q.percentage === 100).length;
          shouldUnlock = perfectQuizzes >= badge.condition.value;
          break;
        case 'simulator_use':
          const uniqueSimulators = new Set(
            Object.values(state.userProgress.moduleProgress)
              .flatMap(m => m.simulatorsUsed)
          ).size;
          shouldUnlock = uniqueSimulators >= badge.condition.value;
          break;
      }
      
      if (shouldUnlock) {
        unlockBadge(badge.id);
      }
    });
  };

  const getBadgeById = (id: string) => state.badges.find(b => b.id === id);
  const getLevelConfig = (level: number) => state.levels.find(l => l.level === level);

  return (
    <GamificationContext.Provider value={{
      state,
      addPoints,
      unlockBadge,
      completeSection,
      completeQuiz,
      useSimulator,
      updateTimeSpent,
      checkBadgeUnlocks,
      getBadgeById,
      getLevelConfig
    }}>
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  const context = useContext(GamificationContext);
  if (context === undefined) {
    throw new Error('useGamification must be used within a GamificationProvider');
  }
  return context;
}