import React, { useState, useEffect } from 'react';

interface SecurityThreat {
  name: string;
  frequency: number; // incidents per 1000 companies
  impact: number; // average cost in millions USD
  trend: 'increasing' | 'stable' | 'decreasing';
  category: 'malware' | 'phishing' | 'ddos' | 'breach' | 'ransomware';
  description: string;
}

const securityThreats: SecurityThreat[] = [
  {
    name: 'Ransomware',
    frequency: 236,
    impact: 4.54,
    trend: 'increasing',
    category: 'ransomware',
    description: 'Chiffrement des données avec demande de rançon. 236 incidents pour 1000 entreprises en 2023.'
  },
  {
    name: 'Phishing',
    frequency: 323,
    impact: 2.76,
    trend: 'increasing',
    category: 'phishing',
    description: 'Tentatives de vol d\'identifiants via emails frauduleux. En forte augmentation avec l\'IA.'
  },
  {
    name: 'Violation de données',
    frequency: 156,
    impact: 4.88,
    trend: 'stable',
    category: 'breach',
    description: 'Accès non autorisé aux données sensibles. Coût moyen le plus élevé.'
  },
  {
    name: 'Attaques DDoS',
    frequency: 89,
    impact: 1.32,
    trend: 'decreasing',
    category: 'ddos',
    description: 'Surcharge des serveurs pour rendre indisponible un service.'
  },
  {
    name: 'Malware avancés',
    frequency: 198,
    impact: 3.21,
    trend: 'stable',
    category: 'malware',
    description: 'Logiciels malveillants sophistiqués (APT, zero-day exploits).'
  }
];

interface ChartData {
  year: number;
  incidents: number;
  cost: number;
}

const historicalData: ChartData[] = [
  { year: 2019, incidents: 3800, cost: 3.92 },
  { year: 2020, incidents: 4200, cost: 3.86 },
  { year: 2021, incidents: 4800, cost: 4.24 },
  { year: 2022, incidents: 5400, cost: 4.35 },
  { year: 2023, incidents: 6200, cost: 4.45 },
  { year: 2024, incidents: 7100, cost: 4.88 }
];

