import { useState, useRef, useEffect, useCallback } from 'react';
import { Button, Select, SelectItem, Slider, Toggle } from '@carbon/react';
import { Play, Pause, Reset, ChartBubble } from '@carbon/icons-react';
import { ArrowRight, ArrowLeft } from '@carbon/icons-react';

// Importation dynamique de D3 pour éviter les erreurs SSR
let d3: any = null;
if (typeof window !== 'undefined') {
  import('d3').then((module) => {
    d3 = module;
  });
}

interface AlgorithmStep {
  id: number;
  description: string;
  data: any[];
  highlight?: number[];
  compare?: number[];
  swap?: [number, number];
  message?: string;
}

interface AlgorithmVisualizationProps {
  title?: string;
  description?: string;
  algorithm: 'bubble-sort' | 'binary-search' | 'pathfinding' | 'neural-network';
  initialData?: number[];
  autoPlay?: boolean;
}

const ALGORITHMS = {
  'bubble-sort': {
    name: 'Tri à bulles',
    description: 'Algorithme de tri par comparaisons adjacentes',
    generate: (data: number[]) => {
      const steps: AlgorithmStep[] = [];
      const arr = [...data];
      let stepId = 0;
      
      steps.push({
        id: stepId++,
        description: 'État initial du tableau',
        data: [...arr],
        message: 'Commençons le tri à bulles'
      });

      const n = arr.length;
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          steps.push({
            id: stepId++,
            description: `Comparaison des éléments ${j} et ${j + 1}`,
            data: [...arr],
            compare: [j, j + 1],
            message: `Comparons ${arr[j]} et ${arr[j + 1]}`
          });

          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            steps.push({
              id: stepId++,
              description: `Échange des éléments ${j} et ${j + 1}`,
              data: [...arr],
              swap: [j, j + 1],
              message: `Échange: ${arr[j + 1]} ↔ ${arr[j]}`
            });
          }
        }
        
        steps.push({
          id: stepId++,
          description: `Élément ${arr[n - i - 1]} à sa position finale`,
          data: [...arr],
          highlight: [n - i - 1],
          message: `${arr[n - i - 1]} est maintenant à sa place`
        });
      }

      steps.push({
        id: stepId++,
        description: 'Tri terminé !',
        data: [...arr],
        highlight: Array.from({ length: n }, (_, i) => i),
        message: 'Le tableau est maintenant trié'
      });

      return steps;
    }
  },
  'binary-search': {
    name: 'Recherche binaire',
    description: 'Recherche efficace dans un tableau trié',
    generate: (data: number[], target: number = 7) => {
      const steps: AlgorithmStep[] = [];
      const arr = [...data].sort((a, b) => a - b);
      let stepId = 0;
      let left = 0;
      let right = arr.length - 1;

      steps.push({
        id: stepId++,
        description: `Recherche de ${target} dans le tableau trié`,
        data: [...arr],
        highlight: [left, right],
        message: `Cherchons ${target} entre les indices ${left} et ${right}`
      });

      while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        steps.push({
          id: stepId++,
          description: `Vérification de l'élément du milieu (index ${mid})`,
          data: [...arr],
          highlight: [mid],
          compare: [left, right],
          message: `Milieu: index ${mid}, valeur ${arr[mid]}`
        });

        if (arr[mid] === target) {
          steps.push({
            id: stepId++,
            description: `Élément trouvé à l'index ${mid} !`,
            data: [...arr],
            highlight: [mid],
            message: `Trouvé ! ${target} est à l'index ${mid}`
          });
          break;
        } else if (arr[mid] < target) {
          left = mid + 1;
          steps.push({
            id: stepId++,
            description: `${arr[mid]} < ${target}, recherche dans la partie droite`,
            data: [...arr],
            highlight: Array.from({ length: right - left + 1 }, (_, i) => i + left),
            message: `Nouvelle zone de recherche: indices ${left} à ${right}`
          });
        } else {
          right = mid - 1;
          steps.push({
            id: stepId++,
            description: `${arr[mid]} > ${target}, recherche dans la partie gauche`,
            data: [...arr],
            highlight: Array.from({ length: right - left + 1 }, (_, i) => i + left),
            message: `Nouvelle zone de recherche: indices ${left} à ${right}`
          });
        }
      }

      if (left > right) {
        steps.push({
          id: stepId++,
          description: 'Élément non trouvé',
          data: [...arr],
          message: `${target} n'est pas dans le tableau`
        });
      }

      return steps;
    }
  },
  'neural-network': {
    name: 'Réseau de neurones',
    description: 'Propagation avant dans un réseau simple',
    generate: (data: number[]) => {
      const steps: AlgorithmStep[] = [];
      let stepId = 0;
      
      // Structure simple: 3 entrées, 2 neurones cachés, 1 sortie
      const weights1 = [[0.5, 0.3], [0.8, 0.2], [0.1, 0.9]]; // 3x2
      const weights2 = [0.6, 0.4]; // 2x1
      const inputs = data.slice(0, 3);
      
      steps.push({
        id: stepId++,
        description: 'Entrées du réseau',
        data: inputs,
        message: `Entrées: [${inputs.join(', ')}]`
      });

      // Couche cachée
      const hidden = [];
      for (let j = 0; j < 2; j++) {
        let sum = 0;
        for (let i = 0; i < 3; i++) {
          sum += inputs[i] * weights1[i][j];
        }
        const activated = 1 / (1 + Math.exp(-sum)); // Sigmoid
        hidden.push(Number(activated.toFixed(3)));
      }

      steps.push({
        id: stepId++,
        description: 'Calcul de la couche cachée',
        data: hidden,
        message: `Neurones cachés: [${hidden.join(', ')}]`
      });

      // Sortie
      let output = 0;
      for (let j = 0; j < 2; j++) {
        output += hidden[j] * weights2[j];
      }
      output = 1 / (1 + Math.exp(-output)); // Sigmoid

      steps.push({
        id: stepId++,
        description: 'Calcul de la sortie',
        data: [Number(output.toFixed(3))],
        message: `Sortie finale: ${output.toFixed(3)}`
      });

      return steps;
    }
  }
};

