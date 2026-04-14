import { useState, useRef, useEffect, useCallback } from 'react';
import { Button, Select, SelectItem, Toggle, Slider } from '@carbon/react';
import { Play, Pause, Reset, ChartBubble, TreeView, Network_3 } from '@carbon/icons-react';

// Importation dynamique de D3 pour éviter les erreurs SSR
let d3: any = null;
if (typeof window !== 'undefined') {
  import('d3').then((module) => {
    d3 = module;
  });
}

interface DataPoint {
  id: string;
  name: string;
  value: number;
  category?: string;
  children?: DataPoint[];
  parent?: string;
}

interface DataVisualizationProps {
  title?: string;
  description?: string;
  type: 'tree' | 'graph' | 'hierarchy' | 'network' | 'timeline';
  data: DataPoint[];
  interactive?: boolean;
}

const SAMPLE_DATA = {
  tree: [
    {
      id: 'root',
      name: 'Internet',
      value: 100,
      children: [
        {
          id: 'web',
          name: 'Web',
          value: 40,
          children: [
            { id: 'html', name: 'HTML', value: 15 },
            { id: 'css', name: 'CSS', value: 12 },
            { id: 'js', name: 'JavaScript', value: 13 }
          ]
        },
        {
          id: 'protocols',
          name: 'Protocoles',
          value: 35,
          children: [
            { id: 'http', name: 'HTTP', value: 20 },
            { id: 'tcp', name: 'TCP', value: 15 }
          ]
        },
        {
          id: 'security',
          name: 'Sécurité',
          value: 25,
          children: [
            { id: 'https', name: 'HTTPS', value: 12 },
            { id: 'firewall', name: 'Pare-feu', value: 8 },
            { id: 'encryption', name: 'Chiffrement', value: 5 }
          ]
        }
      ]
    }
  ],
  graph: [
    { id: 'A', name: 'Serveur Web', value: 50, category: 'server' },
    { id: 'B', name: 'Base de données', value: 30, category: 'database' },
    { id: 'C', name: 'Client 1', value: 20, category: 'client' },
    { id: 'D', name: 'Client 2', value: 25, category: 'client' },
    { id: 'E', name: 'CDN', value: 35, category: 'server' },
    { id: 'F', name: 'API Gateway', value: 40, category: 'server' }
  ],
  hierarchy: [
    {
      id: 'ceo',
      name: 'Système d\'exploitation',
      value: 100,
      children: [
        {
          id: 'kernel',
          name: 'Noyau',
          value: 50,
          children: [
            { id: 'memory', name: 'Gestion mémoire', value: 20 },
            { id: 'process', name: 'Gestion processus', value: 15 },
            { id: 'io', name: 'Entrées/Sorties', value: 15 }
          ]
        },
        {
          id: 'shell',
          name: 'Interface utilisateur',
          value: 30,
          children: [
            { id: 'gui', name: 'Interface graphique', value: 20 },
            { id: 'cli', name: 'Ligne de commande', value: 10 }
          ]
        },
        {
          id: 'apps',
          name: 'Applications',
          value: 20,
          children: [
            { id: 'browser', name: 'Navigateur', value: 10 },
            { id: 'editor', name: 'Éditeur', value: 10 }
          ]
        }
      ]
    }
  ]
};

const COLORS = {
  server: '#e74c3c',
  database: '#f39c12',
  client: '#3498db',
  network: '#2ecc71',
  security: '#9b59b6',
  default: '#34495e'
};

