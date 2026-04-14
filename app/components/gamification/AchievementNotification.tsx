import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Star, TrophyFilled } from '@carbon/icons-react';
import { useGamification } from '../../contexts/GamificationContext';

interface AchievementToast {
  id: string;
  type: 'badge' | 'level' | 'points';
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  points?: number;
}

export function AchievementNotification() {
  const { state, getBadgeById } = useGamification();
  const [toasts, setToasts] = useState<AchievementToast[]>([]);
  const [lastBadgeCount, setLastBadgeCount] = useState(state.userProgress.badges.length);
  const [lastLevel, setLastLevel] = useState(state.userProgress.level);
  const [lastPoints, setLastPoints] = useState(state.userProgress.totalPoints);

  useEffect(() => {
    // Nouveau badge débloqué
    if (state.userProgress.badges.length > lastBadgeCount) {
      const newBadges = state.userProgress.badges.slice(lastBadgeCount);
      newBadges.forEach(badgeId => {
        const badge = getBadgeById(badgeId);
        if (badge) {
          const toast: AchievementToast = {
            id: `badge-${badgeId}-${Date.now()}`,
            type: 'badge',
            title: `🎉 Badge débloqué !`,
            subtitle: `${badge.icon} ${badge.name} (+${badge.points} pts)`,
            icon: badge.icon,
            color: badge.color,
            points: badge.points
          };
          
          setToasts(prev => [...prev, toast]);
          
          // Animation et son (si supporté)
          if ('vibrate' in navigator) {
            navigator.vibrate([100, 50, 100]);
          }
        }
      });
      setLastBadgeCount(state.userProgress.badges.length);
    }

    // Nouveau niveau atteint
    if (state.userProgress.level > lastLevel) {
      const toast: AchievementToast = {
        id: `level-${state.userProgress.level}-${Date.now()}`,
        type: 'level',
        title: `🎊 Niveau supérieur !`,
        subtitle: `Niveau ${state.userProgress.level} atteint !`,
        icon: '🏆',
        color: '#f1c40f'
      };
      
      setToasts(prev => [...prev, toast]);
      setLastLevel(state.userProgress.level);
    }

    // Palier de points atteint
    const pointMilestones = [100, 250, 500, 1000, 2500, 5000, 10000];
    const crossedMilestone = pointMilestones.find(milestone => 
      lastPoints < milestone && state.userProgress.totalPoints >= milestone
    );
    
    if (crossedMilestone) {
      const toast: AchievementToast = {
        id: `points-${crossedMilestone}-${Date.now()}`,
        type: 'points',
        title: `💎 Palier atteint !`,
        subtitle: `${crossedMilestone.toLocaleString()} points accumulés`,
        icon: '💎',
        color: '#9b59b6',
        points: crossedMilestone
      };
      
      setToasts(prev => [...prev, toast]);
    }
    
    setLastPoints(state.userProgress.totalPoints);
  }, [state.userProgress.badges.length, state.userProgress.level, state.userProgress.totalPoints, lastBadgeCount, lastLevel, lastPoints, getBadgeById]);

  const removeToast = (toastId: string) => {
    setToasts(prev => prev.filter(t => t.id !== toastId));
  };

  // Auto-remove toasts after 5 seconds — un timer par toast, jamais recréé
  const timerMapRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    // Créer un timer uniquement pour les nouveaux toasts
    toasts.forEach(toast => {
      if (!timerMapRef.current.has(toast.id)) {
        const timer = setTimeout(() => {
          removeToast(toast.id);
          timerMapRef.current.delete(toast.id);
        }, 5000);
        timerMapRef.current.set(toast.id, timer);
      }
    });

    // Annuler les timers des toasts déjà supprimés manuellement
    timerMapRef.current.forEach((timer, id) => {
      if (!toasts.find(t => t.id === id)) {
        clearTimeout(timer);
        timerMapRef.current.delete(id);
      }
    });
  }, [toasts]);

  return (
    <div className="achievement-notifications">
      <style jsx>{`
        .achievement-notifications {
          position: fixed;
          top: 3rem;
          right: 1rem;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-width: 400px;
        }
        
        .achievement-toast {
          background: linear-gradient(135deg, ${toasts[0]?.color || '#3498db'} 0%, ${toasts[0]?.color || '#2980b9'} 100%);
          color: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
          display: flex;
          align-items: center;
          gap: 1rem;
          animation: slideIn 0.3s ease-out;
          position: relative;
          overflow: hidden;
        }
        
        .achievement-toast::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          animation: shimmer 2s ease-in-out;
        }
        
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        .toast-icon {
          font-size: 2rem;
          animation: bounce 0.6s ease-in-out;
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
        
        .toast-content {
          flex: 1;
        }
        
        .toast-title {
          font-size: 1rem;
          font-weight: bold;
          margin-bottom: 0.25rem;
        }
        
        .toast-subtitle {
          font-size: 0.875rem;
          opacity: 0.9;
        }
        
        .toast-close {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 4px;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        
        .toast-close:hover {
          opacity: 1;
          background: rgba(255, 255, 255, 0.1);
        }
        
        .points-indicator {
          background: rgba(255, 255, 255, 0.2);
          padding: 0.25rem 0.5rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: bold;
          margin-top: 0.25rem;
        }
      `}</style>
      
      {toasts.map((toast) => (
        <div key={toast.id} className="achievement-toast" style={{ background: `linear-gradient(135deg, ${toast.color} 0%, ${toast.color}dd 100%)` }}>
          <div className="toast-icon">{toast.icon}</div>
          <div className="toast-content">
            <div className="toast-title">{toast.title}</div>
            <div className="toast-subtitle">{toast.subtitle}</div>
            {toast.points && (
              <div className="points-indicator">+{toast.points} points</div>
            )}
          </div>
          <button 
            className="toast-close" 
            onClick={() => removeToast(toast.id)}
            aria-label="Fermer la notification"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}