import React, { useState, useEffect } from 'react';
import { Button, Modal, ProgressBar, Tag, Tile } from '@carbon/react';
import { CheckmarkFilled, CloseFilled, ThumbsUp, ThumbsDown, Reset } from '@carbon/icons-react';
import { useFlashcards } from '../../contexts/FlashcardContext';
import { useGamification } from '../../contexts/GamificationContext';
import type { Flashcard, ReviewGrade } from '../../types/flashcard';

interface FlashcardSessionProps {
  cards: Flashcard[];
  onComplete: () => void;
  theme?: string;
}

export function FlashcardSession({ cards, onComplete, theme }: FlashcardSessionProps) {
  const { reviewCard, endSession } = useFlashcards();
  const { addPoints } = useGamification();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionStartTime] = useState(Date.now());
  const [cardStartTime, setCardStartTime] = useState(Date.now());
  const [results, setResults] = useState<{ correct: boolean; timeSpent: number }[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentCard = cards[currentCardIndex];
  const progress = ((currentCardIndex + (showAnswer ? 0.5 : 0)) / cards.length) * 100;

  useEffect(() => {
    setCardStartTime(Date.now());
  }, [currentCardIndex]);

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleGradeCard = (grade: ReviewGrade) => {
    const timeSpent = Math.round((Date.now() - cardStartTime) / 1000);
    const correct = grade >= 3;
    
    // Enregistrer la révision
    reviewCard(currentCard.id, correct, timeSpent, grade);
    
    // Gamification: points pour révision
    const points = correct ? (grade === 5 ? 15 : grade === 4 ? 10 : 5) : 2;
    addPoints(points);
    
    // Enregistrer le résultat
    setResults(prev => [...prev, { correct, timeSpent }]);
    
    // Passer à la carte suivante ou terminer
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowAnswer(false);
    } else {
      // Session terminée
      setIsCompleted(true);
      endSession();
    }
  };

  const handleRestart = () => {
    setCurrentCardIndex(0);
    setShowAnswer(false);
    setResults([]);
    setIsCompleted(false);
  };

  const getGradeButton = (grade: ReviewGrade, label: string, color: string) => (
    <Button
      kind="secondary"
      size="sm"
      onClick={() => handleGradeCard(grade)}
      style={{ 
        backgroundColor: color, 
        color: 'white',
        border: `1px solid ${color}`,
        flex: 1
      }}
    >
      {label}
    </Button>
  );

  if (isCompleted) {
    const correctAnswers = results.filter(r => r.correct).length;
    const totalTime = Math.round((Date.now() - sessionStartTime) / 1000);
    const successRate = Math.round((correctAnswers / results.length) * 100);
    const averageTime = Math.round(results.reduce((sum, r) => sum + r.timeSpent, 0) / results.length);

    return (
      <Modal
        open={true}
        modalHeading="Session terminée !"
        primaryButtonText="Nouvelle session"
        secondaryButtonText="Fermer"
        onRequestSubmit={handleRestart}
        onRequestClose={onComplete}
        size="md"
      >
        <div style={{ padding: '1rem 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
              {successRate >= 80 ? '🎉' : successRate >= 60 ? '👍' : '💪'}
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>{successRate}% de réussite</h3>
            <p style={{ color: '#6f6f6f' }}>{correctAnswers}/{results.length} cartes maîtrisées</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <Tile>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f62fe' }}>
                  {Math.floor(totalTime / 60)}:{(totalTime % 60).toString().padStart(2, '0')}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#6f6f6f' }}>Temps total</div>
              </div>
            </Tile>
            <Tile>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#198038' }}>
                  {averageTime}s
                </div>
                <div style={{ fontSize: '0.875rem', color: '#6f6f6f' }}>Temps moyen</div>
              </div>
            </Tile>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <strong>Points gagnés :</strong>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              {results.map((result, index) => (
                <Tag key={index} type={result.correct ? 'green' : 'red'} size="sm">
                  {result.correct ? '+10' : '+2'}
                </Tag>
              ))}
            </div>
          </div>

          {theme && (
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f4f4f4', borderRadius: '8px' }}>
              <p style={{ fontSize: '0.875rem', color: '#6f6f6f', margin: 0 }}>
                Session thématique : <strong>{theme}</strong>
              </p>
            </div>
          )}
        </div>
      </Modal>
    );
  }

  if (!currentCard) return null;

  return (
    <div className="flashcard-session">
      <style jsx>{`
        .flashcard-session {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
        }
        
        .session-header {
          margin-bottom: 2rem;
        }
        
        .flashcard {
          min-height: 300px;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          margin-bottom: 2rem;
          background: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: center;
          position: relative;
          transition: transform 0.3s ease;
        }
        
        .flashcard:hover {
          transform: translateY(-2px);
        }
        
        .card-counter {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: #0f62fe;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: bold;
        }
        
        .question {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #161616;
          line-height: 1.4;
        }
        
        .answer {
          font-size: 1.25rem;
          color: #0f62fe;
          margin-bottom: 1rem;
          padding: 1rem;
          background: #f0f7ff;
          border-radius: 8px;
          border-left: 4px solid #0f62fe;
        }
        
        .explanation {
          font-size: 1rem;
          color: #6f6f6f;
          font-style: italic;
          padding: 0.75rem;
          background: #f4f4f4;
          border-radius: 6px;
        }
        
        .card-tags {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          margin-top: 1rem;
          flex-wrap: wrap;
        }
        
        .action-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
        }
        
        .grade-buttons {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.5rem;
          margin-top: 1rem;
        }
        
        .difficulty-indicator {
          position: absolute;
          top: 1rem;
          left: 1rem;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: bold;
          text-transform: uppercase;
        }
        
        .difficulty-facile {
          background: #defbe6;
          color: #198038;
        }
        
        .difficulty-moyen {
          background: #fff2e8;
          color: #f1c21b;
        }
        
        .difficulty-difficile {
          background: #ffd7d9;
          color: #da1e28;
        }
      `}</style>

      <div className="session-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>Session de révision</h2>
          <div style={{ fontSize: '0.875rem', color: '#6f6f6f' }}>
            {currentCardIndex + 1} / {cards.length}
          </div>
        </div>
        <ProgressBar label="Progression de la session" value={progress} max={100} />
        {theme && (
          <Tag type="blue" size="sm" style={{ marginTop: '0.5rem' }}>
            Thème: {theme}
          </Tag>
        )}
      </div>

      <div className="flashcard">
        <div className="card-counter">
          {currentCardIndex + 1}/{cards.length}
        </div>
        
        <div className={`difficulty-indicator difficulty-${currentCard.difficulty}`}>
          {currentCard.difficulty}
        </div>

        <div className="question">
          {currentCard.question}
        </div>

        {showAnswer && (
          <>
            <div className="answer">
              {currentCard.answer}
            </div>
            
            {currentCard.explanation && (
              <div className="explanation">
                💡 {currentCard.explanation}
              </div>
            )}
            
            <div className="card-tags">
              <Tag type="outline" size="sm">{currentCard.category}</Tag>
              {currentCard.tags.map(tag => (
                <Tag key={tag} type="outline" size="sm">{tag}</Tag>
              ))}
            </div>
          </>
        )}
      </div>

      {!showAnswer ? (
        <div className="action-buttons">
          <Button
            kind="primary"
            size="lg"
            onClick={handleShowAnswer}
            style={{ minWidth: '200px' }}
          >
            Révéler la réponse
          </Button>
        </div>
      ) : (
        <div>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Comment avez-vous trouvé cette carte ?</p>
            <p style={{ fontSize: '0.875rem', color: '#6f6f6f' }}>Évaluez votre maîtrise pour optimiser vos révisions futures</p>
          </div>
          
          <div className="grade-buttons">
            {getGradeButton(0, '😵 Oublié', '#da1e28')}
            {getGradeButton(1, '😐 Difficile', '#ff832b')}
            {getGradeButton(2, '🤔 Hésitant', '#f1c21b')}
            {getGradeButton(3, '😊 Correct', '#6fdc8c')}
            {getGradeButton(4, '😄 Facile', '#42be65')}
            {getGradeButton(5, '🎯 Parfait', '#198038')}
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <Button
              kind="secondary"
              size="md"
              onClick={() => setShowAnswer(false)}
              renderIcon={Reset}
            >
              Revoir la question
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}