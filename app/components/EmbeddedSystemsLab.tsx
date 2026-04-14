import { useState, useRef, useEffect, useCallback } from 'react';
import { Button, Select, SelectItem, Slider, Toggle, TextInput, TextArea } from '@carbon/react';
import { Play, Pause, Reset, Add, TrashCan, Settings, Chip, WifiOff, Wifi } from '@carbon/icons-react';

interface SensorReading {
  id: string;
  name: string;
  type: 'temperature' | 'humidity' | 'light' | 'motion' | 'sound' | 'pressure';
  value: number;
  unit: string;
  timestamp: number;
  active: boolean;
}

interface DeviceComponent {
  id: string;
  type: 'led' | 'buzzer' | 'motor' | 'display' | 'relay';
  name: string;
  state: boolean | number | string;
  controlled: boolean;
}

interface EmbeddedSystemsLabProps {
  title?: string;
  description?: string;
  initialProject?: 'basic' | 'weather-station' | 'security-system' | 'smart-home';
}

const SENSOR_CONFIGS = {
  temperature: { min: -10, max: 50, unit: '°C', icon: '🌡️' },
  humidity: { min: 0, max: 100, unit: '%', icon: '💧' },
  light: { min: 0, max: 1000, unit: 'lux', icon: '💡' },
  motion: { min: 0, max: 1, unit: '', icon: '🚶' },
  sound: { min: 0, max: 100, unit: 'dB', icon: '🔊' },
  pressure: { min: 980, max: 1050, unit: 'hPa', icon: '🌀' }
};

const PROJECTS = {
  basic: {
    name: 'Système de base',
    description: 'LED et capteur simple',
    sensors: [
      { id: 'temp1', name: 'Capteur température', type: 'temperature' as const, value: 22, active: true },
    ],
    components: [
      { id: 'led1', type: 'led' as const, name: 'LED status', state: false, controlled: true },
    ]
  },
  'weather-station': {
    name: 'Station météo',
    description: 'Capteurs environnementaux multiples',
    sensors: [
      { id: 'temp1', name: 'Température extérieure', type: 'temperature' as const, value: 18, active: true },
      { id: 'hum1', name: 'Humidité', type: 'humidity' as const, value: 65, active: true },
      { id: 'press1', name: 'Pression atmosphérique', type: 'pressure' as const, value: 1013, active: true },
      { id: 'light1', name: 'Luminosité', type: 'light' as const, value: 450, active: true },
    ],
    components: [
      { id: 'display1', type: 'display' as const, name: 'Écran LCD', state: 'Temp: 18°C Hum: 65%', controlled: false },
      { id: 'led1', type: 'led' as const, name: 'LED alerte', state: false, controlled: true },
    ]
  },
  'security-system': {
    name: 'Système de sécurité',
    description: 'Détection mouvement et alarme',
    sensors: [
      { id: 'motion1', name: 'Détecteur mouvement', type: 'motion' as const, value: 0, active: true },
      { id: 'sound1', name: 'Microphone', type: 'sound' as const, value: 35, active: true },
    ],
    components: [
      { id: 'buzzer1', type: 'buzzer' as const, name: 'Alarme sonore', state: false, controlled: true },
      { id: 'led1', type: 'led' as const, name: 'LED rouge', state: false, controlled: true },
      { id: 'relay1', type: 'relay' as const, name: 'Relais caméra', state: false, controlled: true },
    ]
  },
  'smart-home': {
    name: 'Maison connectée',
    description: 'IoT et contrôle automatisé',
    sensors: [
      { id: 'temp1', name: 'Température salon', type: 'temperature' as const, value: 21, active: true },
      { id: 'light1', name: 'Capteur lumière', type: 'light' as const, value: 200, active: true },
      { id: 'motion1', name: 'Présence salon', type: 'motion' as const, value: 0, active: true },
    ],
    components: [
      { id: 'led1', type: 'led' as const, name: 'Éclairage salon', state: false, controlled: true },
      { id: 'motor1', type: 'motor' as const, name: 'Moteur stores', state: 0, controlled: true },
      { id: 'display1', type: 'display' as const, name: 'Hub central', state: 'Système OK', controlled: false },
    ]
  }
};

