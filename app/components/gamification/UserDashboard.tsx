import React from 'react';
import { Tile, ProgressBar, Tag } from '@carbon/react';
import { Trophy, Star, Time, ChartLine } from '@carbon/icons-react';
import { useGamification } from '../../contexts/GamificationContext';

export function UserDashboard() {
  const { state, getBadgeById, getLevelConfig } = useGamification();
  const { userProgress } = state;
  
  const currentLevel = getLevelConfig(userProgress.level);
  const nextLevel = getLevelConfig(userProgress.level + 1);
  
  const progressPercentage = nextLevel 
    ? Math.round(((userProgress.xp - (currentLevel?.minXP || 0)) / (nextLevel.minXP - (currentLevel?.minXP || 0))) * 100)
    : 100;

  const recentBadges = userProgress.badges.slice(-3).map(badgeId => getBadgeById(badgeId)).filter(Boolean);
  
  const moduleStats = Object.values(userProgress.moduleProgress);
  const completedModules = moduleStats.filter(m => m.completionPercentage === 100).length;
  const totalQuizzes = moduleStats.reduce((sum, m) => sum + m.quizScores.length, 0);
  const averageScore = totalQuizzes > 0 
    ? Math.round(moduleStats.reduce((sum, m) => 
        sum + m.quizScores.reduce((qSum, q) => qSum + q.percentage, 0), 0) / totalQuizzes)
    : 0;

  return (
    <div className="user-dashboard">
      <style jsx>{`
        .user-dashboard {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
          margin: 1rem 0;
        }
        
        .dashboard-tile {
          padding: 1.5rem;
          background: var(--cds-layer-01);
          border-radius: 8px;
          border: 1px solid var(--cds-border-subtle);
        }
        
        .level-section {
          text-align: center;
        }
        
        .level-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: ${currentLevel?.color || '#000'};
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        
        .level-number {
          background: ${currentLevel?.color || '#000'};
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }
        
        .xp-info {
          margin: 1rem 0;
          color: var(--cds-text-secondary);
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          text-align: center;
        }
        
        .stat-item {
          padding: 1rem;
          background: var(--cds-layer-02);
          border-radius: 8px;
        }
        
        .stat-value {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--cds-text-primary);
          margin-bottom: 0.25rem;
        }
        
        .stat-label {
          font-size: 0.875rem;
          color: var(--cds-text-secondary);
        }
        
        .badges-section {
          margin-top: 1rem;
        }
        
        .badges-grid {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .badge-item {
          background: var(--cds-layer-accent);
          padding: 0.5rem;
          border-radius: 8px;
          text-align: center;
          min-width: 80px;
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }
        
        .badge-item:hover {
          transform: translateY(-2px);
          border-color: var(--cds-border-interactive);
        }
        
        .badge-icon {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        }
        
        .badge-name {
          font-size: 0.75rem;
          font-weight: bold;
          color: var(--cds-text-primary);
        }
        
        .progress-section h4 {
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .perks-list {
          margin-top: 1rem;
          padding-left: 1rem;
        }
        
        .perk-item {
          margin-bottom: 0.5rem;
          color: var(--cds-text-secondary);
          font-size: 0.875rem;
        }
        
        .time-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background: var(--cds-layer-accent);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.875rem;
          color: var(--cds-text-secondary);
        }
      `}</style>
      
      {/* Niveau et Progression */}
      <Tile className="dashboard-tile">
        <div className="level-section">
          <div className="level-title">
            <div className="level-number">{userProgress.level}</div>
            <div>
              <div>{currentLevel?.title || 'Débutant'}</div>
              <div className="xp-info">
                {userProgress.xp} XP
                {nextLevel && ` / ${nextLevel.minXP} XP`}
              </div>
            </div>
          </div>
          
          {nextLevel && (
            <div style={{ margin: '1rem 0' }}>
              <ProgressBar 
                value={progressPercentage}
                label={`Progression vers niveau ${userProgress.level + 1}`}
                helperText={`${userProgress.xpToNextLevel} XP restants`}
              />
            </div>
          )}
          
          <div className="perks-list">
            <strong>Avantages débloqués :</strong>
            {currentLevel?.perks.map((perk, index) => (
              <div key={index} className="perk-item">• {perk}</div>
            ))}
          </div>
        </div>
      </Tile>
      
      {/* Statistiques */}
      <Tile className="dashboard-tile">
        <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ChartLine size={20} />
          Statistiques
        </h4>
        
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-value">{userProgress.totalPoints.toLocaleString()}</div>
            <div className="stat-label">Points Total</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{userProgress.badges.length}</div>
            <div className="stat-label">Badges</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{completedModules}</div>
            <div className="stat-label">Modules Terminés</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{averageScore}%</div>
            <div className="stat-label">Score Moyen</div>
          </div>
        </div>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <div className="time-badge">
            <Time size={16} />
            {Math.round(userProgress.totalTimeSpent / 60)}h d'apprentissage
          </div>
          
          {userProgress.streakDays > 0 && (
            <div className="time-badge" style={{ marginLeft: '0.5rem' }}>
              🔥 {userProgress.streakDays} jours de suite
            </div>
          )}
        </div>
      </Tile>
      
      {/* Badges Récents */}
      <Tile className="dashboard-tile">
        <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Trophy size={20} />
          Derniers Badges
        </h4>
        
        {recentBadges.length > 0 ? (
          <div className="badges-grid">
            {recentBadges.map((badge) => (
              <div key={badge!.id} className="badge-item" title={badge!.description}>
                <div className="badge-icon">{badge!.icon}</div>
                <div className="badge-name">{badge!.name}</div>
                <Tag 
                  type={badge!.rarity === 'legendary' ? 'purple' : 
                       badge!.rarity === 'epic' ? 'red' :
                       badge!.rarity === 'rare' ? 'blue' : 'gray'}
                  size="sm"
                >
                  {badge!.rarity}
                </Tag>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', color: 'var(--cds-text-secondary)', padding: '2rem' }}>
            <Star size={32} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
            <div>Aucun badge débloqué pour le moment</div>
            <div style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
              Complétez des sections et quiz pour débloquer vos premiers badges !
            </div>
          </div>
        )}
        
        {userProgress.badges.length > 3 && (
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <Tag type="outline">
              +{userProgress.badges.length - 3} autres badges
            </Tag>
          </div>
        )}
      </Tile>
    </div>
  );
}