export function AlgorithmVisualization({
  title,
  description,
  algorithm,
  initialData = [64, 34, 25, 12, 22, 11, 90],
  autoPlay = false
}: AlgorithmVisualizationProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [playSpeed, setPlaySpeed] = useState(1);
  const [steps, setSteps] = useState<AlgorithmStep[]>([]);
  const [data, setData] = useState(initialData);
  const [isClient, setIsClient] = useState(false);
  const [d3Loaded, setD3Loaded] = useState(false);
  
  const svgRef = useRef<SVGSVGElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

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

  const algorithmConfig = ALGORITHMS[algorithm];

  // Générer les étapes de l'algorithme
  useEffect(() => {
    const generatedSteps = algorithmConfig.generate(data);
    setSteps(generatedSteps);
    setCurrentStep(0);
  }, [algorithm, data, algorithmConfig]);

  // Lecture automatique
  useEffect(() => {
    if (isPlaying && steps.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / playSpeed);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, playSpeed, steps.length]);

  // Rendu de la visualisation
  const renderVisualization = useCallback(() => {
    if (!svgRef.current || steps.length === 0 || !d3Loaded || !d3) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 800;
    const height = 300;
    const margin = { top: 50, right: 50, bottom: 50, left: 50 };

    const step = steps[currentStep];
    const values = step.data;

    if (algorithm === 'neural-network') {
      renderNeuralNetwork(svg, width, height, step);
    } else {
      renderArrayVisualization(svg, width, height, margin, step);
    }
  }, [currentStep, steps, algorithm, d3Loaded]);

  const renderArrayVisualization = (svg: any, width: number, height: number, margin: any, step: AlgorithmStep) => {
    if (!d3) return;
    const values = step.data;
    const maxValue = Math.max(...values);
    const barWidth = (width - margin.left - margin.right) / values.length;
    const barHeight = height - margin.top - margin.bottom;

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Barres
    const bars = g.selectAll('.bar')
      .data(values)
      .enter()
      .append('g')
      .attr('class', 'bar')
      .attr('transform', (d: any, i: number) => `translate(${i * barWidth},0)`);

    bars.append('rect')
      .attr('width', barWidth - 2)
      .attr('height', (d: number) => (d / maxValue) * barHeight)
      .attr('y', (d: number) => barHeight - (d / maxValue) * barHeight)
      .style('fill', (d: any, i: number) => {
        if (step.highlight?.includes(i)) return '#2ecc71';
        if (step.compare?.includes(i)) return '#f39c12';
        if (step.swap?.includes(i)) return '#e74c3c';
        return '#3498db';
      })
      .style('stroke', '#fff')
      .style('stroke-width', 1);

    bars.append('text')
      .attr('x', barWidth / 2)
      .attr('y', (d: number) => barHeight - (d / maxValue) * barHeight - 5)
      .attr('text-anchor', 'middle')
      .style('font-size', '12px')
      .style('fill', '#2c3e50')
      .text((d: number) => d);

    // Index
    bars.append('text')
      .attr('x', barWidth / 2)
      .attr('y', barHeight + 20)
      .attr('text-anchor', 'middle')
      .style('font-size', '10px')
      .style('fill', '#7f8c8d')
      .text((d: any, i: number) => i);
  };

  const renderNeuralNetwork = (svg: any, width: number, height: number, step: AlgorithmStep) => {
    if (!d3) return;
    const layers = [
      { x: 100, nodes: 3, label: 'Entrées' },
      { x: 400, nodes: 2, label: 'Cachée' },
      { x: 700, nodes: 1, label: 'Sortie' }
    ];

    // Dessiner les connexions
    for (let l = 0; l < layers.length - 1; l++) {
      const currentLayer = layers[l];
      const nextLayer = layers[l + 1];

      for (let i = 0; i < currentLayer.nodes; i++) {
        for (let j = 0; j < nextLayer.nodes; j++) {
          const y1 = (height / (currentLayer.nodes + 1)) * (i + 1);
          const y2 = (height / (nextLayer.nodes + 1)) * (j + 1);

          svg.append('line')
            .attr('x1', currentLayer.x + 20)
            .attr('y1', y1)
            .attr('x2', nextLayer.x - 20)
            .attr('y2', y2)
            .style('stroke', '#bdc3c7')
            .style('stroke-width', 1);
        }
      }
    }

    // Dessiner les neurones
    layers.forEach((layer, layerIndex) => {
      for (let i = 0; i < layer.nodes; i++) {
        const y = (height / (layer.nodes + 1)) * (i + 1);
        
        svg.append('circle')
          .attr('cx', layer.x)
          .attr('cy', y)
          .attr('r', 20)
          .style('fill', layerIndex === 0 ? '#3498db' : layerIndex === 1 ? '#f39c12' : '#2ecc71')
          .style('stroke', '#fff')
          .style('stroke-width', 2);

        // Valeur du neurone
        if (step.data[i] !== undefined) {
          svg.append('text')
            .attr('x', layer.x)
            .attr('y', y + 5)
            .attr('text-anchor', 'middle')
            .style('font-size', '10px')
            .style('fill', '#fff')
            .text(layerIndex === 0 && step.data[i] ? step.data[i].toFixed(1) : 
                  layerIndex === 1 && currentStep > 1 ? step.data[i % step.data.length]?.toFixed(2) : 
                  layerIndex === 2 && currentStep > 2 ? step.data[0]?.toFixed(3) : '');
        }
      }

      // Label de couche
      svg.append('text')
        .attr('x', layer.x)
        .attr('y', 30)
        .attr('text-anchor', 'middle')
        .style('font-size', '14px')
        .style('fill', '#2c3e50')
        .style('font-weight', 'bold')
        .text(layer.label);
    });
  };

  useEffect(() => {
    if (d3Loaded) {
      renderVisualization();
    }
  }, [renderVisualization, d3Loaded]);

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const stepForward = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const stepBackward = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetVisualization = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="algorithm-visualization">
      <style jsx>{`
        .algorithm-visualization {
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
          height: 350px;
          position: relative;
        }
        
        .step-info {
          background: #393939;
          padding: 1rem;
          color: #f4f4f4;
          border-top: 1px solid #525252;
        }
        
        .step-progress {
          background: #525252;
          height: 4px;
          border-radius: 2px;
          margin: 0.5rem 0;
        }
        
        .step-progress-bar {
          background: #3498db;
          height: 100%;
          border-radius: 2px;
          transition: width 0.3s ease;
        }
        
        .controls-group {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        
        .speed-control {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          min-width: 150px;
        }
      `}</style>
      
      <div className="visualization-header">
        <h3>
          <ChartBubble size={20} />
          {title || algorithmConfig.name}
        </h3>
        <p>{description || algorithmConfig.description}</p>
      </div>
      
      <div className="visualization-controls">
        <div className="controls-group">
          <Button
            kind="secondary"
            size="sm"
            renderIcon={ArrowLeft}
            onClick={stepBackward}
            disabled={currentStep === 0}
          >
            Précédent
          </Button>
          
          <Button
            kind="primary"
            size="sm"
            renderIcon={isPlaying ? Pause : Play}
            onClick={togglePlayback}
            disabled={currentStep >= steps.length - 1}
          >
            {isPlaying ? 'Pause' : 'Jouer'}
          </Button>
          
          <Button
            kind="secondary"
            size="sm"
            renderIcon={ArrowRight}
            onClick={stepForward}
            disabled={currentStep >= steps.length - 1}
          >
            Suivant
          </Button>
          
          <Button
            kind="tertiary"
            size="sm"
            renderIcon={Reset}
            onClick={resetVisualization}
          >
            Reset
          </Button>
        </div>
        
        <div className="speed-control">
          <span style={{ color: '#f4f4f4', fontSize: '0.875rem' }}>Vitesse:</span>
          <Slider
            value={playSpeed}
            onChange={({ value }) => setPlaySpeed(value)}
            min={0.5}
            max={3}
            step={0.5}
            hideTextInput
          />
          <span style={{ color: '#f4f4f4', fontSize: '0.875rem' }}>{playSpeed}x</span>
        </div>
      </div>
      
      <div className="visualization-canvas">
        {isClient && d3Loaded ? (
          <svg
            ref={svgRef}
            width="800"
            height="350"
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <div style={{ 
            width: '800px', 
            height: '350px', 
            backgroundColor: '#f4f4f4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            fontSize: '18px'
          }}>
            Chargement de la visualisation d'algorithme...
          </div>
        )}
      </div>
      
      {currentStepData && (
        <div className="step-info">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <strong>Étape {currentStep + 1} / {steps.length}</strong>
            <span style={{ fontSize: '0.875rem', color: '#c6c6c6' }}>
              {currentStepData.description}
            </span>
          </div>
          
          <div className="step-progress">
            <div 
              className="step-progress-bar"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          
          {currentStepData.message && (
            <p style={{ margin: '0.5rem 0 0 0', fontStyle: 'italic', color: '#3498db' }}>
              {currentStepData.message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}