import React, { useState } from 'react';
import { Grid, Column, Tile, Button, Select, SelectItem, Tag, ProgressBar } from '@carbon/react';
import { Book, Time, Trophy, Growth } from '@carbon/icons-react';
import { useFlashcards } from '../../contexts/FlashcardContext';
import { FlashcardSession } from './FlashcardSession';
import type { ReviewMode } from '../../types/flashcard';

export function FlashcardDashboard() {
  const { state, startSession, getCardsDueForReview, getCardsByTheme, getCardsByDifficulty } = useFlashcards();
  const [selectedTheme, setSelectedTheme] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [reviewMode, setReviewMode] = useState<ReviewMode>('mixte');
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionCards, setSessionCards] = useState<typeof flashcards>([]);

  const { flashcards, stats } = state;
  const cardsDue = getCardsDueForReview();

  // Statistiques
  const themes = [...new Set(flashcards.map(card => card.theme))];
  const themeStats = themes.map(theme => {
    const themeCards = getCardsByTheme(theme);
    const reviewed = themeCards.filter(card => card.reviewCount > 0).length;
    const mastered = themeCards.filter(card => card.successRate >= 0.8).length;
    return {
      theme,
      total: themeCards.length,
      reviewed,
      mastered,
      progress: Math.round((reviewed / themeCards.length) * 100)
    };
  });

  const handleStartSession = () => {
    let cards = flashcards;

    // Filtrer par mode de révision
    switch (reviewMode) {
      case 'nouveau':
        cards = cards.filter(card => card.reviewCount === 0);
        break;
      case 'revision':
        cards = cardsDue;
        break;
      case 'difficile':
        cards = cards.filter(card => card.successRate < 0.6);
        break;
      case 'mixte':
        // Mélange de nouvelles cartes et révisions
        const newCards = cards.filter(card => card.reviewCount === 0).slice(0, 5);
        const reviewCards = cardsDue.slice(0, 10);
        cards = [...newCards, ...reviewCards];
        break;
    }

    // Filtrer par thème
    if (selectedTheme !== 'all') {
      cards = cards.filter(card => card.theme === selectedTheme);
    }

    // Filtrer par difficulté
    if (selectedDifficulty !== 'all') {
      cards = cards.filter(card => card.difficulty === selectedDifficulty);
    }

    // Mélanger les cartes (Fisher-Yates — distribution uniforme)
    cards = [...cards];
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    // Limiter à 20 cartes maximum
    cards = cards.slice(0, 20);

    if (cards.length === 0) {
      alert('Aucune carte disponible avec ces critères.');
      return;
    }

    setSessionCards(cards);
    setIsSessionActive(true);
    startSession(selectedTheme !== 'all' ? selectedTheme : undefined, selectedDifficulty !== 'all' ? selectedDifficulty : undefined, cards.map(c => c.id));
  };

  const handleSessionComplete = () => {
    setIsSessionActive(false);
    setSessionCards([]);
  };

  if (isSessionActive) {
    return (
      <FlashcardSession
        cards={sessionCards}
        onComplete={handleSessionComplete}
        theme={selectedTheme !== 'all' ? selectedTheme : undefined}
      />
    );
  }

  return (
    <div className="flashcard-dashboard">
      <style jsx>{`
        .flashcard-dashboard {
          padding: 2rem 0;
        }
        
        .stats-card {
          text-align: center;
          padding: 1.5rem;
        }
        
        .stat-number {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
        }
        
        .stat-label {
          font-size: 0.875rem;
          color: #6f6f6f;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .theme-progress {
          margin-bottom: 1rem;
          padding: 1rem;
          background: #f4f4f4;
          border-radius: 8px;
        }
        
        .theme-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        
        .theme-name {
          font-weight: bold;
          text-transform: capitalize;
        }
        
        .theme-stats {
          font-size: 0.875rem;
          color: #6f6f6f;
        }
        
        .session-config {
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 1.5rem;
          margin-bottom: 2rem;
        }
        
        .quick-actions {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }
        
        .quick-action {
          padding: 1rem;
          text-align: center;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          background: white;
        }
        
        .quick-action:hover {
          border-color: #0f62fe;
          transform: translateY(-2px);
        }
        
        .quick-action-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        
        .quick-action-title {
          font-weight: bold;
          margin-bottom: 0.25rem;
        }
        
        .quick-action-desc {
          font-size: 0.875rem;
          color: #6f6f6f;
        }
      `}</style>

      <Grid>
        <Column span={16}>
          <h1 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Book size={32} />
            Mode Révision - Flashcards
          </h1>
        </Column>

        {/* Statistiques globales */}
        <Column span={3}>
          <Tile className="stats-card">
            <div className="stat-number" style={{ color: '#0f62fe' }}>
              {stats.totalCards}
            </div>
            <div className="stat-label">Total Cartes</div>
          </Tile>
        </Column>
        
        <Column span={3}>
          <Tile className="stats-card">
            <div className="stat-number" style={{ color: '#198038' }}>
              {stats.masteredCards}
            </div>
            <div className="stat-label">Maîtrisées</div>
          </Tile>
        </Column>
        
        <Column span={3}>
          <Tile className="stats-card">
            <div className="stat-number" style={{ color: '#f1c21b' }}>
              {cardsDue.length}
            </div>
            <div className="stat-label">À réviser</div>
          </Tile>
        </Column>
        
        <Column span={3}>
          <Tile className="stats-card">
            <div className="stat-number" style={{ color: '#da1e28' }}>
              {stats.newCards}
            </div>
            <div className="stat-label">Nouvelles</div>
          </Tile>
        </Column>
        
        <Column span={4}>
          <Tile className="stats-card">
            <div className="stat-number" style={{ color: '#8a3ffc' }}>
              {Math.round(stats.averageSuccessRate * 100)}%
            </div>
            <div className="stat-label">Taux de réussite</div>
          </Tile>
        </Column>

        {/* Configuration de session */}
        <Column span={16}>
          <div className="session-config">
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Growth size={24} />
              Nouvelle session de révision
            </h3>
            
            <Grid narrow>
              <Column span={4}>
                <Select
                  id="theme-select"
                  labelText="Thème"
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value)}
                >
                  <SelectItem value="all" text="Tous les thèmes" />
                  <SelectItem value="internet" text="Internet" />
                  <SelectItem value="web" text="Web" />
                  <SelectItem value="donnees-structurees" text="Données structurées" />
                  <SelectItem value="intelligence-artificielle" text="Intelligence artificielle" />
                  <SelectItem value="informatique-embarquee" text="Informatique embarquée" />
                  <SelectItem value="reseaux-sociaux" text="Réseaux sociaux" />
                  <SelectItem value="localisation" text="Localisation" />
                  <SelectItem value="photographie-numerique" text="Photographie numérique" />
                </Select>
              </Column>
              
              <Column span={4}>
                <Select
                  id="difficulty-select"
                  labelText="Difficulté"
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                >
                  <SelectItem value="all" text="Toutes les difficultés" />
                  <SelectItem value="facile" text="Facile" />
                  <SelectItem value="moyen" text="Moyen" />
                  <SelectItem value="difficile" text="Difficile" />
                </Select>
              </Column>
              
              <Column span={4}>
                <Select
                  id="mode-select"
                  labelText="Mode de révision"
                  value={reviewMode}
                  onChange={(e) => setReviewMode(e.target.value as ReviewMode)}
                >
                  <SelectItem value="mixte" text="Mixte (recommandé)" />
                  <SelectItem value="nouveau" text="Nouvelles cartes" />
                  <SelectItem value="revision" text="Révisions programmées" />
                  <SelectItem value="difficile" text="Cartes difficiles" />
                </Select>
              </Column>
              
              <Column span={4}>
                <div style={{ height: '1rem' }}></div> {/* Spacer */}
                <Button
                  kind="primary"
                  size="lg"
                  onClick={handleStartSession}
                  style={{ width: '100%', marginTop: '1rem' }}
                >
                  Commencer la session
                </Button>
              </Column>
            </Grid>
          </div>
        </Column>

        {/* Actions rapides */}
        <Column span={16}>
          <h3 style={{ marginBottom: '1rem' }}>Actions rapides</h3>
          <div className="quick-actions">
            <div className="quick-action" onClick={() => { setReviewMode('revision'); handleStartSession(); }}>
              <div className="quick-action-icon">⏰</div>
              <div className="quick-action-title">Révisions du jour</div>
              <div className="quick-action-desc">{cardsDue.length} cartes à réviser</div>
            </div>
            
            <div className="quick-action" onClick={() => { setReviewMode('nouveau'); handleStartSession(); }}>
              <div className="quick-action-icon">✨</div>
              <div className="quick-action-title">Nouvelles cartes</div>
              <div className="quick-action-desc">Découvrir de nouveaux concepts</div>
            </div>
            
            <div className="quick-action" onClick={() => { setReviewMode('difficile'); handleStartSession(); }}>
              <div className="quick-action-icon">💪</div>
              <div className="quick-action-title">Renforcement</div>
              <div className="quick-action-desc">Travailler les difficultés</div>
            </div>
            
            <div className="quick-action" onClick={() => { setSelectedTheme('intelligence-artificielle'); handleStartSession(); }}>
              <div className="quick-action-icon">🤖</div>
              <div className="quick-action-title">IA Focus</div>
              <div className="quick-action-desc">Spécialisation IA</div>
            </div>
          </div>
        </Column>

        {/* Progrès par thème */}
        <Column span={16}>
          <h3 style={{ marginBottom: '1.5rem', marginTop: '2rem' }}>Progrès par thème</h3>
          {themeStats.map(stat => (
            <div key={stat.theme} className="theme-progress">
              <div className="theme-header">
                <div className="theme-name">{stat.theme.replace('-', ' ')}</div>
                <div className="theme-stats">{stat.reviewed}/{stat.total} cartes révisées</div>
              </div>
              <ProgressBar label={`Progression ${stat.theme}`} value={stat.progress} max={100} />
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <Tag size="sm" type="green">{stat.mastered} maîtrisées</Tag>
                <Tag size="sm" type="blue">{stat.reviewed} révisées</Tag>
                <Tag size="sm" type="outline">{stat.total - stat.reviewed} nouvelles</Tag>
              </div>
            </div>
          ))}
        </Column>
      </Grid>
    </div>
  );
}