export function EmbeddedSystemsLab({
  title = 'Laboratoire Virtuel - Systèmes Embarqués',
  description = 'Expérimentez avec des capteurs IoT et des microcontrôleurs simulés',
  initialProject = 'basic'
}: EmbeddedSystemsLabProps) {
  const [currentProject, setCurrentProject] = useState(initialProject);
  const [sensors, setSensors] = useState<SensorReading[]>(
    PROJECTS[initialProject].sensors.map(s => ({
      ...s,
      unit: SENSOR_CONFIGS[s.type].unit,
      timestamp: Date.now()
    }))
  );
  const [components, setComponents] = useState<DeviceComponent[]>(PROJECTS[initialProject].components);
  const [isRunning, setIsRunning] = useState(false);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [isConnected, setIsConnected] = useState(true);
  const [code, setCode] = useState('');
  const [console, setConsole] = useState<string[]>(['Système initialisé']);
  const [autoMode, setAutoMode] = useState(false);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Code d'exemple pour chaque projet
  const getProjectCode = useCallback((project: string) => {
    switch (project) {
      case 'weather-station':
        return `# Station météo automatisée
import time

def lire_capteurs():
    temp = capteur_temperature()
    humidite = capteur_humidite()
    pression = capteur_pression()
    lumiere = capteur_luminosite()
    
    # Affichage sur écran LCD
    afficher(f"T:{temp}°C H:{humidite}% P:{pression}hPa")
    
    # Alerte en cas de conditions extrêmes
    if temp > 35 or humidite > 90:
        allumer_led("rouge")
        print("⚠️ Alerte météo!")
    else:
        eteindre_led("rouge")
    
    return temp, humidite, pression, lumiere

# Boucle principale
while True:
    donnees = lire_capteurs()
    print(f"Données: {donnees}")
    time.sleep(5)`;
      
      case 'security-system':
        return `# Système de sécurité IoT
import time

alarme_activee = True

def detecter_intrusion():
    mouvement = capteur_mouvement()
    bruit = capteur_son()
    
    if alarme_activee and (mouvement or bruit > 60):
        # Déclencher l'alarme
        allumer_led("rouge")
        activer_buzzer()
        activer_relais("camera")
        
        print("🚨 INTRUSION DÉTECTÉE!")
        print(f"Mouvement: {mouvement}, Bruit: {bruit}dB")
        
        # Notification IoT
        envoyer_notification("Intrusion détectée à domicile")
        
        time.sleep(10)  # Alarme 10 secondes
        desactiver_alarme()

def desactiver_alarme():
    eteindre_led("rouge")
    arreter_buzzer()
    desactiver_relais("camera")

# Surveillance continue
while True:
    detecter_intrusion()
    time.sleep(1)`;
      
      case 'smart-home':
        return `# Maison connectée intelligente
import time

def gestion_automatique():
    temperature = capteur_temperature()
    luminosite = capteur_luminosite()
    presence = capteur_mouvement()
    
    # Gestion éclairage automatique
    if presence and luminosite < 300:
        allumer_led("salon")
        print("💡 Éclairage automatique activé")
    elif not presence:
        eteindre_led("salon")
    
    # Gestion stores selon luminosité
    if luminosite > 800:  # Très lumineux
        fermer_stores(80)  # 80% fermé
        print("🌞 Stores fermés - protection solaire")
    elif luminosite < 200:  # Sombre
        ouvrir_stores(100)  # Complètement ouvert
        print("🌙 Stores ouverts - maximiser lumière")
    
    # Affichage status
    status = f"T:{temperature}°C L:{luminosite}lux P:{presence}"
    afficher_hub(status)
    
    # Envoi données IoT cloud
    envoyer_donnees_cloud({
        "temperature": temperature,
        "luminosite": luminosite,
        "presence": presence,
        "timestamp": time.time()
    })

# Automatisation continue
while True:
    gestion_automatique()
    time.sleep(3)`;
      
      default:
        return `# Système embarqué de base
import time

def systeme_simple():
    temperature = capteur_temperature()
    
    # Logique simple: LED selon température
    if temperature > 25:
        allumer_led()
        print(f"🔴 Température élevée: {temperature}°C")
    else:
        eteindre_led()
        print(f"🟢 Température normale: {temperature}°C")

# Boucle principale
while True:
    systeme_simple()
    time.sleep(2)`;
    }
  }, []);

  // Changer de projet
  const changeProject = (newProject: string) => {
    setIsRunning(false);
    setCurrentProject(newProject as keyof typeof PROJECTS);
    
    const project = PROJECTS[newProject as keyof typeof PROJECTS];
    setSensors(project.sensors.map(s => ({
      ...s,
      unit: SENSOR_CONFIGS[s.type].unit,
      timestamp: Date.now()
    })));
    setComponents([...project.components]);
    setCode(getProjectCode(newProject));
    setConsole(['Projet changé: ' + project.name]);
  };

  // Simulation des capteurs
  const updateSensors = useCallback(() => {
    if (!isRunning || !isConnected) return;

    setSensors(prevSensors => 
      prevSensors.map(sensor => {
        if (!sensor.active) return sensor;
        
        const config = SENSOR_CONFIGS[sensor.type];
        let newValue = sensor.value;
        
        // Simulation de variations réalistes
        switch (sensor.type) {
          case 'temperature':
            newValue += (Math.random() - 0.5) * 2;
            break;
          case 'humidity':
            newValue += (Math.random() - 0.5) * 5;
            break;
          case 'light':
            newValue += (Math.random() - 0.5) * 50;
            break;
          case 'motion':
            newValue = Math.random() > 0.95 ? 1 : 0; // Motion sporadique
            break;
          case 'sound':
            newValue = 30 + Math.random() * 20 + (Math.random() > 0.9 ? 30 : 0);
            break;
          case 'pressure':
            newValue += (Math.random() - 0.5) * 2;
            break;
        }
        
        // Contraindre dans les limites
        newValue = Math.max(config.min, Math.min(config.max, newValue));
        
        return {
          ...sensor,
          value: Math.round(newValue * 10) / 10,
          timestamp: Date.now()
        };
      })
    );
  }, [isRunning, isConnected]);

  // Logique automatique selon le projet
  const executeAutomaticLogic = useCallback(() => {
    if (!autoMode || !isRunning) return;

    const temp = sensors.find(s => s.type === 'temperature');
    const light = sensors.find(s => s.type === 'light');
    const motion = sensors.find(s => s.type === 'motion');
    const sound = sensors.find(s => s.type === 'sound');

    setComponents(prevComponents => {
      return prevComponents.map(component => {
        let newState = component.state;
        
        switch (currentProject) {
          case 'weather-station':
            if (component.type === 'led' && temp) {
              newState = temp.value > 30;
              if (newState !== component.state) {
                setConsole(prev => [...prev.slice(-10), `⚠️ Alerte température: ${temp.value}°C`]);
              }
            }
            if (component.type === 'display' && temp) {
              newState = `T:${temp.value}°C H:${sensors.find(s => s.type === 'humidity')?.value || 0}%`;
            }
            break;
            
          case 'security-system':
            if (component.type === 'buzzer' && (motion?.value || (sound && sound.value > 70))) {
              newState = true;
              if (!component.state) {
                setConsole(prev => [...prev.slice(-10), '🚨 INTRUSION DÉTECTÉE!']);
              }
            } else if (component.type === 'buzzer') {
              newState = false;
            }
            
            if (component.type === 'led') {
              newState = (motion?.value === 1 || (sound && sound.value > 70)) ?? false;
            }
            break;
            
          case 'smart-home':
            if (component.type === 'led' && light && motion) {
              newState = motion.value === 1 && light.value < 300;
            }
            if (component.type === 'motor' && light) {
              newState = light.value > 800 ? 80 : light.value < 200 ? 0 : component.state;
            }
            if (component.type === 'display') {
              newState = `T:${temp?.value || 0}°C L:${light?.value || 0}lux`;
            }
            break;
        }
        
        return { ...component, state: newState };
      });
    });
  }, [autoMode, isRunning, sensors, currentProject]);

  // Timer de simulation
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        updateSensors();
        executeAutomaticLogic();
      }, 1000 / simulationSpeed);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, simulationSpeed, updateSensors, executeAutomaticLogic]);

  // Initialiser le code au changement de projet
  useEffect(() => {
    setCode(getProjectCode(currentProject));
  }, [currentProject, getProjectCode]);

  const toggleSimulation = () => {
    setIsRunning(!isRunning);
    setConsole(prev => [...prev.slice(-10), isRunning ? 'Simulation arrêtée' : 'Simulation démarrée']);
  };

  const resetSystem = () => {
    setIsRunning(false);
    changeProject(currentProject);
  };

  const toggleComponent = (id: string) => {
    setComponents(prev => prev.map(comp => 
      comp.id === id && comp.controlled 
        ? { ...comp, state: typeof comp.state === 'boolean' ? !comp.state : comp.state }
        : comp
    ));
  };

  const runCode = () => {
    setConsole(prev => [...prev.slice(-10), '> Exécution du code...', 'Code Python simulé exécuté']);
    setAutoMode(true);
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  return (
    <div className="embedded-lab">
      <style jsx>{`
        .embedded-lab {
          margin: 1rem 0;
          border: 1px solid #393939;
          border-radius: 8px;
          overflow: hidden;
          background: #262626;
        }
        
        .lab-header {
          background: #393939;
          padding: 1rem;
          border-bottom: 1px solid #525252;
        }
        
        .lab-header h3 {
          margin: 0 0 0.5rem 0;
          color: #f4f4f4;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .lab-header p {
          margin: 0;
          color: #c6c6c6;
          font-size: 0.875rem;
        }
        
        .lab-controls {
          background: #525252;
          padding: 1rem;
          display: flex;
          gap: 1rem;
          align-items: center;
          flex-wrap: wrap;
          border-bottom: 1px solid #6f6f6f;
        }
        
        .lab-content {
          display: grid;
          grid-template-columns: 1fr 350px;
          height: 700px;
        }
        
        .main-panel {
          background: #1e1e1e;
          padding: 1rem;
          display: flex;
          flex-direction: column;
        }
        
        .side-panel {
          background: #262626;
          border-left: 1px solid #525252;
          display: flex;
          flex-direction: column;
        }
        
        .device-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
        }
        
        .sensor-card, .component-card {
          background: #393939;
          border-radius: 8px;
          padding: 1rem;
          border: 2px solid transparent;
          transition: all 0.3s;
        }
        
        .sensor-card.active {
          border-color: #3498db;
          box-shadow: 0 0 10px rgba(52, 152, 219, 0.3);
        }
        
        .component-card.active {
          border-color: #2ecc71;
          box-shadow: 0 0 10px rgba(46, 204, 113, 0.3);
        }
        
        .sensor-value {
          font-size: 1.5rem;
          font-weight: bold;
          color: #3498db;
          margin: 0.5rem 0;
        }
        
        .component-state {
          font-size: 1.2rem;
          font-weight: bold;
          color: #2ecc71;
          margin: 0.5rem 0;
        }
        
        .code-editor {
          flex: 1;
          background: #1e1e1e;
          color: #f8f8f2;
          border: 1px solid #525252;
          border-radius: 4px;
          padding: 1rem;
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
          font-size: 14px;
          line-height: 1.5;
          resize: none;
          margin-bottom: 1rem;
        }
        
        .console {
          background: #1e1e1e;
          border: 1px solid #525252;
          border-radius: 4px;
          padding: 1rem;
          height: 150px;
          overflow-y: auto;
          font-family: monospace;
          font-size: 0.875rem;
          color: #2ecc71;
        }
        
        .console-line {
          margin-bottom: 0.25rem;
        }
        
        .status-bar {
          background: #393939;
          padding: 0.5rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.875rem;
          color: #f4f4f4;
        }
        
        .connection-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .controls-group {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        
        .panel-section {
          padding: 1rem;
          border-bottom: 1px solid #525252;
        }
        
        .panel-section h4 {
          margin: 0 0 1rem 0;
          color: #f4f4f4;
          font-size: 1rem;
        }
        
        .sensor-list, .component-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .device-item {
          background: #393939;
          padding: 0.75rem;
          border-radius: 4px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .device-info {
          flex: 1;
        }
        
        .device-name {
          font-weight: bold;
          color: #f4f4f4;
          font-size: 0.875rem;
        }
        
        .device-value {
          color: #c6c6c6;
          font-size: 0.75rem;
        }
        
        @media (max-width: 768px) {
          .lab-content {
            grid-template-columns: 1fr;
            grid-template-rows: 1fr auto;
          }
        }
      `}</style>
      
      <div className="lab-header">
        <h3>
          <Chip size={20} />
          {title}
        </h3>
        {description && <p>{description}</p>}
      </div>
      
      <div className="lab-controls">
        <div className="controls-group">
          <Select
            id="embedded-project-select"
            value={currentProject}
            onChange={(e) => changeProject(e.target.value)}
            labelText=""
            hideLabel
          >
            {Object.entries(PROJECTS).map(([key, project]) => (
              <SelectItem key={key} value={key} text={project.name} />
            ))}
          </Select>
        </div>
        
        <div className="controls-group">
          <Button
            kind="primary"
            size="sm"
            renderIcon={isRunning ? Pause : Play}
            onClick={toggleSimulation}
          >
            {isRunning ? 'Pause' : 'Démarrer'}
          </Button>
          
          <Button
            kind="secondary"
            size="sm"
            renderIcon={Reset}
            onClick={resetSystem}
          >
            Reset
          </Button>
          
          <Button
            kind="tertiary"
            size="sm"
            onClick={runCode}
          >
            Exécuter Code
          </Button>
        </div>
        
        <div className="controls-group">
          <span style={{ color: '#f4f4f4', fontSize: '0.875rem' }}>Vitesse:</span>
          <Slider
            value={simulationSpeed}
            onChange={({ value }) => setSimulationSpeed(value)}
            min={0.5}
            max={3}
            step={0.5}
            hideTextInput
          />
          <span style={{ color: '#f4f4f4', fontSize: '0.875rem' }}>{simulationSpeed}x</span>
        </div>
        
        <Toggle
          id="auto-mode"
          labelText="Mode auto"
          toggled={autoMode}
          onToggle={setAutoMode}
        />
        
        <Toggle
          id="connection"
          labelText="WiFi"
          toggled={isConnected}
          onToggle={setIsConnected}
        />
      </div>
      
      <div className="lab-content">
        <div className="main-panel">
          <h4 style={{ color: '#f4f4f4', marginBottom: '1rem' }}>
            Code Python - {PROJECTS[currentProject as keyof typeof PROJECTS].name}
          </h4>
          
          <textarea
            className="code-editor"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Écrivez votre code Python pour contrôler le système embarqué..."
          />
          
          <h4 style={{ color: '#f4f4f4', marginBottom: '0.5rem' }}>Console</h4>
          <div className="console">
            {console.map((line, index) => (
              <div key={index} className="console-line">{line}</div>
            ))}
          </div>
        </div>
        
        <div className="side-panel">
          <div className="panel-section">
            <h4>Capteurs</h4>
            <div className="sensor-list">
              {sensors.map((sensor) => (
                <div key={sensor.id} className={`device-item ${sensor.active ? 'active' : ''}`}>
                  <div className="device-info">
                    <div className="device-name">
                      {SENSOR_CONFIGS[sensor.type].icon} {sensor.name}
                    </div>
                    <div className="device-value">
                      {sensor.value}{sensor.unit}
                    </div>
                  </div>
                  <Toggle
                    id={`sensor-${sensor.id}`}
                    labelText=""
                    hideLabel
                    toggled={sensor.active}
                    onToggle={(checked) => {
                      setSensors(prev => prev.map(s => 
                        s.id === sensor.id ? { ...s, active: checked } : s
                      ));
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          
          <div className="panel-section">
            <h4>Composants</h4>
            <div className="component-list">
              {components.map((component) => (
                <div key={component.id} className={`device-item ${component.state ? 'active' : ''}`}>
                  <div className="device-info">
                    <div className="device-name">
                      {component.name}
                    </div>
                    <div className="device-value">
                      {typeof component.state === 'boolean' 
                        ? (component.state ? 'ON' : 'OFF')
                        : String(component.state)}
                    </div>
                  </div>
                  {component.controlled && typeof component.state === 'boolean' && (
                    <Toggle
                      id={`component-${component.id}`}
                      labelText=""
                      hideLabel
                      toggled={Boolean(component.state)}
                      onToggle={() => toggleComponent(component.id)}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="status-bar">
        <div className="connection-status">
          {isConnected ? <Wifi size={16} /> : <WifiOff size={16} />}
          <span>{isConnected ? 'Connecté' : 'Hors ligne'}</span>
        </div>
        <div>
          <span>{isRunning ? '▶️ En cours' : '⏸️ Arrêté'} | </span>
          <span>Capteurs: {sensors.filter(s => s.active).length}/{sensors.length} | </span>
          <span>Composants: {components.filter(c => c.state).length}/{components.length}</span>
        </div>
      </div>
    </div>
  );
}