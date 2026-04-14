import React, { useState } from 'react';
import { Grid, Column, Tile, Tag, Select, SelectItem, Modal } from '@carbon/react';
import { Trophy, Locked } from '@carbon/icons-react';
import { useGamification } from '../../contexts/GamificationContext';
import type { Badge } from '../../types/gamification';

export function BadgeCollection() {
  const { state } = useGamification();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredBadges = state.badges.filter(badge => 
    selectedCategory === 'all' || badge.category === selectedCategory
  );

  const unlockedBadges = state.userProgress.badges;
  
  const categories = [
    { value: 'all', text: 'Tous les badges' },
    { value: 'module', text: 'Modules' },
    { value: 'quiz', text: 'Quiz' },
    { value: 'simulator', text: 'Simulateurs' },
    { value: 'streak', text: 'Régularité' },
    { value: 'achievement', text: 'Accomplissements' }
  ];

  const rarityColors = {
    common: '#95a5a6',
    rare: '#3498db', 
    epic: '#9b59b6',
    legendary: '#f1c40f'
  };

  const rarityLabels = {
    common: 'Commun',
    rare: 'Rare',
    epic: 'Épique', 
    legendary: 'Légendaire'
  };

  const openBadgeModal = (badge: Badge) => {
    setSelectedBadge(badge);
    setModalOpen(true);
  };

  const getProgressText = (badge: Badge) => {
    const isUnlocked = unlockedBadges.includes(badge.id);
    if (isUnlocked) return '✅ Débloqué';

    // Calculer le progrès selon le type de condition
    switch (badge.condition.type) {
      case 'total_points':
        const progress = Math.min(state.userProgress.totalPoints, badge.condition.value);
        return `${progress.toLocaleString()} / ${badge.condition.value.toLocaleString()} points`;
      
      case 'streak_days':
        const streakProgress = Math.min(state.userProgress.streakDays, badge.condition.value);
        return `${streakProgress} / ${badge.condition.value} jours`;
      
      case 'quiz_score':
        const perfectQuizzes = Object.values(state.userProgress.moduleProgress)
          .flatMap(m => m.quizScores)
          .filter(q => q.percentage === 100).length;
        const quizProgress = Math.min(perfectQuizzes, badge.condition.value);
        return `${quizProgress} / ${badge.condition.value} quiz parfaits`;
      
      case 'simulator_use':
        const uniqueSimulators = new Set(
          Object.values(state.userProgress.moduleProgress)
            .flatMap(m => m.simulatorsUsed)
        ).size;
        const simProgress = Math.min(uniqueSimulators, badge.condition.value);
        return `${simProgress} / ${badge.condition.value} simulateurs`;
      
      case 'module_complete':
        const moduleProgress = state.userProgress.moduleProgress[badge.condition.target || ''];
        const completion = moduleProgress?.completionPercentage || 0;
        return `${completion}% / 100% du module`;
      
      default:
        return 'En cours...';
    }
  };

  const getProgressPercentage = (badge: Badge) => {
    const isUnlocked = unlockedBadges.includes(badge.id);
    if (isUnlocked) return 100;

    switch (badge.condition.type) {
      case 'total_points':
        return Math.min((state.userProgress.totalPoints / badge.condition.value) * 100, 100);
      
      case 'streak_days':
        return Math.min((state.userProgress.streakDays / badge.condition.value) * 100, 100);
      
      case 'quiz_score':
        const perfectQuizzes = Object.values(state.userProgress.moduleProgress)
          .flatMap(m => m.quizScores)
          .filter(q => q.percentage === 100).length;
        return Math.min((perfectQuizzes / badge.condition.value) * 100, 100);
      
      case 'simulator_use':
        const uniqueSimulators = new Set(
          Object.values(state.userProgress.moduleProgress)
            .flatMap(m => m.simulatorsUsed)
        ).size;
        return Math.min((uniqueSimulators / badge.condition.value) * 100, 100);
      
      case 'module_complete':
        const moduleProgress = state.userProgress.moduleProgress[badge.condition.target || ''];
        return moduleProgress?.completionPercentage || 0;
      
      default:
        return 0;
    }
  };

  return (
    <div className="badge-collection">
      <style jsx>{`
        .badge-collection {
          padding: 1rem;
        }
        
        .collection-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        
        .collection-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.5rem;
          font-weight: bold;
        }
        
        .collection-stats {
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        
        .stat-badge {
          background: var(--cds-layer-accent);
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.875rem;
          font-weight: bold;
        }
        
        .badges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .badge-card {
          background: var(--cds-layer-01);
          border: 1px solid var(--cds-border-subtle);
          border-radius: 8px;
          padding: 1.5rem;
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        
        .badge-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border-color: var(--cds-border-interactive);
        }
        
        .badge-card.locked {
          opacity: 0.6;
          background: var(--cds-layer-02);
        }
        
        .badge-card.unlocked {
          border-color: #2ecc71;
          background: linear-gradient(135deg, var(--cds-layer-01) 0%, rgba(46, 204, 113, 0.05) 100%);
        }
        
        .badge-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        
        .badge-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        
        .badge-name {
          font-size: 1.1rem;
          font-weight: bold;
          color: var(--cds-text-primary);
          margin-bottom: 0.25rem;
        }
        
        .badge-description {
          font-size: 0.875rem;
          color: var(--cds-text-secondary);
          line-height: 1.4;
          margin-bottom: 1rem;
        }
        
        .badge-progress {
          margin-top: 1rem;
        }
        
        .progress-bar {
          background: var(--cds-layer-02);
          height: 4px;
          border-radius: 2px;
          overflow: hidden;
          margin: 0.5rem 0;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #3498db, #2ecc71);
          border-radius: 2px;
          transition: width 0.3s ease;
        }
        
        .progress-text {
          font-size: 0.75rem;
          color: var(--cds-text-secondary);
          text-align: center;
        }
        
        .badge-points {
          background: var(--cds-layer-accent);
          color: var(--cds-text-primary);
          padding: 0.25rem 0.5rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: bold;
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }
        
        .lock-overlay {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 0.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .modal-content {
          text-align: center;
        }
        
        .modal-badge-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }
        
        .modal-badge-name {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
        }
        
        .modal-badge-description {
          color: var(--cds-text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        
        .modal-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 1rem;
          margin: 1.5rem 0;
        }
        
        .modal-stat {
          text-align: center;
          padding: 1rem;
          background: var(--cds-layer-01);
          border-radius: 8px;
        }
        
        .modal-stat-value {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--cds-text-primary);
        }
        
        .modal-stat-label {
          font-size: 0.875rem;
          color: var(--cds-text-secondary);
          margin-top: 0.25rem;
        }
      `}</style>
      
      <div className="collection-header">
        <h2 className="collection-title">
          <Trophy size={24} />
          Collection de Badges
        </h2>
        
        <div className="collection-stats">
          <div className="stat-badge">
            {unlockedBadges.length} / {state.badges.length} débloqués
          </div>
          <div className="stat-badge">
            {Math.round((unlockedBadges.length / state.badges.length) * 100)}% complété
          </div>
        </div>
      </div>
      
      <Select
        id="badge-category-select"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        labelText="Filtrer par catégorie"
        style={{ maxWidth: '300px', marginBottom: '1rem' }}
      >
        {categories.map(category => (
          <SelectItem key={category.value} value={category.value} text={category.text} />
        ))}
      </Select>
      
      <div className="badges-grid">
        {filteredBadges.map((badge) => {
          const isUnlocked = unlockedBadges.includes(badge.id);
          const progress = getProgressPercentage(badge);
          
          return (
            <div
              key={badge.id}
              className={`badge-card ${isUnlocked ? 'unlocked' : 'locked'}`}
              onClick={() => openBadgeModal(badge)}
            >
              {!isUnlocked && (
                <div className="lock-overlay">
                  <Locked size={16} />
                </div>
              )}
              
              <div className="badge-header">
                <div>
                  <div className="badge-icon">{badge.icon}</div>
                  <div className="badge-name">{badge.name}</div>
                </div>
                <Tag
                  type={badge.rarity === 'legendary' ? 'purple' : 
                       badge.rarity === 'epic' ? 'red' :
                       badge.rarity === 'rare' ? 'blue' : 'gray'}
                  size="sm"
                >
                  {rarityLabels[badge.rarity]}
                </Tag>
              </div>
              
              <div className="badge-description">{badge.description}</div>
              
              <div className="badge-points">
                ⭐ {badge.points} points
              </div>
              
              {!isUnlocked && (
                <div className="badge-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="progress-text">
                    {getProgressText(badge)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Modal détails du badge */}
      <Modal
        open={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        modalHeading="Détails du Badge"
        primaryButtonText="Fermer"
        onRequestSubmit={() => setModalOpen(false)}
        passiveModal
      >
        {selectedBadge && (
          <div className="modal-content">
            <div className="modal-badge-icon">{selectedBadge.icon}</div>
            <div className="modal-badge-name">{selectedBadge.name}</div>
            <div className="modal-badge-description">{selectedBadge.description}</div>
            
            <div className="modal-stats">
              <div className="modal-stat">
                <div className="modal-stat-value">{selectedBadge.points}</div>
                <div className="modal-stat-label">Points</div>
              </div>
              <div className="modal-stat">
                <div className="modal-stat-value">{rarityLabels[selectedBadge.rarity]}</div>
                <div className="modal-stat-label">Rareté</div>
              </div>
              <div className="modal-stat">
                <div className="modal-stat-value">
                  {unlockedBadges.includes(selectedBadge.id) ? '✅' : '🔒'}
                </div>
                <div className="modal-stat-label">Statut</div>
              </div>
            </div>
            
            {!unlockedBadges.includes(selectedBadge.id) && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--cds-layer-accent)', borderRadius: '8px' }}>
                <strong>Progression actuelle:</strong><br />
                {getProgressText(selectedBadge)}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}