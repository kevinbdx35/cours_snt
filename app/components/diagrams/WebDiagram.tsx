import React, { useState, useEffect } from 'react';

interface WebDiagramProps {
  type: 'html-structure' | 'css-box-model' | 'http-flow' | 'responsive-design' | 'web-stack';
  title?: string;
}

export function WebDiagram({ type, title }: WebDiagramProps) {
  const [activeDemo, setActiveDemo] = useState<string>('');

  const renderHTMLStructure = () => (
    <div className="web-diagram html-structure">
      <div className="html-tree">
        <div className="html-node root">
          <div className="node-tag">&lt;html&gt;</div>
          <div className="node-children">
            <div className="html-node">
              <div className="node-tag">&lt;head&gt;</div>
              <div className="node-children">
                <div className="html-node leaf">
                  <div className="node-tag">&lt;title&gt;</div>
                  <div className="node-content">Ma Page Web</div>
                </div>
                <div className="html-node leaf">
                  <div className="node-tag">&lt;meta charset="utf-8"&gt;</div>
                </div>
                <div className="html-node leaf">
                  <div className="node-tag">&lt;link rel="stylesheet"&gt;</div>
                </div>
              </div>
            </div>
            <div className="html-node">
              <div className="node-tag">&lt;body&gt;</div>
              <div className="node-children">
                <div className="html-node">
                  <div className="node-tag">&lt;header&gt;</div>
                  <div className="node-children">
                    <div className="html-node leaf">
                      <div className="node-tag">&lt;h1&gt;</div>
                      <div className="node-content">Titre Principal</div>
                    </div>
                    <div className="html-node leaf">
                      <div className="node-tag">&lt;nav&gt;</div>
                      <div className="node-content">Navigation</div>
                    </div>
                  </div>
                </div>
                <div className="html-node">
                  <div className="node-tag">&lt;main&gt;</div>
                  <div className="node-children">
                    <div className="html-node leaf">
                      <div className="node-tag">&lt;section&gt;</div>
                      <div className="node-content">Contenu principal</div>
                    </div>
                    <div className="html-node leaf">
                      <div className="node-tag">&lt;aside&gt;</div>
                      <div className="node-content">Barre latérale</div>
                    </div>
                  </div>
                </div>
                <div className="html-node leaf">
                  <div className="node-tag">&lt;footer&gt;</div>
                  <div className="node-content">Pied de page</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="semantic-explanation">
        <h5>🏗️ Structure sémantique HTML5</h5>
        <div className="semantic-items">
          <div className="semantic-item">
            <span className="tag-name">&lt;header&gt;</span>
            <span className="tag-desc">En-tête de page ou section</span>
          </div>
          <div className="semantic-item">
            <span className="tag-name">&lt;nav&gt;</span>
            <span className="tag-desc">Navigation principale</span>
          </div>
          <div className="semantic-item">
            <span className="tag-name">&lt;main&gt;</span>
            <span className="tag-desc">Contenu principal unique</span>
          </div>
          <div className="semantic-item">
            <span className="tag-name">&lt;section&gt;</span>
            <span className="tag-desc">Section thématique</span>
          </div>
          <div className="semantic-item">
            <span className="tag-name">&lt;aside&gt;</span>
            <span className="tag-desc">Contenu secondaire</span>
          </div>
          <div className="semantic-item">
            <span className="tag-name">&lt;footer&gt;</span>
            <span className="tag-desc">Pied de page</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCSSBoxModel = () => (
    <div className="web-diagram css-box-model">
      <div className="box-model-container">
        <div className="box-layer margin-layer">
          <div className="layer-label margin-label">margin</div>
          <div className="box-layer border-layer">
            <div className="layer-label border-label">border</div>
            <div className="box-layer padding-layer">
              <div className="layer-label padding-label">padding</div>
              <div className="content-layer">
                <div className="layer-label content-label">content</div>
                <div className="content-text">
                  Largeur: 200px<br/>
                  Hauteur: 100px
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="box-model-values">
        <div className="values-section">
          <h6>📐 Dimensions calculées</h6>
          <div className="calculation">
            <div className="calc-item">
              <strong>Largeur totale:</strong>
              <span>200px (content) + 20px (padding) + 4px (border) + 10px (margin) = 234px</span>
            </div>
            <div className="calc-item">
              <strong>Hauteur totale:</strong>
              <span>100px (content) + 20px (padding) + 4px (border) + 10px (margin) = 134px</span>
            </div>
          </div>
        </div>

        <div className="values-section">
          <h6>🎛️ Propriétés CSS</h6>
          <div className="css-code">
            <code>
              .element &#123;<br/>
              &nbsp;&nbsp;width: 200px;<br/>
              &nbsp;&nbsp;height: 100px;<br/>
              &nbsp;&nbsp;padding: 10px;<br/>
              &nbsp;&nbsp;border: 2px solid #0f62fe;<br/>
              &nbsp;&nbsp;margin: 5px;<br/>
              &#125;
            </code>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHTTPFlow = () => (
    <div className="web-diagram http-flow">
      <div className="http-sequence">
        <div className="participant client">
          <div className="participant-icon">🌐</div>
          <div className="participant-label">Navigateur</div>
        </div>

        <div className="flow-steps">
          <div className="http-step step-1">
            <div className="step-arrow">→</div>
            <div className="http-request">
              <div className="request-line">GET /index.html HTTP/1.1</div>
              <div className="request-headers">
                Host: exemple.com<br/>
                User-Agent: Mozilla/5.0<br/>
                Accept: text/html<br/>
                Accept-Language: fr-FR
              </div>
            </div>
          </div>

          <div className="http-step step-2">
            <div className="step-arrow">←</div>
            <div className="http-response">
              <div className="response-line">HTTP/1.1 200 OK</div>
              <div className="response-headers">
                Content-Type: text/html<br/>
                Content-Length: 1234<br/>
                Cache-Control: max-age=3600<br/>
                Set-Cookie: session=abc123
              </div>
              <div className="response-body">
                &lt;html&gt;&lt;head&gt;...&lt;/head&gt;&lt;body&gt;...&lt;/body&gt;&lt;/html&gt;
              </div>
            </div>
          </div>

          <div className="http-step step-3">
            <div className="step-arrow">→</div>
            <div className="http-request resource">
              <div className="request-line">GET /style.css HTTP/1.1</div>
              <div className="request-note">Ressources additionnelles</div>
            </div>
          </div>

          <div className="http-step step-4">
            <div className="step-arrow">←</div>
            <div className="http-response resource">
              <div className="response-line">HTTP/1.1 200 OK</div>
              <div className="response-body">body &#123; font-family: Arial; &#125;</div>
            </div>
          </div>
        </div>

        <div className="participant server">
          <div className="participant-icon">🖥️</div>
          <div className="participant-label">Serveur Web</div>
        </div>
      </div>

      <div className="http-codes">
        <h6>📋 Codes de statut HTTP courants</h6>
        <div className="status-codes">
          <div className="status-group success">
            <strong>2xx - Succès</strong>
            <div className="status-item">200 OK - Requête réussie</div>
            <div className="status-item">201 Created - Ressource créée</div>
          </div>
          <div className="status-group redirect">
            <strong>3xx - Redirection</strong>
            <div className="status-item">301 Moved Permanently - Redirection permanente</div>
            <div className="status-item">304 Not Modified - Pas de modification</div>
          </div>
          <div className="status-group error">
            <strong>4xx - Erreur client</strong>
            <div className="status-item">404 Not Found - Ressource introuvable</div>
            <div className="status-item">403 Forbidden - Accès interdit</div>
          </div>
          <div className="status-group server-error">
            <strong>5xx - Erreur serveur</strong>
            <div className="status-item">500 Internal Server Error - Erreur serveur</div>
            <div className="status-item">503 Service Unavailable - Service indisponible</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResponsiveDesign = () => {
    const [selectedBreakpoint, setSelectedBreakpoint] = useState('desktop');
    
    return (
      <div className="web-diagram responsive-design">
        <div className="responsive-controls">
          <h6>📱 Points de rupture (Breakpoints)</h6>
          <div className="breakpoint-buttons">
            {[
              { id: 'mobile', label: 'Mobile (320px)', width: '320px' },
              { id: 'tablet', label: 'Tablette (768px)', width: '768px' },
              { id: 'desktop', label: 'Desktop (1024px)', width: '1024px' },
              { id: 'large', label: 'Large (1440px)', width: '1440px' }
            ].map(bp => (
              <button
                key={bp.id}
                className={`breakpoint-btn ${selectedBreakpoint === bp.id ? 'active' : ''}`}
                onClick={() => setSelectedBreakpoint(bp.id)}
              >
                {bp.label}
              </button>
            ))}
          </div>
        </div>

        <div className="responsive-preview">
          <div className={`device-frame ${selectedBreakpoint}`}>
            <div className="device-screen">
              <div className="responsive-layout">
                <div className="layout-header">Header</div>
                <div className="layout-content">
                  <div className="layout-main">
                    <h4>Contenu Principal</h4>
                    <p>Ce contenu s'adapte selon la taille d'écran</p>
                  </div>
                  {(selectedBreakpoint === 'desktop' || selectedBreakpoint === 'large') && (
                    <div className="layout-sidebar">Sidebar</div>
                  )}
                </div>
                <div className="layout-footer">Footer</div>
              </div>
            </div>
          </div>
        </div>

        <div className="responsive-css">
          <h6>💻 Media Queries CSS</h6>
          <div className="media-queries">
            <div className="query-example">
              <div className="query-title">Mobile First</div>
              <code>
                /* Base styles for mobile */<br/>
                .container &#123; width: 100%; &#125;<br/><br/>
                
                /* Tablet and up */<br/>
                @media (min-width: 768px) &#123;<br/>
                &nbsp;&nbsp;.container &#123; width: 750px; &#125;<br/>
                &#125;<br/><br/>
                
                /* Desktop and up */<br/>
                @media (min-width: 1024px) &#123;<br/>
                &nbsp;&nbsp;.container &#123; width: 980px; &#125;<br/>
                &nbsp;&nbsp;.sidebar &#123; display: block; &#125;<br/>
                &#125;
              </code>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderWebStack = () => (
    <div className="web-diagram web-stack">
      <div className="technology-stack">
        <div className="stack-layer frontend">
          <div className="layer-title">Frontend (Client)</div>
          <div className="technologies">
            <div className="tech-item html">
              <div className="tech-icon">📄</div>
              <div className="tech-info">
                <div className="tech-name">HTML5</div>
                <div className="tech-desc">Structure et sémantique</div>
              </div>
            </div>
            <div className="tech-item css">
              <div className="tech-icon">🎨</div>
              <div className="tech-info">
                <div className="tech-name">CSS3</div>
                <div className="tech-desc">Styles et mise en page</div>
              </div>
            </div>
            <div className="tech-item js">
              <div className="tech-icon">⚡</div>
              <div className="tech-info">
                <div className="tech-name">JavaScript</div>
                <div className="tech-desc">Interactivité dynamique</div>
              </div>
            </div>
          </div>
        </div>

        <div className="connection-layer">
          <div className="connection-line"></div>
          <div className="connection-protocols">
            <div className="protocol">HTTP/HTTPS</div>
            <div className="protocol">WebSocket</div>
            <div className="protocol">REST API</div>
          </div>
        </div>

        <div className="stack-layer backend">
          <div className="layer-title">Backend (Serveur)</div>
          <div className="technologies">
            <div className="tech-item server">
              <div className="tech-icon">🖥️</div>
              <div className="tech-info">
                <div className="tech-name">Serveur Web</div>
                <div className="tech-desc">Apache, Nginx, IIS</div>
              </div>
            </div>
            <div className="tech-item language">
              <div className="tech-icon">⚙️</div>
              <div className="tech-info">
                <div className="tech-name">Langages</div>
                <div className="tech-desc">PHP, Python, Node.js, Java</div>
              </div>
            </div>
            <div className="tech-item database">
              <div className="tech-icon">🗄️</div>
              <div className="tech-info">
                <div className="tech-name">Base de données</div>
                <div className="tech-desc">MySQL, PostgreSQL, MongoDB</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="workflow-example">
        <h6>🔄 Flux de données typique</h6>
        <div className="workflow-steps">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <div className="step-desc">L'utilisateur interagit avec l'interface (HTML/CSS/JS)</div>
          </div>
          <div className="workflow-arrow">↓</div>
          <div className="workflow-step">
            <div className="step-number">2</div>
            <div className="step-desc">Requête HTTP envoyée au serveur</div>
          </div>
          <div className="workflow-arrow">↓</div>
          <div className="workflow-step">
            <div className="step-number">3</div>
            <div className="step-desc">Serveur traite la requête (logique métier)</div>
          </div>
          <div className="workflow-arrow">↓</div>
          <div className="workflow-step">
            <div className="step-number">4</div>
            <div className="step-desc">Consultation/modification base de données si nécessaire</div>
          </div>
          <div className="workflow-arrow">↓</div>
          <div className="workflow-step">
            <div className="step-number">5</div>
            <div className="step-desc">Réponse HTTP renvoyée au client</div>
          </div>
          <div className="workflow-arrow">↓</div>
          <div className="workflow-step">
            <div className="step-number">6</div>
            <div className="step-desc">Interface mise à jour dynamiquement</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDiagram = () => {
    switch (type) {
      case 'html-structure':
        return renderHTMLStructure();
      case 'css-box-model':
        return renderCSSBoxModel();
      case 'http-flow':
        return renderHTTPFlow();
      case 'responsive-design':
        return renderResponsiveDesign();
      case 'web-stack':
        return renderWebStack();
      default:
        return <div>Diagramme Web non disponible</div>;
    }
  };

  return (
    <div className="web-diagram-container">
      {title && <h3 className="diagram-title">{title}</h3>}
      {renderDiagram()}
      
      <style jsx>{`
        .web-diagram-container {
          margin: 2rem 0;
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid #e0e0e0;
        }
        
        .diagram-title {
          text-align: center;
          margin-bottom: 1.5rem;
          color: #333;
          font-size: 1.25rem;
        }

        /* HTML Structure Diagram */
        .html-structure {
          display: flex;
          gap: 2rem;
        }

        .html-tree {
          flex: 2;
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .html-node {
          margin-left: 1rem;
          position: relative;
        }

        .html-node.root {
          margin-left: 0;
        }

        .html-node::before {
          content: '├';
          position: absolute;
          left: -1rem;
          color: #0f62fe;
          font-weight: bold;
        }

        .html-node.root::before {
          display: none;
        }

        .node-tag {
          background: #0f62fe;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          font-family: monospace;
          font-size: 0.875rem;
          display: inline-block;
          margin-bottom: 0.5rem;
        }

        .node-content {
          background: #f0f7ff;
          padding: 0.5rem;
          border-radius: 4px;
          color: #333;
          font-size: 0.875rem;
          margin-left: 1rem;
          border-left: 3px solid #0f62fe;
        }

        .node-children {
          margin-left: 1rem;
          margin-top: 0.5rem;
        }

        .semantic-explanation {
          flex: 1;
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .semantic-explanation h5 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .semantic-item {
          display: flex;
          margin-bottom: 0.75rem;
          align-items: center;
        }

        .tag-name {
          background: #e6f7e6;
          color: #198038;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-family: monospace;
          font-size: 0.75rem;
          min-width: 80px;
          margin-right: 1rem;
        }

        .tag-desc {
          color: #666;
          font-size: 0.875rem;
        }

        /* CSS Box Model Diagram */
        .css-box-model {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
        }

        .box-model-container {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .box-layer {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .margin-layer {
          background: #ffe6e6;
          border: 2px dashed #d32f2f;
          padding: 20px;
        }

        .border-layer {
          background: #fff3e0;
          border: 4px solid #f57c00;
          padding: 20px;
        }

        .padding-layer {
          background: #e8f5e8;
          border: 2px dashed #388e3c;
          padding: 20px;
        }

        .content-layer {
          background: #e3f2fd;
          border: 2px solid #1976d2;
          padding: 20px;
          text-align: center;
          min-width: 200px;
          min-height: 100px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .layer-label {
          position: absolute;
          font-size: 0.75rem;
          font-weight: bold;
          background: white;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.2);
        }

        .margin-label {
          top: 5px;
          left: 5px;
          color: #d32f2f;
        }

        .border-label {
          top: 5px;
          right: 5px;
          color: #f57c00;
        }

        .padding-label {
          bottom: 5px;
          left: 5px;
          color: #388e3c;
        }

        .content-label {
          top: 5px;
          left: 5px;
          color: #1976d2;
        }

        .content-text {
          font-size: 0.875rem;
          color: #333;
          margin-top: 1rem;
        }

        .box-model-values {
          flex: 1;
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .values-section {
          margin-bottom: 2rem;
        }

        .values-section h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .calc-item {
          margin-bottom: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .calc-item strong {
          color: #333;
        }

        .calc-item span {
          font-size: 0.875rem;
          color: #666;
        }

        .css-code {
          background: #f4f4f4;
          padding: 1rem;
          border-radius: 6px;
          font-family: monospace;
          font-size: 0.875rem;
          color: #333;
          line-height: 1.4;
        }

        /* HTTP Flow Diagram */
        .http-flow {
          background: white;
          border-radius: 8px;
          padding: 2rem;
        }

        .http-sequence {
          display: flex;
          align-items: flex-start;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .participant {
          flex: 0 0 120px;
          text-align: center;
          background: #f8f9fa;
          padding: 1rem;
          border-radius: 8px;
          border: 2px solid #e0e0e0;
        }

        .participant-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .participant-label {
          font-weight: bold;
          color: #333;
        }

        .flow-steps {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .http-step {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .step-arrow {
          font-size: 1.5rem;
          color: #0f62fe;
          font-weight: bold;
          width: 30px;
          text-align: center;
        }

        .http-request, .http-response {
          background: #f0f7ff;
          border: 1px solid #0f62fe;
          border-radius: 6px;
          padding: 1rem;
          flex: 1;
          font-family: monospace;
          font-size: 0.875rem;
        }

        .http-response {
          background: #f0fff4;
          border-color: #198038;
        }

        .request-line, .response-line {
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #0f62fe;
        }

        .response-line {
          color: #198038;
        }

        .request-headers, .response-headers {
          color: #666;
          margin-bottom: 0.5rem;
        }

        .response-body {
          background: #ffffff;
          padding: 0.5rem;
          border-radius: 4px;
          color: #333;
          border: 1px solid #e0e0e0;
        }

        .http-codes {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
        }

        .http-codes h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .status-codes {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .status-group {
          background: white;
          border-radius: 6px;
          padding: 1rem;
          border-left: 4px solid;
        }

        .status-group.success {
          border-left-color: #198038;
        }

        .status-group.redirect {
          border-left-color: #f1c21b;
        }

        .status-group.error {
          border-left-color: #fa4d56;
        }

        .status-group.server-error {
          border-left-color: #8a3ffc;
        }

        .status-group h7 {
          display: block;
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #333;
        }

        .status-item {
          font-size: 0.875rem;
          color: #666;
          margin-bottom: 0.25rem;
        }

        /* Responsive Design Diagram */
        .responsive-design {
          background: white;
          border-radius: 8px;
          padding: 2rem;
        }

        .responsive-controls {
          margin-bottom: 2rem;
        }

        .responsive-controls h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .breakpoint-buttons {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .breakpoint-btn {
          background: white;
          border: 2px solid #e0e0e0;
          border-radius: 6px;
          padding: 0.5rem 1rem;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.875rem;
        }

        .breakpoint-btn:hover {
          border-color: #0f62fe;
        }

        .breakpoint-btn.active {
          background: #0f62fe;
          color: white;
          border-color: #0f62fe;
        }

        .responsive-preview {
          display: flex;
          justify-content: center;
          margin: 2rem 0;
        }

        .device-frame {
          background: #333;
          border-radius: 12px;
          padding: 1rem;
          transition: all 0.3s ease;
        }

        .device-frame.mobile {
          width: 340px;
        }

        .device-frame.tablet {
          width: 800px;
        }

        .device-frame.desktop {
          width: 1040px;
        }

        .device-frame.large {
          width: 1200px;
        }

        .device-screen {
          background: white;
          border-radius: 8px;
          overflow: hidden;
        }

        .responsive-layout {
          min-height: 300px;
          display: flex;
          flex-direction: column;
        }

        .layout-header {
          background: #0f62fe;
          color: white;
          padding: 1rem;
          text-align: center;
          font-weight: bold;
        }

        .layout-content {
          flex: 1;
          display: flex;
        }

        .layout-main {
          flex: 1;
          padding: 1.5rem;
          background: #f8f9fa;
        }

        .layout-main h4 {
          margin-bottom: 1rem;
          color: #333;
        }

        .layout-main p {
          color: #666;
          line-height: 1.5;
        }

        .layout-sidebar {
          width: 200px;
          background: #e0e0e0;
          padding: 1rem;
          color: #333;
          font-weight: bold;
        }

        .layout-footer {
          background: #333;
          color: white;
          padding: 1rem;
          text-align: center;
        }

        .responsive-css {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
        }

        .responsive-css h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .query-example {
          background: white;
          border-radius: 6px;
          padding: 1rem;
        }

        .query-title {
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #333;
        }

        .query-example code {
          display: block;
          font-family: monospace;
          font-size: 0.875rem;
          color: #333;
          line-height: 1.4;
        }

        /* Web Stack Diagram */
        .web-stack {
          background: white;
          border-radius: 8px;
          padding: 2rem;
        }

        .technology-stack {
          margin-bottom: 2rem;
        }

        .stack-layer {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          margin-bottom: 1rem;
          border: 2px solid #e0e0e0;
        }

        .stack-layer.frontend {
          border-color: #0f62fe;
        }

        .stack-layer.backend {
          border-color: #198038;
        }

        .layer-title {
          font-size: 1.1rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #333;
        }

        .technologies {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .tech-item {
          background: white;
          border-radius: 6px;
          padding: 1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .tech-icon {
          font-size: 1.5rem;
        }

        .tech-name {
          font-weight: bold;
          color: #333;
          margin-bottom: 0.25rem;
        }

        .tech-desc {
          font-size: 0.875rem;
          color: #666;
        }

        .connection-layer {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 1rem 0;
        }

        .connection-line {
          height: 2px;
          background: #0f62fe;
          flex: 1;
          max-width: 200px;
        }

        .connection-protocols {
          display: flex;
          gap: 1rem;
          margin: 0 1rem;
        }

        .protocol {
          background: #0f62fe;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: bold;
        }

        .workflow-example {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
        }

        .workflow-example h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .workflow-steps {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .workflow-step {
          background: white;
          border-radius: 6px;
          padding: 1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          width: 100%;
          max-width: 500px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .step-number {
          background: #0f62fe;
          color: white;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .step-desc {
          flex: 1;
          color: #333;
          font-size: 0.875rem;
        }

        .workflow-arrow {
          font-size: 1.5rem;
          color: #0f62fe;
          font-weight: bold;
        }

        @media (max-width: 768px) {
          .html-structure {
            flex-direction: column;
          }
          
          .css-box-model {
            flex-direction: column;
          }
          
          .http-sequence {
            flex-direction: column;
            align-items: center;
          }
          
          .breakpoint-buttons {
            justify-content: center;
          }
          
          .device-frame {
            width: 100% !important;
            max-width: 320px;
          }
          
          .technologies {
            grid-template-columns: 1fr;
          }
          
          .status-codes {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}