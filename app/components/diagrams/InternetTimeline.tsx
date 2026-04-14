import React, { useState } from 'react';

interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  category: 'infrastructure' | 'protocol' | 'application' | 'social';
  icon: string;
  impact: 'low' | 'medium' | 'high' | 'revolutionary';
}

const timelineEvents: TimelineEvent[] = [
  {
    year: 1962,
    title: 'Concept ARPANET',
    description: 'J.C.R. Licklider propose le concept de "Réseau Galactique" au DARPA',
    category: 'infrastructure',
    icon: '🚀',
    impact: 'revolutionary'
  },
  {
    year: 1969,
    title: 'Premier message ARPANET',
    description: 'Première connexion entre UCLA et Stanford. Le message "LO" (LOGIN incomplet)',
    category: 'infrastructure',
    icon: '📡',
    impact: 'revolutionary'
  },
  {
    year: 1971,
    title: 'Invention de l\'email',
    description: 'Ray Tomlinson envoie le premier email avec le symbole @',
    category: 'application',
    icon: '📧',
    impact: 'high'
  },
  {
    year: 1973,
    title: 'Première connexion internationale',
    description: 'ARPANET se connecte à Londres et la Norvège via satellite',
    category: 'infrastructure',
    icon: '🛰️',
    impact: 'high'
  },
  {
    year: 1974,
    title: 'Terme "Internet" créé',
    description: 'Vint Cerf et Bob Kahn inventent le terme "Internet" et TCP',
    category: 'protocol',
    icon: '🌐',
    impact: 'revolutionary'
  },
  {
    year: 1983,
    title: 'Adoption TCP/IP',
    description: 'Le protocole TCP/IP devient le standard d\'ARPANET (Flag Day)',
    category: 'protocol',
    icon: '🔄',
    impact: 'revolutionary'
  },
  {
    year: 1989,
    title: 'Invention du Web',
    description: 'Tim Berners-Lee crée le World Wide Web au CERN',
    category: 'application',
    icon: '🕸️',
    impact: 'revolutionary'
  },
  {
    year: 1991,
    title: 'Première page web',
    description: 'Mise en ligne de la première page web publique info.cern.ch',
    category: 'application',
    icon: '📄',
    impact: 'high'
  },
  {
    year: 1993,
    title: 'Navigateur Mosaic',
    description: 'Premier navigateur graphique grand public avec support des images',
    category: 'application',
    icon: '🖼️',
    impact: 'high'
  },
  {
    year: 1995,
    title: 'Commercialisation d\'Internet',
    description: 'Levée des restrictions commerciales par la NSF',
    category: 'social',
    icon: '💼',
    impact: 'revolutionary'
  },
  {
    year: 1998,
    title: 'Création de Google',
    description: 'Larry Page et Sergey Brin lancent le moteur de recherche Google',
    category: 'application',
    icon: '🔍',
    impact: 'revolutionary'
  },
  {
    year: 2004,
    title: 'Lancement de Facebook',
    description: 'Mark Zuckerberg crée Facebook à Harvard',
    category: 'social',
    icon: '👥',
    impact: 'high'
  },
  {
    year: 2005,
    title: 'YouTube lancé',
    description: 'Première plateforme de partage vidéo grand public',
    category: 'application',
    icon: '📹',
    impact: 'high'
  },
  {
    year: 2007,
    title: 'iPhone et Internet mobile',
    description: 'Apple révolutionne l\'accès mobile à Internet',
    category: 'infrastructure',
    icon: '📱',
    impact: 'revolutionary'
  },
  {
    year: 2016,
    title: 'Transition gouvernance ICANN',
    description: 'Fin du contrôle américain sur la gouvernance d\'Internet',
    category: 'infrastructure',
    icon: '🏛️',
    impact: 'high'
  },
  {
    year: 2020,
    title: 'COVID-19 et télétravail',
    description: 'Explosion du trafic Internet avec la généralisation du télétravail',
    category: 'social',
    icon: '🏠',
    impact: 'high'
  },
  {
    year: 2023,
    title: 'IA générative mainstream',
    description: 'ChatGPT démocratise l\'intelligence artificielle sur Internet',
    category: 'application',
    icon: '🤖',
    impact: 'revolutionary'
  }
];

