import React from 'react';
import { NetworkDiagram } from './diagrams/NetworkDiagram';
import { InternetTimeline } from './diagrams/InternetTimeline';
import { CyberSecurityChart } from './diagrams/CyberSecurityChart';
import { WebDiagram } from './diagrams/WebDiagram';

type NetworkDiagramType = 'osi-tcpip' | 'tcp-handshake' | 'dns-resolution' | 'network-topology';
type WebDiagramType = 'html-structure' | 'css-box-model' | 'http-flow' | 'responsive-design' | 'web-stack';

interface DiagramRendererProps {
  content: string;
}

export function DiagramRenderer({ content }: DiagramRendererProps) {
  // Parse diagram references in the content
  const renderContent = (text: string) => {
    const parts = text.split(/(\{\{DIAGRAM:[^}]+\}\})/);
    
    return parts.map((part, index) => {
      // Check if this part is a diagram reference
      const diagramMatch = part.match(/\{\{DIAGRAM:([^:]+)(?::([^}]+))?\}\}/);
      
      if (diagramMatch) {
        const [, componentName, diagramType] = diagramMatch;
        
        switch (componentName) {
          case 'NetworkDiagram':
            if (diagramType) {
              return (
                <NetworkDiagram
                  key={index}
                  type={diagramType as NetworkDiagramType}
                  title={getTitle(componentName, diagramType)}
                />
              );
            }
            break;

          case 'WebDiagram':
            if (diagramType) {
              return (
                <WebDiagram
                  key={index}
                  type={diagramType as WebDiagramType}
                  title={getTitle(componentName, diagramType)}
                />
              );
            }
            break;
            
          case 'InternetTimeline':
            return <InternetTimeline key={index} />;
            
          case 'CyberSecurityChart':
            return <CyberSecurityChart key={index} />;
            
          default:
            return <div key={index}>Diagramme non reconnu: {componentName}</div>;
        }
      }
      
      // Regular text content - split by lines and render as paragraphs
      return part.split('\n').map((line, lineIndex) => {
        if (line.trim() === '') return <br key={`${index}-${lineIndex}`} />;
        
        // Handle markdown-style formatting
        if (line.startsWith('### ')) {
          return <h3 key={`${index}-${lineIndex}`}>{line.substring(4)}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={`${index}-${lineIndex}`}>{line.substring(3)}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={`${index}-${lineIndex}`}>{line.substring(2)}</h1>;
        }
        
        // Handle lists
        if (line.trim().startsWith('- ')) {
          return (
            <li key={`${index}-${lineIndex}`}>
              {formatInlineMarkdown(line.substring(line.indexOf('- ') + 2))}
            </li>
          );
        }
        
        // Handle numbered lists
        const numberedMatch = line.match(/^\d+\.\s+(.+)/);
        if (numberedMatch) {
          return (
            <li key={`${index}-${lineIndex}`}>
              {formatInlineMarkdown(numberedMatch[1])}
            </li>
          );
        }
        
        // Regular paragraph
        if (line.trim()) {
          return (
            <p key={`${index}-${lineIndex}`}>
              {formatInlineMarkdown(line)}
            </p>
          );
        }
        
        return null;
      }).filter(Boolean);
    });
  };

  const getTitle = (componentName: string, diagramType: string) => {
    const titles: Record<string, string> = {
      // Network diagrams
      'osi-tcpip': 'Comparaison des modèles OSI et TCP/IP',
      'tcp-handshake': 'Processus d\'établissement de connexion TCP (Three-way handshake)',
      'dns-resolution': 'Processus de résolution DNS récursive',
      'network-topology': 'Architecture typique d\'un réseau domestique',
      // Web diagrams
      'html-structure': 'Structure sémantique HTML5',
      'css-box-model': 'Modèle de boîte CSS',
      'http-flow': 'Flux de communication HTTP',
      'responsive-design': 'Design responsive et points de rupture',
      'web-stack': 'Stack technologique Web'
    };
    
    return titles[diagramType] || `Diagramme ${diagramType}`;
  };

  const formatInlineMarkdown = (text: string): React.ReactNode => {
    // Tokenise le texte en segments typés (bold, italic, code, link, texte brut)
    const tokenRegex = /\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;
    const nodes: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(text.slice(lastIndex, match.index));
      }
      if (match[1] !== undefined) {
        nodes.push(<strong key={match.index}>{match[1]}</strong>);
      } else if (match[2] !== undefined) {
        nodes.push(<em key={match.index}>{match[2]}</em>);
      } else if (match[3] !== undefined) {
        nodes.push(<code key={match.index}>{match[3]}</code>);
      } else if (match[4] !== undefined && match[5] !== undefined) {
        nodes.push(
          <a key={match.index} href={match[5]} target="_blank" rel="noopener noreferrer">
            {match[4]}
          </a>
        );
      }
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      nodes.push(text.slice(lastIndex));
    }

    return <span>{nodes}</span>;
  };

  return (
    <div className="diagram-renderer">
      {renderContent(content)}
      
      <style jsx>{`
        .diagram-renderer {
          line-height: 1.6;
        }
        
        .diagram-renderer h1 {
          font-size: 2rem;
          margin: 2rem 0 1rem 0;
          color: #333;
          border-bottom: 2px solid #0f62fe;
          padding-bottom: 0.5rem;
        }
        
        .diagram-renderer h2 {
          font-size: 1.5rem;
          margin: 1.5rem 0 1rem 0;
          color: #333;
        }
        
        .diagram-renderer h3 {
          font-size: 1.25rem;
          margin: 1.25rem 0 0.75rem 0;
          color: #0f62fe;
          font-weight: 600;
        }
        
        .diagram-renderer p {
          margin: 1rem 0;
          color: #333;
          font-size: 1rem;
        }
        
        .diagram-renderer li {
          margin: 0.5rem 0;
          color: #333;
          list-style-type: disc;
          margin-left: 1.5rem;
        }
        
        .diagram-renderer :global(strong) {
          font-weight: 600;
          color: #0f62fe;
        }
        
        .diagram-renderer :global(em) {
          font-style: italic;
          color: #666;
        }
        
        .diagram-renderer :global(code) {
          background: #f4f4f4;
          padding: 0.2rem 0.4rem;
          border-radius: 3px;
          font-family: 'Fira Code', 'Monaco', 'Consolas', monospace;
          font-size: 0.9em;
          color: #d73a49;
        }
        
        .diagram-renderer :global(a) {
          color: #0f62fe;
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: border-bottom-color 0.2s ease;
        }
        
        .diagram-renderer :global(a:hover) {
          border-bottom-color: #0f62fe;
        }
      `}</style>
    </div>
  );
}