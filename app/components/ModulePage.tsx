import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Grid,
  Column,
  Heading,
  Button,
  Tag,
  ProgressIndicator,
  ProgressStep,
  Breadcrumb,
  BreadcrumbItem,
  Modal,
  RadioButton,
  RadioButtonGroup
} from '@carbon/react';
import { ArrowLeft, ArrowRight, Time, CheckmarkFilled, WarningFilled, Play, Launch } from '@carbon/icons-react';
import type { Module, Section, Quiz } from '../types/snt';
import { PythonPlayground } from './PythonPlayground';
import { NetworkSimulator } from './NetworkSimulator';
import { AlgorithmVisualization } from './AlgorithmVisualization';
import { DataVisualization } from './DataVisualization';
import { DatabaseSimulator } from './DatabaseSimulator';
import { HTMLCSSSimulator } from './HTMLCSSSimulator';
import { EmbeddedSystemsLab } from './EmbeddedSystemsLab';
import { PDFExport } from './PDFExport';
import { useGamification } from '../contexts/GamificationContext';
import { DiagramRenderer } from './DiagramRenderer';

// Utilitaire pour extraire l'ID YouTube d'une URL
function getYouTubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

// Composant lecteur YouTube embarqué
function YouTubeEmbed({ videoUrl, title }: { videoUrl: string; title: string }) {
  const videoId = getYouTubeId(videoUrl);
  
  if (!videoId) {
    return null;
  }
  
  return (
    <div 
      style={{
        position: 'relative',
        paddingBottom: '56.25%', // 16:9 aspect ratio
        height: 0,
        overflow: 'hidden',
        borderRadius: 'var(--snt-radius-lg)',
        boxShadow: 'var(--snt-shadow-lg)',
        background: 'var(--snt-bg-card)'
      }}
    >
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&color=white&showinfo=0`}
        title={title}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          border: 'none',
          borderRadius: 'var(--snt-radius-lg)'
        }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

interface ModulePageProps {
  module: Module;
}

export function ModulePage({ module }: ModulePageProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [completedSections, setCompletedSections] = useState<Set<number>>(new Set());
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [videoEmbedded, setVideoEmbedded] = useState<{ [key: number]: boolean }>({});
  
  const { completeSection, completeQuiz, useSimulator, addPoints } = useGamification();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const currentSection = module.sections[currentSectionIndex];

  // Effet pour détecter l'utilisation des simulateurs
  useEffect(() => {
    if (currentSection?.simulator) {
      // Timer pour détecter l'engagement (après 10 secondes de visualisation)
      const timer = setTimeout(() => {
        useSimulator(module.id, currentSection.simulator!.type);
      }, 10000);
      
      return () => clearTimeout(timer);
    }
  }, [currentSectionIndex, currentSection?.simulator, module.id, useSimulator]);
  const totalSections = module.sections.length;
  const progress = ((completedSections.size + currentSectionIndex) / totalSections) * 100;

  const handleNextSection = () => {
    if (currentSectionIndex < totalSections - 1) {
      setCompletedSections(prev => new Set(prev).add(currentSectionIndex));
      // Gamification: Compléter une section
      completeSection(module.id, currentSection.id);
      setCurrentSectionIndex(currentSectionIndex + 1);
    } else {
      setCompletedSections(prev => new Set(prev).add(currentSectionIndex));
      // Gamification: Compléter la dernière section
      completeSection(module.id, currentSection.id);
      if (module.quiz && module.quiz.length > 0) {
        setShowQuiz(true);
      }
    }
  };

  const handlePreviousSection = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  };

  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const handleQuizSubmit = () => {
    if (!module.quiz) return;
    
    // Calculer le score
    let correct = 0;
    module.quiz.forEach((question, index) => {
      if (quizAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    
    // Gamification: Compléter le quiz
    completeQuiz(module.id, 'module_quiz', correct, module.quiz.length);
    
    setShowQuizResults(true);
  };

  const getQuizScore = () => {
    if (!module.quiz) return 0;
    let correct = 0;
    module.quiz.forEach((question, index) => {
      if (quizAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / module.quiz.length) * 100);
  };

  const renderSection = (section: Section) => {
    return (
      <div className="snt-section">
        <Heading className="cds--type-heading-04" style={{ marginBottom: '1.5rem' }}>
          {section.title}
        </Heading>
        
        {section.image && (
          <div style={{ marginBottom: '2rem' }}>
            <img 
              src={section.image} 
              alt={section.title}
              style={{ 
                width: '100%', 
                maxHeight: '400px', 
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
            {section.imageSource && (
              <p className="cds--type-caption-01" style={{ 
                marginTop: '0.5rem', 
                fontStyle: 'italic',
                color: 'var(--snt-text-secondary)'
              }}>
                {section.imageSource}
              </p>
            )}
          </div>
        )}

        {section.video && (
          <div 
            style={{ 
              marginBottom: '2rem',
              background: 'linear-gradient(135deg, var(--snt-primary-10) 0%, var(--snt-accent-10) 100%)',
              border: '2px solid var(--snt-primary-20)',
              borderRadius: 'var(--snt-radius-xl)',
              padding: 'var(--snt-space-xl)',
              boxShadow: 'var(--snt-shadow-lg)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--snt-space-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div 
                  style={{
                    fontSize: '1.5rem',
                    marginRight: 'var(--snt-space-md)'
                  }}
                >
                  📺
                </div>
                <Heading className="cds--type-heading-03" style={{ color: 'var(--snt-text-primary)', margin: 0 }}>
                  Vidéo recommandée
                </Heading>
              </div>
              
              {/* Single toggle button */}
              <Button
                kind="secondary"
                size="sm"
                onClick={() => setVideoEmbedded(prev => ({ ...prev, [currentSectionIndex]: !prev[currentSectionIndex] }))}
                renderIcon={videoEmbedded[currentSectionIndex] ? Launch : Play}
              >
                {videoEmbedded[currentSectionIndex] ? 'Voir infos' : 'Voir vidéo'}
              </Button>
            </div>
            
            <div 
              style={{
                background: 'var(--snt-bg-card)',
                borderRadius: 'var(--snt-radius-lg)',
                padding: 'var(--snt-space-lg)',
                border: '1px solid var(--snt-border-subtle)'
              }}
            >
              {videoEmbedded[currentSectionIndex] ? (
                <div>
                  <YouTubeEmbed videoUrl={section.video.url} title={section.video.title} />
                  <div style={{ 
                    marginTop: 'var(--snt-space-md)',
                    padding: 'var(--snt-space-md)',
                    background: 'var(--snt-bg-subtle)',
                    borderRadius: 'var(--snt-radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--snt-space-md)'
                  }}>
                    <div>
                      <h5 style={{ 
                        color: 'var(--snt-text-primary)',
                        margin: '0 0 var(--snt-space-xs) 0',
                        fontSize: '0.875rem',
                        fontWeight: '600'
                      }}>
                        {section.video.title}
                      </h5>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--snt-space-sm)' }}>
                        <span 
                          style={{
                            background: 'var(--snt-primary-10)',
                            color: 'var(--snt-primary-70)',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            fontWeight: '500'
                          }}
                        >
                          📺 {section.video.channel}
                        </span>
                        <span 
                          style={{
                            background: 'var(--snt-accent-10)',
                            color: 'var(--snt-accent-70)',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            fontWeight: '500'
                          }}
                        >
                          ⏱️ {section.video.duration}
                        </span>
                      </div>
                    </div>
                    <a
                      href={section.video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        background: 'var(--snt-primary-60)',
                        color: 'var(--snt-white)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '0.375rem',
                        textDecoration: 'none',
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        transition: 'all 0.2s ease',
                        whiteSpace: 'nowrap'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--snt-primary-70)';
                        e.currentTarget.style.transform = 'translateY(-1px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'var(--snt-primary-60)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <Launch size={14} />
                      YouTube
                    </a>
                  </div>
                </div>
              ) : (
                <div>
                  <h4 
                    style={{ 
                      color: 'var(--snt-text-primary)',
                      marginBottom: 'var(--snt-space-sm)',
                      fontSize: '1.125rem',
                      fontWeight: '600'
                    }}
                  >
                    {section.video.title}
                  </h4>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--snt-space-md)', marginBottom: 'var(--snt-space-md)' }}>
                    <span 
                      style={{
                        background: 'var(--snt-primary-10)',
                        color: 'var(--snt-primary-70)',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.875rem',
                        fontWeight: '500'
                      }}
                    >
                      📺 {section.video.channel}
                    </span>
                    <span 
                      style={{
                        background: 'var(--snt-accent-10)',
                        color: 'var(--snt-accent-70)',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.875rem',
                        fontWeight: '500'
                      }}
                    >
                      ⏱️ {section.video.duration}
                    </span>
                  </div>
                  
                  <p 
                    style={{ 
                      color: 'var(--snt-text-secondary)',
                      fontSize: '1rem',
                      lineHeight: '1.5',
                      marginBottom: 'var(--snt-space-lg)'
                    }}
                  >
                    {section.video.description}
                  </p>
                  
                  <a
                    href={section.video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: 'linear-gradient(135deg, var(--snt-primary) 0%, var(--snt-accent) 100%)',
                      color: 'var(--snt-white)',
                      padding: '0.75rem 1.25rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
                    }}
                  >
                    <Launch size={16} />
                    Ouvrir sur YouTube
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {section.playground && (
          <div style={{ marginBottom: '2rem' }}>
            <PythonPlayground
              initialCode={section.playground.code}
              title={section.playground.title}
              description={section.playground.description}
              height={section.playground.height}
            />
          </div>
        )}

        {section.simulator && (
          <div style={{ marginBottom: '2rem' }}>
            {section.simulator.type === 'network' && (
              <NetworkSimulator
                title={section.simulator.title}
                description={section.simulator.description}
                initialTopology={(section.simulator.initialConfig?.topology as 'simple' | 'home' | 'enterprise') || 'home'}
              />
            )}
            {section.simulator.type === 'algorithm' && (
              <AlgorithmVisualization
                title={section.simulator.title}
                description={section.simulator.description}
                algorithm={(section.simulator.initialConfig?.algorithm as 'bubble-sort' | 'binary-search' | 'pathfinding' | 'neural-network') || 'bubble-sort'}
                initialData={section.simulator.initialConfig?.data as number[] | undefined}
              />
            )}
            {section.simulator.type === 'data-visualization' && (
              <DataVisualization
                title={section.simulator.title}
                description={section.simulator.description}
                type={(section.simulator.initialConfig?.type as 'network' | 'tree' | 'graph' | 'hierarchy' | 'timeline') || 'tree'}
                data={(section.simulator.initialConfig?.data as Parameters<typeof DataVisualization>[0]['data']) || []}
                interactive={section.simulator.initialConfig?.interactive !== false}
              />
            )}
            {section.simulator.type === 'database' && (
              <DatabaseSimulator
                title={section.simulator.title}
                description={section.simulator.description}
                initialTables={section.simulator.initialConfig?.tables as Parameters<typeof DatabaseSimulator>[0]['initialTables']}
              />
            )}
            {section.simulator.type === 'html-css' && (
              <HTMLCSSSimulator
                title={section.simulator.title}
                description={section.simulator.description}
              />
            )}
            {section.simulator.type === 'embedded' && (
              <EmbeddedSystemsLab
                title={section.simulator.title}
                description={section.simulator.description}
                initialProject={(section.simulator.initialConfig?.project as 'basic' | 'weather-station' | 'security-system' | 'smart-home') || 'basic'}
              />
            )}
          </div>
        )}
        
        <div className="markdown-content" style={{ lineHeight: '1.6' }}>
          {/* Check if content contains diagrams */}
          {currentSection.content.includes('{{DIAGRAM:') ? (
            <DiagramRenderer content={currentSection.content} />
          ) : (
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({node, ...props}) => <Heading className="cds--type-heading-05" {...props} />,
                h2: ({node, ...props}) => <Heading className="cds--type-heading-04" {...props} />,
                h3: ({node, ...props}) => <Heading className="cds--type-heading-03" {...props} />,
                h4: ({node, ...props}) => <Heading className="cds--type-heading-02" {...props} />,
                h5: ({node, ...props}) => <Heading className="cds--type-heading-01" {...props} />,
              h6: ({node, ...props}) => <Heading className="cds--type-heading-01" {...props} />,
              p: ({node, ...props}) => <p className="cds--type-body-long-02" {...props} />,
              ul: ({node, ...props}) => <ul className="cds--type-body-long-01" {...props} />,
              ol: ({node, ...props}) => <ol className="cds--type-body-long-01" {...props} />,
              li: ({node, ...props}) => <li style={{ marginBottom: '0.5rem' }} {...props} />,
              code: ({node, ...props}) =>
                node?.tagName === 'code' && node?.position?.start.line === node?.position?.end.line
                  ? <code style={{ backgroundColor: '#f4f4f4', padding: '0.125rem 0.25rem', borderRadius: '3px', fontSize: '0.875rem' }} {...props} />
                  : <pre style={{ backgroundColor: '#f4f4f4', padding: '1rem', borderRadius: '8px', overflow: 'auto', fontSize: '0.875rem' }}><code {...props} /></pre>,
              table: ({node, ...props}) => <table style={{ width: '100%', borderCollapse: 'collapse', margin: '1rem 0' }} {...props} />,
              th: ({node, ...props}) => <th style={{ border: '1px solid #e0e0e0', padding: '0.75rem', backgroundColor: '#f4f4f4', textAlign: 'left' }} {...props} />,
              td: ({node, ...props}) => <td style={{ border: '1px solid #e0e0e0', padding: '0.75rem' }} {...props} />,
              strong: ({node, ...props}) => <strong style={{ fontWeight: '600' }} {...props} />,
              em: ({node, ...props}) => <em style={{ fontStyle: 'italic' }} {...props} />,
              blockquote: ({node, ...props}) => <blockquote style={{ borderLeft: '4px solid #0f62fe', paddingLeft: '1rem', margin: '1rem 0', fontStyle: 'italic', color: '#6f6f6f' }} {...props} />
            }}
          >
            {currentSection.content}
          </ReactMarkdown>
          )}
        </div>
      </div>
    );
  };

  const renderQuiz = () => {
    if (!module.quiz) return null;

    const currentQuestion = module.quiz[currentQuizIndex];
    
    return (
      <Modal
        open={showQuiz}
        onRequestClose={() => setShowQuiz(false)}
        modalHeading=""
        primaryButtonText={currentQuizIndex < module.quiz.length - 1 ? "Question suivante" : "Terminer le quiz"}
        onRequestSubmit={() => {
          if (currentQuizIndex < module.quiz!.length - 1) {
            setCurrentQuizIndex(currentQuizIndex + 1);
          } else {
            handleQuizSubmit();
          }
        }}
        secondaryButtonText="Fermer"
        size="lg"
        className="snt-quiz-modal"
      >
        <div 
          style={{
            background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
            borderRadius: 'var(--snt-radius-xl)',
            padding: 'var(--snt-space-2xl)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Decorative background */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 20% 80%, var(--snt-primary-10) 0%, transparent 50%), radial-gradient(circle at 80% 20%, var(--snt-accent-10) 0%, transparent 50%)',
              opacity: 0.3
            }}
          />
          
          {/* Quiz Header */}
          <div 
            style={{
              position: 'relative',
              zIndex: 2,
              textAlign: 'center',
              marginBottom: 'var(--snt-space-2xl)'
            }}
          >
            <div 
              style={{
                fontSize: '2.5rem',
                marginBottom: 'var(--snt-space-md)',
                filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
              }}
            >
              📝
            </div>
            <Heading 
              className="cds--type-heading-04" 
              style={{ 
                color: 'var(--snt-text-primary)',
                marginBottom: 'var(--snt-space-sm)'
              }}
            >
              Quiz : {module.title}
            </Heading>
          </div>

          {!showQuizResults ? (
            <div style={{ position: 'relative', zIndex: 2 }}>
              {/* Progress indicator */}
              <div 
                style={{ 
                  display: 'flex',
                  justifyContent: 'center',
                  marginBottom: 'var(--snt-space-xl)'
                }}
              >
                <div
                  style={{
                    background: 'linear-gradient(135deg, var(--snt-primary-10) 0%, var(--snt-accent-10) 100%)',
                    border: '2px solid var(--snt-primary-30)',
                    borderRadius: 'var(--snt-radius-xl)',
                    padding: 'var(--snt-space-md) var(--snt-space-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--snt-space-md)',
                    boxShadow: 'var(--snt-shadow-md)'
                  }}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      background: 'linear-gradient(135deg, var(--snt-primary) 0%, var(--snt-accent) 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--snt-white)',
                      fontWeight: 'bold',
                      fontSize: 'var(--snt-font-size-sm)'
                    }}
                  >
                    {currentQuizIndex + 1}
                  </div>
                  <span 
                    style={{ 
                      color: 'var(--snt-text-primary)',
                      fontWeight: 'var(--snt-font-weight-medium)'
                    }}
                  >
                    Question {currentQuizIndex + 1} sur {module.quiz.length}
                  </span>
                </div>
              </div>
              
              {/* Question */}
              <div
                style={{
                  background: 'var(--snt-bg-card)',
                  border: '2px solid var(--snt-border-subtle)',
                  borderRadius: 'var(--snt-radius-xl)',
                  padding: 'var(--snt-space-2xl)',
                  marginBottom: 'var(--snt-space-xl)',
                  boxShadow: 'var(--snt-shadow-lg)'
                }}
              >
                <Heading 
                  className="cds--type-heading-03" 
                  style={{ 
                    marginBottom: 'var(--snt-space-xl)',
                    color: 'var(--snt-text-primary)',
                    textAlign: 'center',
                    lineHeight: '1.4'
                  }}
                >
                  {currentQuestion.question}
                </Heading>
                
                {/* Options */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--snt-space-md)' }}>
                  {currentQuestion.options.map((option, index) => (
                    <label
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: 'var(--snt-space-lg)',
                        background: quizAnswers[currentQuizIndex] === index 
                          ? 'linear-gradient(135deg, var(--snt-primary-10) 0%, var(--snt-accent-10) 100%)'
                          : 'var(--snt-bg-subtle)',
                        border: quizAnswers[currentQuizIndex] === index 
                          ? '2px solid var(--snt-primary-40)'
                          : '2px solid var(--snt-border-subtle)',
                        borderRadius: 'var(--snt-radius-lg)',
                        cursor: 'pointer',
                        transition: 'all var(--snt-transition-normal)',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      onMouseEnter={(e) => {
                        if (quizAnswers[currentQuizIndex] !== index) {
                          e.currentTarget.style.background = 'var(--snt-bg-surface)';
                          e.currentTarget.style.borderColor = 'var(--snt-primary-20)';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = 'var(--snt-shadow-md)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (quizAnswers[currentQuizIndex] !== index) {
                          e.currentTarget.style.background = 'var(--snt-bg-subtle)';
                          e.currentTarget.style.borderColor = 'var(--snt-border-subtle)';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }
                      }}
                      onClick={() => handleQuizAnswer(currentQuizIndex, index)}
                    >
                      {/* Selection indicator */}
                      <div
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          border: '2px solid var(--snt-primary)',
                          marginRight: 'var(--snt-space-md)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: quizAnswers[currentQuizIndex] === index 
                            ? 'var(--snt-primary)' 
                            : 'transparent',
                          transition: 'all var(--snt-transition-normal)'
                        }}
                      >
                        {quizAnswers[currentQuizIndex] === index && (
                          <div
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: 'var(--snt-white)'
                            }}
                          />
                        )}
                      </div>
                      
                      {/* Option letter */}
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--snt-radius-md)',
                          background: quizAnswers[currentQuizIndex] === index 
                            ? 'linear-gradient(135deg, var(--snt-primary) 0%, var(--snt-accent) 100%)'
                            : 'var(--snt-bg-tertiary)',
                          color: quizAnswers[currentQuizIndex] === index 
                            ? 'var(--snt-white)'
                            : 'var(--snt-text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold',
                          marginRight: 'var(--snt-space-md)',
                          transition: 'all var(--snt-transition-normal)'
                        }}
                      >
                        {String.fromCharCode(65 + index)}
                      </div>
                      
                      {/* Option text */}
                      <span
                        style={{
                          color: 'var(--snt-text-primary)',
                          fontSize: 'var(--snt-font-size-base)',
                          lineHeight: '1.4',
                          flex: 1
                        }}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ position: 'relative', zIndex: 2 }}>
              {/* Results Header */}
              <div 
                style={{ 
                  textAlign: 'center', 
                  marginBottom: 'var(--snt-space-2xl)',
                  padding: 'var(--snt-space-2xl)',
                  background: getQuizScore() >= 70 
                    ? 'linear-gradient(135deg, var(--snt-success-10) 0%, var(--snt-success-20) 100%)'
                    : 'linear-gradient(135deg, var(--snt-warning-10) 0%, var(--snt-error-10) 100%)',
                  borderRadius: 'var(--snt-radius-xl)',
                  border: `2px solid ${getQuizScore() >= 70 ? 'var(--snt-success-30)' : 'var(--snt-warning-30)'}`,
                  boxShadow: 'var(--snt-shadow-lg)'
                }}
              >
                <div style={{ fontSize: '4rem', marginBottom: 'var(--snt-space-lg)' }}>
                  {getQuizScore() >= 70 ? '🎉' : '📚'}
                </div>
                
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--snt-space-md)',
                    background: getQuizScore() >= 70 
                      ? 'linear-gradient(135deg, var(--snt-success) 0%, var(--snt-success-dark) 100%)'
                      : 'linear-gradient(135deg, var(--snt-warning) 0%, var(--snt-error) 100%)',
                    color: 'var(--snt-white)',
                    padding: 'var(--snt-space-md) var(--snt-space-xl)',
                    borderRadius: 'var(--snt-radius-lg)',
                    marginBottom: 'var(--snt-space-lg)',
                    boxShadow: 'var(--snt-shadow-md)',
                    fontWeight: 'bold',
                    fontSize: 'var(--snt-font-size-xl)'
                  }}
                >
                  {getQuizScore() >= 70 ? (
                    <CheckmarkFilled size={24} />
                  ) : (
                    <WarningFilled size={24} />
                  )}
                  Score : {getQuizScore()}%
                </div>
                
                <p 
                  style={{
                    color: 'var(--snt-text-primary)',
                    fontSize: 'var(--snt-font-size-lg)',
                    fontWeight: 'var(--snt-font-weight-medium)',
                    margin: 0
                  }}
                >
                  {getQuizScore() >= 70 
                    ? "Félicitations ! Vous avez réussi le quiz." 
                    : "Vous pouvez revoir le cours et refaire le quiz."}
                </p>
              </div>
              
              {/* Detailed corrections */}
              <div>
                <Heading 
                  className="cds--type-heading-04" 
                  style={{ 
                    marginBottom: 'var(--snt-space-xl)',
                    color: 'var(--snt-text-primary)',
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'var(--snt-space-sm)'
                  }}
                >
                  <span>📖</span> Correction détaillée
                </Heading>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--snt-space-lg)' }}>
                  {module.quiz?.map((question, index) => {
                    const isCorrect = quizAnswers[index] === question.correctAnswer;
                    
                    return (
                      <div 
                        key={index} 
                        style={{ 
                          background: 'var(--snt-bg-card)',
                          border: `2px solid ${isCorrect ? 'var(--snt-success-30)' : 'var(--snt-error-30)'}`,
                          borderRadius: 'var(--snt-radius-xl)',
                          padding: 'var(--snt-space-xl)',
                          boxShadow: 'var(--snt-shadow-md)',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                      >
                        {/* Success/Error indicator */}
                        <div
                          style={{
                            position: 'absolute',
                            top: 'var(--snt-space-md)',
                            right: 'var(--snt-space-md)',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: isCorrect 
                              ? 'linear-gradient(135deg, var(--snt-success) 0%, var(--snt-success-dark) 100%)'
                              : 'linear-gradient(135deg, var(--snt-error) 0%, var(--snt-error-dark) 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--snt-white)',
                            fontSize: '1.2rem'
                          }}
                        >
                          {isCorrect ? '✓' : '✗'}
                        </div>
                        
                        {/* Question number and text */}
                        <div style={{ marginBottom: 'var(--snt-space-lg)', paddingRight: 'var(--snt-space-3xl)' }}>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              background: 'var(--snt-primary-10)',
                              color: 'var(--snt-primary-70)',
                              padding: 'var(--snt-space-sm) var(--snt-space-md)',
                              borderRadius: 'var(--snt-radius-md)',
                              marginBottom: 'var(--snt-space-md)',
                              fontWeight: 'bold',
                              fontSize: 'var(--snt-font-size-sm)'
                            }}
                          >
                            Question {index + 1}
                          </div>
                          <p 
                            style={{ 
                              color: 'var(--snt-text-primary)',
                              fontSize: 'var(--snt-font-size-lg)',
                              fontWeight: 'var(--snt-font-weight-medium)',
                              margin: 0,
                              lineHeight: '1.4'
                            }}
                          >
                            {question.question}
                          </p>
                        </div>
                        
                        {/* User answer */}
                        <div 
                          style={{ 
                            marginBottom: 'var(--snt-space-md)',
                            padding: 'var(--snt-space-md)',
                            background: isCorrect 
                              ? 'var(--snt-success-10)'
                              : 'var(--snt-error-10)',
                            borderRadius: 'var(--snt-radius-md)',
                            borderLeft: `4px solid ${isCorrect ? 'var(--snt-success)' : 'var(--snt-error)'}`
                          }}
                        >
                          <strong style={{ color: 'var(--snt-text-primary)' }}>Votre réponse : </strong>
                          <span style={{ 
                            color: isCorrect ? 'var(--snt-success-70)' : 'var(--snt-error-70)',
                            fontWeight: 'var(--snt-font-weight-medium)'
                          }}>
                            {question.options[quizAnswers[index]] || "Non répondu"}
                          </span>
                        </div>
                        
                        {/* Correct answer */}
                        <div 
                          style={{ 
                            marginBottom: 'var(--snt-space-lg)',
                            padding: 'var(--snt-space-md)',
                            background: 'var(--snt-success-10)',
                            borderRadius: 'var(--snt-radius-md)',
                            borderLeft: '4px solid var(--snt-success)'
                          }}
                        >
                          <strong style={{ color: 'var(--snt-text-primary)' }}>Bonne réponse : </strong>
                          <span style={{ 
                            color: 'var(--snt-success-70)',
                            fontWeight: 'var(--snt-font-weight-medium)'
                          }}>
                            {question.options[question.correctAnswer]}
                          </span>
                        </div>
                        
                        {/* Explanation */}
                        <div
                          style={{
                            background: 'var(--snt-bg-subtle)',
                            padding: 'var(--snt-space-lg)',
                            borderRadius: 'var(--snt-radius-md)',
                            border: '1px solid var(--snt-border-subtle)'
                          }}
                        >
                          <p 
                            style={{
                              color: 'var(--snt-text-primary)',
                              fontSize: 'var(--snt-font-size-base)',
                              lineHeight: '1.5',
                              margin: 0
                            }}
                          >
                            {question.explanation}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    );
  };

  return (
    <>
      <div className="snt-container snt-animate-fade-in">
        <Grid>
          <Column lg={12} md={8} sm={4}>
            <Breadcrumb style={{ marginBottom: 'var(--snt-space-2xl)' }}>
              <BreadcrumbItem href="/">Accueil</BreadcrumbItem>
              <BreadcrumbItem href="/" isCurrentPage>
                {module.title}
              </BreadcrumbItem>
            </Breadcrumb>
          </Column>
        </Grid>

        <Grid>
          <Column lg={4} md={3} sm={4}>
            <div className="snt-section-sm snt-animate-slide-up">
              <h1 className="snt-heading-1">{module.title}</h1>
              <p className="snt-body-lg" style={{ marginBottom: 'var(--snt-space-xl)' }}>
                {module.description}
              </p>
              
              <div style={{ 
                display: 'flex', 
                gap: 'var(--snt-space-sm)', 
                flexWrap: 'wrap',
                marginBottom: 'var(--snt-space-xl)' 
              }}>
                <span className="snt-badge-primary">
                  <Time style={{ marginRight: 'var(--snt-space-xs)' }} />
                  {totalSections} sections
                </span>
                <span className="snt-badge-success">
                  Progression : {Math.round(progress)}%
                </span>
              </div>
              
              <div style={{ marginBottom: 'var(--snt-space-lg)' }}>
                <PDFExport module={module} moduleId={module.id} />
              </div>
            </div>
          </Column>
        
          <Column lg={8} md={5} sm={4}>
            <div className="snt-objectives-card snt-animate-scale-in" style={{ 
              position: isClient && window.innerWidth > 1056 ? 'sticky' : 'static',
              top: 'var(--snt-space-2xl)',
              background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
              border: '2px solid transparent',
              borderRadius: 'var(--snt-radius-2xl)',
              padding: 'var(--snt-space-2xl)',
              boxShadow: 'var(--snt-shadow-xl)',
              overflow: 'hidden',
              transition: 'all var(--snt-transition-normal)'
            }}>
              {/* Background decorative element */}
              <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, var(--snt-primary), var(--snt-accent))',
                borderRadius: '50%',
                opacity: '0.1',
                zIndex: '0'
              }} />
              
              {/* Header with icon */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: 'var(--snt-space-xl)',
                position: 'relative',
                zIndex: '1'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, var(--snt-primary), var(--snt-accent))',
                  borderRadius: 'var(--snt-radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 'var(--snt-space-md)',
                  boxShadow: 'var(--snt-shadow-md)'
                }}>
                  <span style={{
                    color: 'var(--snt-white)',
                    fontSize: 'var(--snt-font-size-xl)',
                    fontWeight: 'var(--snt-font-weight-bold)'
                  }}>🎯</span>
                </div>
                <h3 className="snt-heading-3" style={{ 
                  margin: 0,
                  background: 'linear-gradient(135deg, var(--snt-primary), var(--snt-accent))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Objectifs
                </h3>
              </div>
              
              {/* Objectives list - Horizontal layout */}
              <div style={{ 
                position: 'relative', 
                zIndex: '1',
                display: 'grid',
                gridTemplateColumns: module.objectives.length <= 3 ? `repeat(${module.objectives.length}, 1fr)` : 'repeat(3, 1fr)',
                gap: 'var(--snt-space-md)',
                gridAutoRows: 'minmax(100px, auto)'
              }}>
                {module.objectives.map((objective, index) => (
                  <div key={index} style={{ 
                    padding: 'var(--snt-space-lg)',
                    borderRadius: 'var(--snt-radius-lg)',
                    background: 'rgba(var(--snt-primary-rgb), 0.03)',
                    border: '1px solid rgba(var(--snt-primary-rgb), 0.1)',
                    position: 'relative',
                    transition: 'all var(--snt-transition-normal)',
                    cursor: 'default',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minHeight: '100px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(var(--snt-primary-rgb), 0.08)';
                    e.currentTarget.style.borderColor = 'var(--snt-primary)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(var(--snt-primary-rgb), 0.03)';
                    e.currentTarget.style.borderColor = 'rgba(var(--snt-primary-rgb), 0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    {/* Number indicator */}
                    <div style={{
                      position: 'absolute',
                      top: 'var(--snt-space-sm)',
                      left: 'var(--snt-space-sm)',
                      width: '32px',
                      height: '32px',
                      background: 'linear-gradient(135deg, var(--snt-secondary), var(--snt-secondary-light))',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 'var(--snt-font-size-base)',
                      fontWeight: 'var(--snt-font-weight-bold)',
                      color: 'var(--snt-white)',
                      boxShadow: 'var(--snt-shadow-md)'
                    }}>
                      {index + 1}
                    </div>
                    
                    {/* Objective text */}
                    <div style={{
                      paddingTop: 'var(--snt-space-xl)',
                      paddingLeft: 'var(--snt-space-sm)',
                      paddingRight: 'var(--snt-space-sm)',
                      fontSize: 'var(--snt-font-size-base)',
                      lineHeight: 'var(--snt-line-height-normal)',
                      color: 'var(--snt-text-primary)',
                      fontWeight: 'var(--snt-font-weight-medium)',
                      textAlign: 'center',
                      flex: '1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {objective}
                    </div>
                    
                    {/* Progress indicator */}
                    <div style={{
                      position: 'absolute',
                      bottom: '4px',
                      left: 'var(--snt-space-sm)',
                      right: 'var(--snt-space-sm)',
                      height: '3px',
                      background: 'rgba(var(--snt-secondary-rgb), 0.2)',
                      borderRadius: 'var(--snt-radius-sm)'
                    }}>
                      <div style={{
                        height: '100%',
                        width: '0%',
                        background: 'linear-gradient(90deg, var(--snt-secondary), var(--snt-secondary-light))',
                        borderRadius: 'var(--snt-radius-sm)',
                        transition: 'width 0.5s ease-out'
                      }} />
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Bottom decorative border */}
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '4px',
                background: 'linear-gradient(90deg, var(--snt-primary), var(--snt-secondary), var(--snt-accent))',
                borderRadius: '0 0 var(--snt-radius-2xl) var(--snt-radius-2xl)'
              }} />
            </div>
          </Column>
      </Grid>

        <Grid>
          <Column lg={12} md={8} sm={4}>
            <div className="snt-section-sm">
              <ProgressIndicator 
                currentIndex={currentSectionIndex} 
                style={{ 
                  marginBottom: 'var(--snt-space-2xl)',
                  background: 'var(--snt-bg-surface)',
                  padding: 'var(--snt-space-lg)',
                  borderRadius: 'var(--snt-radius-xl)',
                  border: '1px solid var(--snt-border-primary)'
                }}
              >
                {module.sections.map((section, index) => (
                  <ProgressStep
                    key={section.id}
                    label={section.title}
                    complete={completedSections.has(index)}
                    current={index === currentSectionIndex}
                  />
                ))}
              </ProgressIndicator>
            </div>
          </Column>
        </Grid>

        <Grid>
          <Column lg={12} md={8} sm={4}>
            <div className="snt-card snt-animate-slide-up" style={{ 
              marginBottom: 'var(--snt-space-2xl)',
              maxWidth: '1400px',
              margin: '0 auto var(--snt-space-2xl) auto'
            }}>
              {renderSection(currentSection)}
            </div>
            
            <div className="snt-module-navigation" style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              borderTop: '2px solid var(--snt-border-primary)',
              gap: 'var(--snt-space-md)',
              maxWidth: '1400px',
              margin: 'var(--snt-space-3xl) auto 0 auto',
              paddingTop: 'var(--snt-space-2xl)'
            }}>
            <button
              className="snt-btn-secondary snt-focus-ring"
              onClick={handlePreviousSection}
              disabled={currentSectionIndex === 0}
              style={{ opacity: currentSectionIndex === 0 ? 0.5 : 1 }}
            >
              <ArrowLeft style={{ marginRight: 'var(--snt-space-xs)' }} />
              <span>Section précédente</span>
              <span className="mobile-text" style={{ display: 'none' }}>Précédent</span>
            </button>
            
            <span className="snt-badge" style={{ 
              background: 'var(--snt-bg-tertiary)',
              color: 'var(--snt-text-primary)',
              padding: 'var(--snt-space-sm) var(--snt-space-md)'
            }}>
              {currentSectionIndex + 1} sur {totalSections}
            </span>
            
            <button className="snt-btn-primary snt-focus-ring" onClick={handleNextSection}>
              <span>{currentSectionIndex === totalSections - 1 ? 'Terminer le module' : 'Section suivante'}</span>
              <span className="mobile-text" style={{ display: 'none' }}>
                {currentSectionIndex === totalSections - 1 ? 'Terminer' : 'Suivant'}
              </span>
              <ArrowRight style={{ marginLeft: 'var(--snt-space-xs)' }} />
            </button>
          </div>
        </Column>
      </Grid>

        <Grid>
          <Column lg={12} md={8} sm={4}>
            <div className="snt-card snt-animate-fade-in" style={{ 
              marginTop: 'var(--snt-space-3xl)',
              background: 'var(--snt-bg-surface)',
              maxWidth: '1400px',
              margin: 'var(--snt-space-3xl) auto 0 auto'
            }}>
              <h3 className="snt-heading-3" style={{ 
                marginBottom: 'var(--snt-space-lg)',
                color: 'var(--snt-text-primary)'
              }}>
                Sources et références
              </h3>
              <ul className="snt-body" style={{ 
                listStyle: 'none', 
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--snt-space-sm)'
              }}>
                {module.sources.map((source, index) => (
                  <li key={index} style={{ 
                    padding: 'var(--snt-space-sm)',
                    background: 'var(--snt-bg-card)',
                    borderRadius: 'var(--snt-radius-md)',
                    border: '1px solid var(--snt-border-primary)',
                    fontSize: 'var(--snt-font-size-sm)'
                  }}>
                    <span style={{ 
                      color: 'var(--snt-primary)',
                      fontWeight: 'var(--snt-font-weight-medium)',
                      marginRight: 'var(--snt-space-sm)'
                    }}>
                      [{index + 1}]
                    </span>
                    {source}
                  </li>
                ))}
              </ul>
            </div>
          </Column>
        </Grid>

        {renderQuiz()}
      </div>
    </>
  );
}