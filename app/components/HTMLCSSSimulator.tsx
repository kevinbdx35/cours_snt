import { useState, useRef, useEffect, useCallback } from 'react';
import { Button, Select, SelectItem, Tabs, TabList, Tab, TabPanel, TabPanels } from '@carbon/react';
import { Play, Reset, Download, Code, View } from '@carbon/icons-react';

interface HTMLCSSSimulatorProps {
  title?: string;
  description?: string;
  initialHTML?: string;
  initialCSS?: string;
  initialJS?: string;
}

const DEFAULT_HTML = `<header>
    <div class="container">
        <h1>Bienvenue sur mon site</h1>
        <p class="subtitle">Une page web moderne créée avec HTML et CSS</p>
    </div>
</header>

<main class="container">
    <section class="card">
        <h2>À propos</h2>
        <p>Cette page démontre les concepts fondamentaux du développement web moderne avec HTML5 sémantique et CSS3.</p>
    </section>
    
    <section class="card">
        <h2>Technologies utilisées</h2>
        <ul>
            <li>HTML5 pour la structure</li>
            <li>CSS3 pour le style</li>
            <li>Design responsive</li>
            <li>Animations CSS</li>
        </ul>
    </section>
    
    <section class="card interactive">
        <h2>Élément interactif</h2>
        <button class="btn-primary" onclick="toggleAnimation()">Cliquez-moi !</button>
        <div id="animation-box" class="animation-box">
            <p>Boîte animée</p>
        </div>
    </section>
</main>

<footer>
    <div class="container">
        <p>&copy; 2024 - Créé dans le cadre du cours SNT</p>
    </div>
</footer>`;

const DEFAULT_CSS = `/* Reset et base styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #2c3e50;
    background: linear-gradient(135deg, #ecf0f1 0%, #fff 100%);
    animation: fadeIn 1s ease-in;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

/* Header styles */
header {
    background: linear-gradient(135deg, #3498db 0%, #2ecc71 100%);
    color: white;
    padding: 3rem 0;
    border-radius: 0 0 20px 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    animation: slideDown 0.8s ease-out;
    margin-bottom: 2rem;
}

@keyframes slideDown {
    from { 
        transform: translateY(-50px); 
        opacity: 0; 
    }
    to { 
        transform: translateY(0); 
        opacity: 1; 
    }
}

h1 {
    font-size: 2.5em;
    margin-bottom: 0.5rem;
    text-align: center;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.subtitle {
    text-align: center;
    font-size: 1.2em;
    opacity: 0.9;
}

/* Card styles */
.card {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    margin: 1.5rem 0;
    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    border-left: 4px solid #3498db;
    transition: all 0.3s ease;
    animation: slideUp 0.6s ease-out;
}

@keyframes slideUp {
    from { 
        transform: translateY(30px); 
        opacity: 0; 
    }
    to { 
        transform: translateY(0); 
        opacity: 1; 
    }
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}

.card h2 {
    color: #2c3e50;
    margin-bottom: 1rem;
    font-size: 1.5em;
}

.card ul {
    padding-left: 1.5rem;
}

.card li {
    margin-bottom: 0.5rem;
    position: relative;
}

.card li::before {
    content: "✓";
    color: #2ecc71;
    font-weight: bold;
    position: absolute;
    left: -1.5rem;
}

/* Interactive elements */
.btn-primary {
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
    border: none;
    padding: 12px 25px;
    border-radius: 25px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
    margin-bottom: 1rem;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(52, 152, 219, 0.4);
    background: linear-gradient(135deg, #2980b9, #21618c);
}

.btn-primary:active {
    transform: translateY(0);
}

.animation-box {
    width: 150px;
    height: 150px;
    background: linear-gradient(45deg, #e74c3c, #f39c12);
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
    margin: 1rem 0;
    transition: all 0.5s ease;
    cursor: pointer;
}

.animation-box.animate {
    transform: rotate(360deg) scale(1.1);
    border-radius: 50%;
    background: linear-gradient(45deg, #9b59b6, #8e44ad);
}

/* Footer */
footer {
    background: #2c3e50;
    color: white;
    text-align: center;
    padding: 2rem 0;
    margin-top: 3rem;
    border-radius: 20px 20px 0 0;
}

/* Responsive design */
@media (max-width: 768px) {
    .container {
        padding: 10px;
    }
    
    h1 {
        font-size: 2em;
    }
    
    .card {
        padding: 1.5rem;
        margin: 1rem 0;
    }
    
    header {
        padding: 2rem 0;
    }
}

/* Animations spéciales */
@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

.interactive:hover {
    animation: pulse 2s infinite;
}`;