export function InternetTimeline() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  const filteredEvents = selectedCategory === 'all' 
    ? timelineEvents 
    : timelineEvents.filter(event => event.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'infrastructure': return '#1976d2';
      case 'protocol': return '#388e3c';
      case 'application': return '#f57c00';
      case 'social': return '#7b1fa2';
      default: return '#666';
    }
  };

  const getImpactSize = (impact: string) => {
    switch (impact) {
      case 'revolutionary': return '20px';
      case 'high': return '16px';
      case 'medium': return '14px';
      case 'low': return '12px';
      default: return '14px';
    }
  };

  return (
    <div className="internet-timeline">
      <div className="timeline-header">
        <h3>🕒 Chronologie d'Internet (1962-2023)</h3>
        <div className="timeline-filters">
          <button 
            className={selectedCategory === 'all' ? 'active' : ''}
            onClick={() => setSelectedCategory('all')}
          >
            Tout
          </button>
          <button 
            className={selectedCategory === 'infrastructure' ? 'active' : ''}
            onClick={() => setSelectedCategory('infrastructure')}
            style={{ borderColor: getCategoryColor('infrastructure') }}
          >
            🏗️ Infrastructure
          </button>
          <button 
            className={selectedCategory === 'protocol' ? 'active' : ''}
            onClick={() => setSelectedCategory('protocol')}
            style={{ borderColor: getCategoryColor('protocol') }}
          >
            🔧 Protocoles
          </button>
          <button 
            className={selectedCategory === 'application' ? 'active' : ''}
            onClick={() => setSelectedCategory('application')}
            style={{ borderColor: getCategoryColor('application') }}
          >
            💻 Applications
          </button>
          <button 
            className={selectedCategory === 'social' ? 'active' : ''}
            onClick={() => setSelectedCategory('social')}
            style={{ borderColor: getCategoryColor('social') }}
          >
            👥 Social
          </button>
        </div>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>
        
        {filteredEvents.map((event, index) => (
          <div 
            key={event.year}
            className={`timeline-event ${event.impact}`}
            style={{ 
              '--category-color': getCategoryColor(event.category),
              '--icon-size': getImpactSize(event.impact)
            } as React.CSSProperties}
            onClick={() => setSelectedEvent(event)}
          >
            <div className="event-marker">
              <div className="event-icon">{event.icon}</div>
              <div className="event-year">{event.year}</div>
            </div>
            
            <div className="event-content">
              <div className="event-title">{event.title}</div>
              <div className="event-description">{event.description}</div>
              <div className="event-category">{event.category}</div>
            </div>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <div className="event-modal" onClick={() => setSelectedEvent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon">{selectedEvent.icon}</div>
              <div className="modal-year">{selectedEvent.year}</div>
              <button className="close-button" onClick={() => setSelectedEvent(null)}>×</button>
            </div>
            <h4>{selectedEvent.title}</h4>
            <p>{selectedEvent.description}</p>
            <div className="modal-meta">
              <span className="modal-category" style={{ backgroundColor: getCategoryColor(selectedEvent.category) }}>
                {selectedEvent.category}
              </span>
              <span className="modal-impact">Impact: {selectedEvent.impact}</span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .internet-timeline {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 2rem;
          margin: 2rem 0;
          border: 1px solid #e0e0e0;
        }

        .timeline-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .timeline-header h3 {
          margin-bottom: 1rem;
          color: #333;
          font-size: 1.5rem;
        }

        .timeline-filters {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .timeline-filters button {
          background: white;
          border: 2px solid #e0e0e0;
          border-radius: 20px;
          padding: 0.5rem 1rem;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.875rem;
        }

        .timeline-filters button:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .timeline-filters button.active {
          background: #0f62fe;
          color: white;
          border-color: #0f62fe;
        }

        .timeline-container {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
        }

        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, #0f62fe, #7b1fa2, #f57c00, #388e3c);
          transform: translateX(-50%);
        }

        .timeline-event {
          display: flex;
          align-items: center;
          margin-bottom: 3rem;
          cursor: pointer;
          transition: transform 0.2s ease;
          position: relative;
        }

        .timeline-event:hover {
          transform: scale(1.02);
        }

        .timeline-event:nth-child(odd) {
          flex-direction: row;
        }

        .timeline-event:nth-child(even) {
          flex-direction: row-reverse;
        }

        .event-marker {
          position: relative;
          z-index: 2;
          background: white;
          border: 3px solid var(--category-color);
          border-radius: 50%;
          width: 80px;
          height: 80px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin: 0 2rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .event-icon {
          font-size: var(--icon-size);
          margin-bottom: 0.25rem;
        }

        .event-year {
          font-size: 0.75rem;
          font-weight: bold;
          color: var(--category-color);
        }

        .event-content {
          background: white;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          max-width: 300px;
          border-left: 4px solid var(--category-color);
        }

        .timeline-event:nth-child(even) .event-content {
          border-left: none;
          border-right: 4px solid var(--category-color);
        }

        .event-title {
          font-weight: bold;
          color: #333;
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }

        .event-description {
          color: #666;
          font-size: 0.9rem;
          line-height: 1.4;
          margin-bottom: 0.75rem;
        }

        .event-category {
          display: inline-block;
          background: var(--category-color);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          text-transform: capitalize;
        }

        .revolutionary .event-marker {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
          50% { box-shadow: 0 8px 20px rgba(0,0,0,0.2); }
          100% { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        }

        .event-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          max-width: 500px;
          width: 90%;
          position: relative;
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        }

        .modal-header {
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
        }

        .modal-icon {
          font-size: 2rem;
          margin-right: 1rem;
        }

        .modal-year {
          font-size: 1.5rem;
          font-weight: bold;
          color: #0f62fe;
          flex: 1;
        }

        .close-button {
          background: none;
          border: none;
          font-size: 2rem;
          cursor: pointer;
          color: #666;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: background 0.2s ease;
        }

        .close-button:hover {
          background: #f0f0f0;
        }

        .modal-content h4 {
          margin-bottom: 1rem;
          color: #333;
          font-size: 1.25rem;
        }

        .modal-content p {
          color: #666;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .modal-meta {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .modal-category {
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 16px;
          font-size: 0.875rem;
          text-transform: capitalize;
        }

        .modal-impact {
          color: #666;
          font-size: 0.875rem;
          text-transform: capitalize;
        }

        @media (max-width: 768px) {
          .timeline-event {
            flex-direction: column !important;
            text-align: center;
          }

          .timeline-event:nth-child(even) .event-content {
            border-right: none;
            border-left: 4px solid var(--category-color);
          }

          .event-marker {
            margin: 1rem 0;
          }

          .timeline-line {
            display: none;
          }

          .modal-content {
            margin: 1rem;
            padding: 1.5rem;
          }

          .timeline-filters {
            flex-direction: column;
            align-items: center;
          }

          .timeline-filters button {
            width: 200px;
          }
        }
      `}</style>
    </div>
  );
}