export function DataVisualization({
  title = 'Visualisation Interactive',
  description = 'Explorez les données avec des graphiques interactifs',
  type,
  data,
  interactive = true
}: DataVisualizationProps) {
  const [isAnimated, setIsAnimated] = useState(false);
  const [selectedNode, setSelectedNode] = useState<DataPoint | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [layoutType, setLayoutType] = useState('force');
  const [isClient, setIsClient] = useState(false);
  const [d3Loaded, setD3Loaded] = useState(false);
  
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Chargement de D3 côté client
  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      import('d3').then((module) => {
        d3 = module;
        setD3Loaded(true);
      });
    }
  }, []);

  // Utiliser les données par défaut si aucune donnée n'est fournie
  const visualizationData = data.length > 0 ? data : SAMPLE_DATA[type] || [];

  const renderTreeVisualization = useCallback(() => {
    if (!svgRef.current || visualizationData.length === 0 || !d3Loaded || !d3) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 800;
    const height = 500;
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    // Créer la hiérarchie
    const root = d3.hierarchy(visualizationData[0]);
    
    // Créer le layout d'arbre
    const treeLayout = d3.tree<DataPoint>()
      .size([width - margin.left - margin.right, height - margin.top - margin.bottom]);

    treeLayout(root);

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Dessiner les liens
    g.selectAll('.link')
      .data(root.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('d', d3.linkVertical()
        .x(d => d.x)
        .y(d => d.y)
      )
      .style('fill', 'none')
      .style('stroke', '#ccc')
      .style('stroke-width', 2);

    // Dessiner les nœuds
    const nodes = g.selectAll('.node')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x},${d.y})`)
      .style('cursor', 'pointer');

    nodes.append('circle')
      .attr('r', d => Math.sqrt(d.data.value) * 2)
      .style('fill', d => COLORS[d.data.category as keyof typeof COLORS] || COLORS.default)
      .style('stroke', '#fff')
      .style('stroke-width', 2)
      .on('click', (event, d) => {
        setSelectedNode(d.data);
      })
      .on('mouseover', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', Math.sqrt(d.data.value) * 2.5);
      })
      .on('mouseout', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', Math.sqrt(d.data.value) * 2);
      });

    nodes.append('text')
      .attr('dy', '.35em')
      .attr('y', d => d.children ? -25 : 25)
      .style('text-anchor', 'middle')
      .style('font-size', '12px')
      .style('fill', '#2c3e50')
      .text(d => d.data.name);

    // Animation d'entrée
    if (isAnimated) {
      nodes.style('opacity', 0)
        .transition()
        .delay((d, i) => i * 100)
        .duration(500)
        .style('opacity', 1);
    }

  }, [visualizationData, isAnimated, d3Loaded]);

  const renderGraphVisualization = useCallback(() => {
    if (!svgRef.current || visualizationData.length === 0 || !d3Loaded || !d3) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 800;
    const height = 500;

    // Créer les liens basés sur la proximité des valeurs
    const links = [];
    for (let i = 0; i < visualizationData.length; i++) {
      for (let j = i + 1; j < visualizationData.length; j++) {
        const diff = Math.abs(visualizationData[i].value - visualizationData[j].value);
        if (diff < 20) {
          links.push({
            source: visualizationData[i].id,
            target: visualizationData[j].id,
            strength: 1 / (diff + 1)
          });
        }
      }
    }

    // Créer la simulation de force
    const simulation = d3.forceSimulation(visualizationData as any)
      .force('link', d3.forceLink(links).id((d: any) => d.id).strength(0.3))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(d => Math.sqrt((d as any).value) * 3));

    // Dessiner les liens
    const linkElements = svg.selectAll('.link')
      .data(links)
      .enter()
      .append('line')
      .attr('class', 'link')
      .style('stroke', '#999')
      .style('stroke-opacity', 0.6)
      .style('stroke-width', d => Math.sqrt(d.strength) * 5);

    // Dessiner les nœuds
    const nodeElements = svg.selectAll('.node')
      .data(visualizationData)
      .enter()
      .append('g')
      .attr('class', 'node')
      .style('cursor', 'pointer')
      .call(d3.drag<any, any>()
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on('drag', (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        }));

    nodeElements.append('circle')
      .attr('r', d => Math.sqrt(d.value) * 3)
      .style('fill', d => COLORS[d.category as keyof typeof COLORS] || COLORS.default)
      .style('stroke', '#fff')
      .style('stroke-width', 2)
      .on('click', (event, d) => {
        setSelectedNode(d);
      });

    nodeElements.append('text')
      .attr('dx', 0)
      .attr('dy', '.35em')
      .style('text-anchor', 'middle')
      .style('font-size', '10px')
      .style('fill', '#fff')
      .style('pointer-events', 'none')
      .text(d => d.name.substring(0, 8));

    // Mettre à jour les positions
    simulation.on('tick', () => {
      linkElements
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      nodeElements
        .attr('transform', d => `translate(${(d as any).x},${(d as any).y})`);
    });

  }, [visualizationData, d3Loaded]);

  const renderHierarchyVisualization = useCallback(() => {
    if (!svgRef.current || visualizationData.length === 0 || !d3Loaded || !d3) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 800;
    const height = 500;

    // Créer la hiérarchie
    const root = d3.hierarchy(visualizationData[0])
      .sum(d => d.value);

    // Créer le layout de pack (cercles emboîtés)
    const pack = d3.pack<DataPoint>()
      .size([width, height])
      .padding(3);

    pack(root);

    const nodes = svg.selectAll('.node')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x},${d.y})`)
      .style('cursor', 'pointer');

    nodes.append('circle')
      .attr('r', d => d.r)
      .style('fill', (d, i) => d3.schemeCategory10[i % 10])
      .style('fill-opacity', d => d.children ? 0.3 : 0.8)
      .style('stroke', '#fff')
      .style('stroke-width', 2)
      .on('click', (event, d) => {
        setSelectedNode(d.data);
      })
      .on('mouseover', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .style('fill-opacity', 1);
      })
      .on('mouseout', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .style('fill-opacity', d.children ? 0.3 : 0.8);
      });

    nodes.filter(d => !d.children || d.r > 20)
      .append('text')
      .attr('dy', '.35em')
      .style('text-anchor', 'middle')
      .style('font-size', d => Math.min(d.r / 3, 14) + 'px')
      .style('fill', '#2c3e50')
      .style('pointer-events', 'none')
      .text(d => d.data.name);

  }, [visualizationData, d3Loaded]);

  useEffect(() => {
    if (!d3Loaded) return;
    switch (type) {
      case 'tree':
        renderTreeVisualization();
        break;
      case 'graph':
      case 'network':
        renderGraphVisualization();
        break;
      case 'hierarchy':
        renderHierarchyVisualization();
        break;
      default:
        renderTreeVisualization();
    }
  }, [type, renderTreeVisualization, renderGraphVisualization, renderHierarchyVisualization, d3Loaded]);

  const resetVisualization = () => {
    setSelectedNode(null);
    setZoomLevel(1);
    // Redessiner la visualisation
    switch (type) {
      case 'tree':
        renderTreeVisualization();
        break;
      case 'graph':
      case 'network':
        renderGraphVisualization();
        break;
      case 'hierarchy':
        renderHierarchyVisualization();
        break;
    }
  };

  const toggleAnimation = () => {
    setIsAnimated(!isAnimated);
  };

  return (
    <div className="data-visualization">
      <style jsx>{`
        .data-visualization {
          margin: 1rem 0;
          border: 1px solid #393939;
          border-radius: 8px;
          overflow: hidden;
          background: #262626;
        }
        
        .visualization-header {
          background: #393939;
          padding: 1rem;
          border-bottom: 1px solid #525252;
        }
        
        .visualization-header h3 {
          margin: 0 0 0.5rem 0;
          color: #f4f4f4;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .visualization-header p {
          margin: 0;
          color: #c6c6c6;
          font-size: 0.875rem;
        }
        
        .visualization-controls {
          background: #525252;
          padding: 1rem;
          display: flex;
          gap: 1rem;
          align-items: center;
          flex-wrap: wrap;
          border-bottom: 1px solid #6f6f6f;
        }
        
        .visualization-canvas {
          background: #f4f4f4;
          height: 500px;
          position: relative;
          overflow: hidden;
        }
        
        .node-info {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 1rem;
          border-radius: 4px;
          font-size: 0.875rem;
          max-width: 250px;
        }
        
        .node-info h4 {
          margin: 0 0 0.5rem 0;
          color: #3498db;
        }
        
        .controls-group {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
      `}</style>
      
      <div className="visualization-header">
        <h3>
          <ChartBubble size={20} />
          {title}
        </h3>
        {description && <p>{description}</p>}
      </div>
      
      {interactive && (
        <div className="visualization-controls">
          <div className="controls-group">
            <Select
              value={layoutType}
              onChange={(e) => setLayoutType(e.target.value)}
              labelText=""
              hideLabel
            >
              <SelectItem value="force" text="Force dirigée" />
              <SelectItem value="tree" text="Arbre" />
              <SelectItem value="hierarchy" text="Hiérarchie" />
            </Select>
          </div>
          
          <div className="controls-group">
            <Button
              kind="primary"
              size="sm"
              renderIcon={isAnimated ? Pause : Play}
              onClick={toggleAnimation}
            >
              {isAnimated ? 'Arrêter' : 'Animer'}
            </Button>
            
            <Button
              kind="secondary"
              size="sm"
              renderIcon={Reset}
              onClick={resetVisualization}
            >
              Reset
            </Button>
          </div>
          
          <Toggle
            id="animation-toggle"
            labelText="Animation"
            toggled={isAnimated}
            onToggle={setIsAnimated}
          />
        </div>
      )}
      
      <div className="visualization-canvas" ref={containerRef}>
        {isClient && d3Loaded ? (
          <svg
            ref={svgRef}
            width="800"
            height="500"
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <div style={{ 
            width: '800px', 
            height: '500px', 
            backgroundColor: '#f4f4f4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            fontSize: '18px'
          }}>
            Chargement de la visualisation...
          </div>
        )}
        
        {selectedNode && (
          <div className="node-info">
            <h4>{selectedNode.name}</h4>
            <p><strong>Valeur:</strong> {selectedNode.value}</p>
            {selectedNode.category && (
              <p><strong>Catégorie:</strong> {selectedNode.category}</p>
            )}
            {selectedNode.children && (
              <p><strong>Enfants:</strong> {selectedNode.children.length}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}