export function CyberSecurityChart() {
  const [activeView, setActiveView] = useState<'threats' | 'trends'>('threats');
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationProgress(100);
    }, 500);
    return () => clearTimeout(timer);
  }, [activeView]);

  const maxFrequency = Math.max(...securityThreats.map(t => t.frequency));
  const maxImpact = Math.max(...securityThreats.map(t => t.impact));

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'ransomware': return '#d32f2f';
      case 'phishing': return '#f57c00';
      case 'breach': return '#7b1fa2';
      case 'ddos': return '#1976d2';
      case 'malware': return '#388e3c';
      default: return '#666';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return '📈';
      case 'decreasing': return '📉';
      case 'stable': return '➡️';
      default: return '❓';
    }
  };

  const renderThreatsView = () => (
    <div className="threats-view">
      <div className="chart-header">
        <h4>🛡️ Menaces Cybersécurité 2023</h4>
        <p>Fréquence vs Impact financier moyen</p>
      </div>

      <div className="bubble-chart">
        <div className="chart-axes">
          <div className="y-axis">
            <div className="axis-label">Impact (M$ USD)</div>
            <div className="axis-scale">
              {[0, 1, 2, 3, 4, 5].map(value => (
                <div key={value} className="axis-tick">
                  <span>{value}M$</span>
                </div>
              ))}
            </div>
          </div>

          <div className="chart-area">
            {securityThreats.map((threat, index) => {
              const x = (threat.frequency / maxFrequency) * 100;
              const y = 100 - (threat.impact / maxImpact) * 100;
              const size = Math.sqrt(threat.frequency / 10) + 20;

              return (
                <div
                  key={threat.name}
                  className="threat-bubble"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    backgroundColor: getCategoryColor(threat.category),
                    animationDelay: `${index * 0.2}s`,
                    transform: `scale(${animationProgress / 100})`
                  }}
                  title={threat.description}
                >
                  <div className="bubble-content">
                    <div className="bubble-name">{threat.name}</div>
                    <div className="bubble-trend">{getTrendIcon(threat.trend)}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="x-axis">
            <div className="axis-label">Fréquence (incidents/1000 entreprises)</div>
            <div className="axis-scale">
              {[0, 100, 200, 300, 400].map(value => (
                <div key={value} className="axis-tick">
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="threats-legend">
        <h5>Légende des menaces</h5>
        <div className="legend-items">
          {securityThreats.map(threat => (
            <div key={threat.name} className="legend-item">
              <div 
                className="legend-color"
                style={{ backgroundColor: getCategoryColor(threat.category) }}
              ></div>
              <div className="legend-info">
                <strong>{threat.name}</strong>
                <div className="legend-stats">
                  {threat.frequency} incidents • {threat.impact}M$ • {getTrendIcon(threat.trend)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTrendsView = () => (
    <div className="trends-view">
      <div className="chart-header">
        <h4>📊 Évolution des Cyberattaques (2019-2024)</h4>
        <p>Nombre d'incidents et coût moyen par violation</p>
      </div>

      <div className="line-chart">
        <div className="chart-container">
          <svg width="100%" height="300" viewBox="0 0 600 300">
            {/* Grid lines */}
            {[0, 1, 2, 3, 4, 5, 6].map(i => (
              <line
                key={`grid-${i}`}
                x1="50"
                y1={50 + i * 40}
                x2="550"
                y2={50 + i * 40}
                stroke="#e0e0e0"
                strokeWidth="1"
              />
            ))}
            
            {/* Y-axis labels */}
            {historicalData.map((_, i) => (
              <line
                key={`vgrid-${i}`}
                x1={50 + i * 100}
                y1="50"
                x2={50 + i * 100}
                y2="290"
                stroke="#e0e0e0"
                strokeWidth="1"
              />
            ))}

            {/* Incidents line */}
            <polyline
              points={historicalData.map((data, i) => 
                `${50 + i * 100},${290 - (data.incidents / 10000) * 200}`
              ).join(' ')}
              fill="none"
              stroke="#1976d2"
              strokeWidth="3"
              style={{
                strokeDasharray: 1000,
                strokeDashoffset: 1000 - (animationProgress * 10),
                transition: 'stroke-dashoffset 2s ease-in-out'
              }}
            />

            {/* Cost line */}
            <polyline
              points={historicalData.map((data, i) => 
                `${50 + i * 100},${290 - (data.cost / 6) * 200}`
              ).join(' ')}
              fill="none"
              stroke="#d32f2f"
              strokeWidth="3"
              style={{
                strokeDasharray: 1000,
                strokeDashoffset: 1000 - (animationProgress * 10),
                transition: 'stroke-dashoffset 2s ease-in-out',
                transitionDelay: '0.5s'
              }}
            />

            {/* Data points */}
            {historicalData.map((data, i) => (
              <g key={`point-${i}`}>
                <circle
                  cx={50 + i * 100}
                  cy={290 - (data.incidents / 10000) * 200}
                  r="6"
                  fill="#1976d2"
                  style={{
                    opacity: animationProgress / 100,
                    transition: 'opacity 0.5s ease-in-out',
                    transitionDelay: `${1 + i * 0.1}s`
                  }}
                />
                <circle
                  cx={50 + i * 100}
                  cy={290 - (data.cost / 6) * 200}
                  r="6"
                  fill="#d32f2f"
                  style={{
                    opacity: animationProgress / 100,
                    transition: 'opacity 0.5s ease-in-out',
                    transitionDelay: `${1.5 + i * 0.1}s`
                  }}
                />
                <text
                  x={50 + i * 100}
                  y="310"
                  textAnchor="middle"
                  fontSize="12"
                  fill="#666"
                >
                  {data.year}
                </text>
              </g>
            ))}

            {/* Y-axis labels */}
            <text x="20" y="295" fontSize="12" fill="#666">0</text>
            <text x="20" y="215" fontSize="12" fill="#666">2000</text>
            <text x="20" y="135" fontSize="12" fill="#666">4000</text>
            <text x="20" y="55" fontSize="12" fill="#666">6000+</text>

            {/* Cost axis */}
            <text x="570" y="295" fontSize="12" fill="#d32f2f">$0M</text>
            <text x="570" y="215" fontSize="12" fill="#d32f2f">$2M</text>
            <text x="570" y="135" fontSize="12" fill="#d32f2f">$4M</text>
            <text x="570" y="55" fontSize="12" fill="#d32f2f">$6M</text>
          </svg>
        </div>

        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-line incidents"></div>
            <span>Nombre d'incidents (milliers)</span>
          </div>
          <div className="legend-item">
            <div className="legend-line cost"></div>
            <span>Coût moyen par violation (M$ USD)</span>
          </div>
        </div>
      </div>

      <div className="trends-insights">
        <div className="insight-card">
          <div className="insight-icon">⚠️</div>
          <div className="insight-content">
            <h6>Croissance exponentielle</h6>
            <p>+87% d'incidents cybersécurité depuis 2019</p>
          </div>
        </div>
        <div className="insight-card">
          <div className="insight-icon">💰</div>
          <div className="insight-content">
            <h6>Coût en hausse</h6>
            <p>Coût moyen passé de 3.92M$ à 4.88M$ (+24%)</p>
          </div>
        </div>
        <div className="insight-card">
          <div className="insight-icon">🎯</div>
          <div className="insight-content">
            <h6>Prévision 2025</h6>
            <p>8000+ incidents attendus, coût &gt;5M$ par violation</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="cybersecurity-chart">
      <div className="chart-controls">
        <button 
          className={activeView === 'threats' ? 'active' : ''}
          onClick={() => {
            setActiveView('threats');
            setAnimationProgress(0);
          }}
        >
          🎯 Analyse des Menaces
        </button>
        <button 
          className={activeView === 'trends' ? 'active' : ''}
          onClick={() => {
            setActiveView('trends');
            setAnimationProgress(0);
          }}
        >
          📈 Tendances Historiques
        </button>
      </div>

      <div className="chart-content">
        {activeView === 'threats' ? renderThreatsView() : renderTrendsView()}
      </div>

      <style jsx>{`
        .cybersecurity-chart {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 2rem;
          margin: 2rem 0;
          border: 1px solid #e0e0e0;
        }

        .chart-controls {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .chart-controls button {
          background: white;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          padding: 0.75rem 1.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 500;
        }

        .chart-controls button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .chart-controls button.active {
          background: #0f62fe;
          color: white;
          border-color: #0f62fe;
        }

        .chart-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .chart-header h4 {
          margin-bottom: 0.5rem;
          color: #333;
          font-size: 1.25rem;
        }

        .chart-header p {
          color: #666;
          font-size: 0.9rem;
        }

        /* Threats View Styles */
        .bubble-chart {
          margin-bottom: 2rem;
        }

        .chart-axes {
          display: flex;
          height: 400px;
          border: 1px solid #e0e0e0;
          background: white;
          border-radius: 8px;
          position: relative;
        }

        .y-axis {
          width: 80px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1rem 0;
          background: #f8f9fa;
          border-right: 1px solid #e0e0e0;
        }

        .axis-label {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-size: 0.875rem;
          color: #666;
          text-align: center;
          font-weight: 500;
        }

        .axis-scale {
          display: flex;
          flex-direction: column-reverse;
          justify-content: space-between;
          height: 300px;
          margin: 1rem 0;
        }

        .axis-tick span {
          font-size: 0.75rem;
          color: #666;
        }

        .chart-area {
          flex: 1;
          position: relative;
          overflow: hidden;
        }

        .threat-bubble {
          position: absolute;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.3s ease;
          animation: bubbleAppear 0.8s ease-out forwards;
          opacity: 0.8;
        }

        .threat-bubble:hover {
          transform: scale(1.1) !important;
          opacity: 1;
          z-index: 10;
        }

        @keyframes bubbleAppear {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 0.8;
          }
        }

        .bubble-content {
          text-align: center;
          color: white;
          font-size: 0.75rem;
          font-weight: bold;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        .bubble-name {
          margin-bottom: 0.25rem;
        }

        .bubble-trend {
          font-size: 1rem;
        }

        .x-axis {
          position: absolute;
          bottom: 0;
          left: 80px;
          right: 0;
          height: 60px;
          display: flex;
          flex-direction: column;
          background: #f8f9fa;
          border-top: 1px solid #e0e0e0;
        }

        .x-axis .axis-label {
          text-align: center;
          font-size: 0.875rem;
          color: #666;
          font-weight: 500;
          padding: 0.5rem;
        }

        .x-axis .axis-scale {
          display: flex;
          justify-content: space-between;
          padding: 0 1rem;
          flex-direction: row;
          height: auto;
          margin: 0;
        }

        .threats-legend {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid #e0e0e0;
        }

        .threats-legend h5 {
          margin-bottom: 1rem;
          color: #333;
        }

        .legend-items {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .legend-color {
          width: 20px;
          height: 20px;
          border-radius: 50%;
        }

        .legend-info strong {
          display: block;
          color: #333;
          margin-bottom: 0.25rem;
        }

        .legend-stats {
          font-size: 0.75rem;
          color: #666;
        }

        /* Trends View Styles */
        .line-chart {
          background: white;
          border-radius: 8px;
          padding: 2rem;
          border: 1px solid #e0e0e0;
          margin-bottom: 2rem;
        }

        .chart-container {
          margin-bottom: 1rem;
        }

        .chart-legend {
          display: flex;
          justify-content: center;
          gap: 2rem;
        }

        .chart-legend .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .legend-line {
          width: 30px;
          height: 3px;
          border-radius: 2px;
        }

        .legend-line.incidents {
          background: #1976d2;
        }

        .legend-line.cost {
          background: #d32f2f;
        }

        .trends-insights {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .insight-card {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid #e0e0e0;
          display: flex;
          align-items: center;
          gap: 1rem;
          transition: transform 0.2s ease;
        }

        .insight-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .insight-icon {
          font-size: 2rem;
        }

        .insight-content h6 {
          margin-bottom: 0.5rem;
          color: #333;
          font-size: 1rem;
        }

        .insight-content p {
          color: #666;
          font-size: 0.875rem;
          margin: 0;
        }

        @media (max-width: 768px) {
          .chart-controls {
            flex-direction: column;
            align-items: center;
          }

          .chart-controls button {
            width: 200px;
          }

          .chart-axes {
            height: 300px;
          }

          .legend-items {
            grid-template-columns: 1fr;
          }

          .chart-legend {
            flex-direction: column;
            align-items: center;
          }

          .trends-insights {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}