const DEFAULT_JS = `// JavaScript pour l'interactivité
function toggleAnimation() {
    const box = document.getElementById('animation-box');
    
    // Toggle de la classe d'animation
    if (box.classList.contains('animate')) {
        box.classList.remove('animate');
    } else {
        box.classList.add('animate');
    }
    
    // Changer le texte du bouton
    const button = document.querySelector('.btn-primary');
    if (box.classList.contains('animate')) {
        button.textContent = 'Arrêter l\\'animation';
    } else {
        button.textContent = 'Cliquez-moi !';
    }
}

// Animation au chargement
document.addEventListener('DOMContentLoaded', function() {
    // Effet de révélation progressive des cartes
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = (index * 0.2) + 's';
    });
    
    // Message de bienvenue
    setTimeout(() => {
        console.log('🎉 Page web chargée avec succès !');
        console.log('💡 Ouvrez les outils de développement pour voir ce message');
    }, 1000);
});

// Effet de parallaxe simple sur le scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    
    if (header) {
        header.style.transform = \`translateY(\${scrolled * 0.5}px)\`;
    }
});`;

export function HTMLCSSSimulator({
  title = 'Simulateur HTML/CSS Interactif',
  description = 'Créez et modifiez du code HTML, CSS et JavaScript en temps réel',
  initialHTML = DEFAULT_HTML,
  initialCSS = DEFAULT_CSS,
  initialJS = DEFAULT_JS
}: HTMLCSSSimulatorProps) {
  const [htmlCode, setHtmlCode] = useState(initialHTML);
  const [cssCode, setCssCode] = useState(initialCSS);
  const [jsCode, setJsCode] = useState(initialJS);
  const [activeTab, setActiveTab] = useState(0);
  
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const updatePreview = useCallback(() => {
    if (!iframeRef.current) return;

    try {
      const iframe = iframeRef.current;
      
      // Créer le HTML complet avec CSS et JS intégrés
      let fullHTML = htmlCode;
      
      // Si le HTML ne contient pas de structure complète, l'entourer
      if (!htmlCode.toLowerCase().includes('<!doctype') && !htmlCode.toLowerCase().includes('<html')) {
        fullHTML = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Prévisualisation</title>
    <style>${cssCode}</style>
</head>
<body>
    ${htmlCode}
    <script>${jsCode}</script>
</body>
</html>`;
      } else {
        // Remplacer les liens CSS externes par le CSS intégré
        if (cssCode.trim()) {
          fullHTML = fullHTML.replace(
            /<link[^>]*rel=["']stylesheet["'][^>]*>/gi,
            `<style>${cssCode}</style>`
          );
          
          // Si aucun lien CSS trouvé, ajouter dans le head
          if (!fullHTML.includes('<style>')) {
            fullHTML = fullHTML.replace(
              /<\/head>/i,
              `    <style>${cssCode}</style>\n</head>`
            );
          }
        }
        
        // Remplacer les scripts externes par le JS intégré
        if (jsCode.trim()) {
          fullHTML = fullHTML.replace(
            /<script[^>]*src=["'][^"']*["'][^>]*><\/script>/gi,
            `<script>${jsCode}</script>`
          );
          
          // Si aucun script trouvé, ajouter avant la fermeture du body
          if (!fullHTML.includes('<script>') || !fullHTML.includes(jsCode)) {
            fullHTML = fullHTML.replace(
              /<\/body>/i,
              `    <script>${jsCode}</script>\n</body>`
            );
          }
        }
      }

      // Utiliser srcdoc pour une meilleure sécurité et performance
      iframe.srcdoc = fullHTML;
      
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la prévisualisation:', error);
    }
  }, [htmlCode, cssCode, jsCode]);

  // Première exécution au montage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      updatePreview();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  // Débounce pour éviter trop de mises à jour
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      updatePreview();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [htmlCode, cssCode, jsCode, updatePreview]);

  const resetCode = () => {
    setHtmlCode(DEFAULT_HTML);
    setCssCode(DEFAULT_CSS);
    setJsCode(DEFAULT_JS);
  };

  const downloadCode = () => {
    // Créer les fichiers et les télécharger
    const htmlBlob = new Blob([htmlCode], { type: 'text/html' });
    const cssBlob = new Blob([cssCode], { type: 'text/css' });
    const jsBlob = new Blob([jsCode], { type: 'text/javascript' });

    // Fonction helper pour télécharger
    const downloadFile = (blob: Blob, filename: string) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    downloadFile(htmlBlob, 'index.html');
    setTimeout(() => downloadFile(cssBlob, 'style.css'), 100);
    setTimeout(() => downloadFile(jsBlob, 'script.js'), 200);
  };

  const loadTemplate = (template: string) => {
    switch (template) {
      case 'blog':
        setHtmlCode(`<header>
    <nav>
        <h1>Mon Blog</h1>
        <ul>
            <li><a href="#accueil">Accueil</a></li>
            <li><a href="#articles">Articles</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
    </nav>
</header>

<main>
    <article class="post">
        <h2>Mon Premier Article</h2>
        <p class="meta">Publié le 15 janvier 2024</p>
        <p>Ceci est le contenu de mon premier article de blog. J'y partage mes réflexions sur le développement web.</p>
    </article>
    
    <article class="post">
        <h2>Les Bases du HTML</h2>
        <p class="meta">Publié le 10 janvier 2024</p>
        <p>Dans cet article, nous explorons les balises HTML essentielles pour créer des pages web structurées.</p>
    </article>
</main>

<aside>
    <h3>À propos</h3>
    <p>Bienvenue sur mon blog personnel où je partage mes expériences en développement web.</p>
</aside>`);
        setCssCode(`body {
    font-family: Georgia, serif;
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
    background-color: #f8f9fa;
}

header {
    background: #333;
    color: white;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 2rem;
}

nav ul {
    list-style: none;
    display: flex;
    gap: 2rem;
}

nav a {
    color: white;
    text-decoration: none;
}

.post {
    background: white;
    padding: 2rem;
    margin-bottom: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.meta {
    color: #666;
    font-style: italic;
    margin-bottom: 1rem;
}

aside {
    background: #e9ecef;
    padding: 1.5rem;
    border-radius: 8px;
}`);
        break;
        
      case 'portfolio':
        setHtmlCode(`<header class="hero">
    <h1>Jane Dupont</h1>
    <p>Développeuse Web & Designer</p>
    <button class="cta-button">Voir mes projets</button>
</header>

<section class="projects">
    <h2>Mes Projets</h2>
    <div class="project-grid">
        <div class="project-card">
            <h3>Site E-commerce</h3>
            <p>Boutique en ligne moderne avec panier et paiement sécurisé.</p>
        </div>
        <div class="project-card">
            <h3>Application Mobile</h3>
            <p>App de gestion de tâches avec synchronisation cloud.</p>
        </div>
        <div class="project-card">
            <h3>Dashboard Analytics</h3>
            <p>Interface de visualisation de données en temps réel.</p>
        </div>
    </div>
</section>`);
        setCssCode(`body {
    margin: 0;
    font-family: 'Arial', sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.hero {
    text-align: center;
    padding: 5rem 2rem;
}

.hero h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.cta-button {
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 1rem 2rem;
    font-size: 1.1rem;
    border-radius: 50px;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.cta-button:hover {
    transform: translateY(-3px);
}

.projects {
    padding: 4rem 2rem;
    background: white;
    color: #333;
}

.project-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-top: 2rem;
}

.project-card {
    background: #f8f9fa;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    transition: transform 0.3s ease;
}

.project-card:hover {
    transform: translateY(-5px);
}`);
        break;
        
      default:
        resetCode();
    }
  };

  return (
    <div className="html-css-simulator">
      <style jsx>{`
        .html-css-simulator {
          margin: 1rem 0;
          border: 1px solid #393939;
          border-radius: 8px;
          overflow: hidden;
          background: #262626;
        }
        
        .simulator-header {
          background: #393939;
          padding: 1rem;
          border-bottom: 1px solid #525252;
        }
        
        .simulator-header h3 {
          margin: 0 0 0.5rem 0;
          color: #f4f4f4;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .simulator-header p {
          margin: 0;
          color: #c6c6c6;
          font-size: 0.875rem;
        }
        
        .simulator-controls {
          background: #525252;
          padding: 1rem;
          display: flex;
          gap: 1rem;
          align-items: center;
          flex-wrap: wrap;
          border-bottom: 1px solid #6f6f6f;
        }
        
        .simulator-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          height: 600px;
        }
        
        .code-panel {
          background: #1e1e1e;
          display: flex;
          flex-direction: column;
        }
        
        .code-editor {
          flex: 1;
          border: none;
          background: #1e1e1e;
          color: #f8f8f2;
          padding: 1rem;
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
          font-size: 14px;
          line-height: 1.5;
          resize: none;
          outline: none;
        }
        
        .preview-panel {
          background: #f4f4f4;
          border-left: 1px solid #525252;
        }
        
        .preview-iframe {
          width: 100%;
          height: 100%;
          border: none;
          background: white;
        }
        
        .controls-group {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        
        @media (max-width: 768px) {
          .simulator-content {
            grid-template-columns: 1fr;
            grid-template-rows: 1fr 1fr;
          }
        }
      `}</style>
      
      <div className="simulator-header">
        <h3>
          <Code size={20} />
          {title}
        </h3>
        {description && <p>{description}</p>}
      </div>
      
      <div className="simulator-controls">
        <div className="controls-group">
          <Select
            id="htmlcss-template-select"
            onChange={(e) => loadTemplate(e.target.value)}
            labelText=""
            hideLabel
            defaultValue=""
          >
            <SelectItem value="" text="Choisir un template" />
            <SelectItem value="basic" text="Page basique" />
            <SelectItem value="blog" text="Blog personnel" />
            <SelectItem value="portfolio" text="Portfolio" />
          </Select>
        </div>
        
        <div className="controls-group">
          <Button
            kind="primary"
            size="sm"
            renderIcon={Play}
            onClick={() => {
              console.log('Actualisation manuelle de la prévisualisation');
              updatePreview();
            }}
          >
            Actualiser
          </Button>
          
          <Button
            kind="secondary"
            size="sm"
            renderIcon={Reset}
            onClick={resetCode}
          >
            Reset
          </Button>
          
          <Button
            kind="tertiary"
            size="sm"
            renderIcon={Download}
            onClick={downloadCode}
          >
            Télécharger
          </Button>
        </div>
      </div>
      
      <div className="simulator-content">
        <div className="code-panel">
          <Tabs selectedIndex={activeTab} onChange={({ selectedIndex }) => setActiveTab(selectedIndex)}>
            <TabList>
              <Tab>HTML</Tab>
              <Tab>CSS</Tab>
              <Tab>JavaScript</Tab>
            </TabList>
            <TabPanels>
              <TabPanel style={{ flex: 1, display: 'flex' }}>
                <textarea
                  className="code-editor"
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  placeholder="Écrivez votre code HTML ici..."
                  spellCheck={false}
                />
              </TabPanel>
              <TabPanel style={{ flex: 1, display: 'flex' }}>
                <textarea
                  className="code-editor"
                  value={cssCode}
                  onChange={(e) => setCssCode(e.target.value)}
                  placeholder="Écrivez votre code CSS ici..."
                  spellCheck={false}
                />
              </TabPanel>
              <TabPanel style={{ flex: 1, display: 'flex' }}>
                <textarea
                  className="code-editor"
                  value={jsCode}
                  onChange={(e) => setJsCode(e.target.value)}
                  placeholder="Écrivez votre code JavaScript ici..."
                  spellCheck={false}
                />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </div>
        
        <div className="preview-panel">
          <iframe
            ref={iframeRef}
            className="preview-iframe"
            title="Aperçu de la page web"
            sandbox="allow-scripts allow-same-origin allow-forms"
            style={{ 
              width: '100%', 
              height: '100%', 
              border: 'none',
              background: 'white'
            }}
          />
        </div>
      </div>
    </div>
  );
}