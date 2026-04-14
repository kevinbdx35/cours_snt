import type { Module } from '../types/snt';
import { YOUTUBE_URLS } from './youtube-urls';

export const localisationModule: Module = {
  id: 'localisation',
  title: 'Localisation, cartographie et mobilité',
  description: 'GPS, géolocalisation, cartographie numérique et applications de mobilité',
  objectives: [
    'Comprendre le fonctionnement du système GPS et des systèmes de navigation',
    'Découvrir l\'évolution de la cartographie vers le numérique',
    'Analyser les enjeux de la géolocalisation et de la vie privée',
    'Explorer les applications de mobilité et leurs algorithmes',
    'Appréhender les défis des villes intelligentes et du transport connecté'
  ],
  sections: [
    {
      id: 'introduction',
      title: 'Histoire et principes de la localisation',
      type: 'text',
      content: `## De la navigation ancestrale aux satellites : 5000 ans d'évolution

### L'aventure humaine de la localisation

#### Navigation préhistorique et antique (3000 av. J.-C. - 500 ap. J.-C.)

**Première révolution : L'observation céleste**
- **3000 av. J.-C.** : Navigateurs phéniciens utilisent l'étoile Polaire
- **Gnomon égyptien** : Premier instrument de navigation solaire
- **Astrolabe grec (150 av. J.-C.)** : Mesure de la hauteur des astres

**Navigation polynésienne (1000 av. J.-C. - 1000 ap. J.-C.)**
Exploit extraordinaire : colonisation du Pacifique sur 10 000 km sans instruments !
- **Lecture des vagues** : Réflexion sur les îles, courants marins
- **Vol des oiseaux** : Direction et distance des terres
- **Cartes en bâtons** : Représentation 3D des courants (îles Marshall)
- **Navigation mentale** : Transmission orale des routes sur 40 générations

#### Moyen Âge : L'essor des instruments (500-1500)

**Révolution de la boussole (XIe siècle)**
- **Chine** : Première boussole magnétique (1040)
- **Europe** : Adoption par les marins italiens (1200)
- **Innovation** : Rose des vents à 32 directions
- **Limites** : Déclinaison magnétique non comprise (erreurs de 20°)

**Portulans et cartographie marine**
- **Carte de Pise (1275)** : Premier portulan méditerranéen précis
- **École de cartographie de Majorque** : Atlas catalan (1375)
- **Innovation** : Lignes de rhumb pour navigation à cap constant

#### Renaissance : L'âge des découvertes (1400-1600)

**Révolution des instruments de mesure**
- **Astrolabe marin (1481)** : Mesure de latitude par hauteur du soleil
- **Quadrant de Davis (1594)** : Observation sans éblouissement
- **Loch à hélice** : Mesure de vitesse du navire

**Problème crucial : La longitude**
- **Latitude** : Facile à mesurer (hauteur du soleil/étoiles)
- **Longitude** : Impossible sans horloge précise
- **Conséquences** : Naufrages, pertes économiques massives

**Exemples de catastrophes :**
- **1707** : Désastre naval des Sorlingues (2000 morts, amiral Cloudesley Shovell)
- **Cause** : Erreur de longitude de 200 km
- **Réaction** : Longitude Act britannique (1714) - 20 000 livres de récompense

#### Révolution horlogère : John Harrison (1714-1773)

**Le défi scientifique du siècle**
- **Problème** : Horloges à pendule inutiles en mer (tangage)
- **Solution** : Chronomètre marin de Harrison
- **H4 (1761)** : Précision de 5 secondes après 5 mois de voyage
- **Impact** : Erreur de longitude réduite à 1,8 km

**Conséquences historiques :**
- **Suprématie navale britannique** : Navigation précise = contrôle des mers
- **Exploration polaire** : Cook, Bougainville naviguent avec précision
- **Commerce mondial** : Routes commerciales optimisées

#### Ère industrielle : Modernisation (1800-1950)

**Innovations technologiques**
- **Sextant (1731, perfectionné 1850)** : Précision angulaire de 10 secondes d'arc
- **Chronométrie** : Chronomètres de marine industrialisés
- **Cartographie moderne** : Triangulation géodésique, projections Mercator

**Premières aides électroniques**
- **Radio-navigation (1920s)** : Radiophares, radiogoniométrie
- **LORAN (1940s)** : Long Range Navigation, précision 500m
- **Radar (1940s)** : Détection obstacles, cartographie en temps réel

### GPS : La révolution satellitaire (1973-aujourd'hui)

#### Genèse militaire et stratégique

**Contexte de Guerre Froide**
- **Spoutnik (1957)** : URSS démontre la maîtrise spatiale
- **Réaction américaine** : Programme spatial et military
- **Transit Navy (1960)** : Premier système de navigation satellitaire (sous-marins nucléaires)

**Projet GPS - NAVSTAR**
- **1973** : Lancement officiel par l'US Air Force
- **Budget initial** : 12 milliards de dollars (38 milliards actuels)
- **Objectif militaire** : Guidance précise des missiles Tomahawk
- **Innovation** : 24 satellites pour couverture mondiale permanente

**Ouverture civile forcée (1983)**
- **Incident Korean Air 007** : Boeing 747 civil abattu par URSS (269 morts)
- **Cause** : Erreur de navigation (déviation de 600 km)
- **Décision Reagan** : GPS ouvert au civil pour sécurité aérienne
- **Compromise** : Selective Availability (dégradation volontaire)

#### Architecture technique révolutionnaire

**Segment spatial : La constellation parfaite**
- **31 satellites opérationnels** (+ 2-3 en réserve active)
- **Orbite MEO** : 20 200 km d'altitude (zone Van Allen évitée)
- **Période sidérale** : 11h 58min (synchronisation terrestre)
- **6 plans orbitaux** : Inclinaison 55°, 4-6 satellites/plan

**Contraintes orbitales exceptionnelles :**
- **Vitesse orbitale** : 14 000 km/h (3,9 km/s)
- **Relativity effects** : Dilatation temporelle de 38 μs/jour
- **Correction Einstein** : Sans relativité → erreur 10 km/jour !

**Segment de contrôle : Précision diabolique**
- **Station de contrôle maître** : Schriever Air Force Base (Colorado)
- **12 stations de surveillance** : Monitoring 24h/24 mondial
- **Corrections en temps réel** : Orbites, horloges atomiques
- **Prédiction** : Éphémérides précises à 1 mètre près

**Segment utilisateur : Démocratisation**
- **Récepteurs GPS** : De 100 000$ (1980) à 50€ (2024)
- **5 milliards d'appareils** GPS actifs en 2024
- **Applications** : Navigation, agriculture, géodésie, finance

#### Principe mathématique : Trilatération spatiale

**Mesure temporelle ultra-précise**
1. **Signal satellite** : Code pseudo-aléatoire + timestamp précis
2. **Récepteur** : Mesure temps de vol (vitesse lumière = 299 792 458 m/s)
3. **Distance** : d = c × Δt (précision nanoseconde = 30 cm)

**Géométrie de la localisation**
- **1 satellite** : Position sur sphère (rayon = distance mesurée)
- **2 satellites** : Intersection = cercle
- **3 satellites** : Intersection = 2 points (Terre/espace)
- **4 satellites** : Résolution ambiguïté + correction horloge récepteur

**Défis techniques résolus**
- **Synchronisation** : Horloges atomiques césium (10⁻¹³ seconde)
- **Relativité** : Correction temps propre satellites
- **Ionosphère** : Retard signal corrigé par double fréquence
- **Masquage** : Algorithmes de sélection satellites optimaux

#### Évolution et performance

**Amélioration continue (1995-2024)**
- **2000** : Suppression SA → précision civile 3-5 mètres
- **2005** : GPS IIF → signaux civils supplémentaires
- **2018** : GPS III → précision 1-3 mètres, anti-brouillage
- **2024** : 31 satellites actifs (robustesse maximale)

**Systèmes concurrents et complémentaires**
- **GLONASS** (Russie, 1995) : 24 satellites, précision similaire
- **Galileo** (Europe, 2016) : 24 satellites, indépendance stratégique
- **BeiDou** (Chine, 2020) : 35 satellites, couverture renforcée Asie
- **GNSS** : Global Navigation + tous systèmes → précision <1 mètre

### Applications révolutionnaires modernes

#### Transport et mobilité intelligente
- **Navigation automobile** : 95% véhicules équipés (2024)
- **Optimisation trafic** : Google Maps analyse 1 milliard de trajets/jour
- **Véhicules autonomes** : GPS + LIDAR + caméras pour précision centimétrique
- **Logistique** : Traçabilité temps réel (Amazon, DHL)

#### Agriculture de précision
- **Tracteurs autonomes** : Précision RTK centimétrique
- **Épandage variable** : Optimisation engrais/pesticides par zone
- **ROI** : +15% rendement, -20% intrants (John Deere, 2023)

#### Sciences et géodésie
- **Tectonique des plaques** : Mesure déplacements millimétriques
- **Séismes** : Détection précurseurs par déformation GPS
- **Climat** : Mesure vapeur d'eau atmosphérique
- **Météorologie** : Amélioration prévisions (+20% précision)

#### Synchronisation temporelle critique
- **Réseaux télécoms** : 4G/5G nécessitent synchronisation nanoseconde
- **Finance** : Horodatage transactions haute fréquence
- **Réseaux électriques** : Synchronisation phases alternatives
- **Internet** : Serveurs NTP alimentés par GPS

**Segment de contrôle :**
- **Station de contrôle maître** : Colorado Springs (États-Unis)
- **Stations de surveillance** : Hawaii, Ascension, Diego Garcia, Kwajalein, Cap Canaveral
- **Stations de commande** : Ascension, Diego Garcia, Kwajalein

**Segment utilisateur :**
- **Récepteurs GPS** : Smartphones, voitures, montres connectées
- **Applications** : Navigation, géolocalisation, cartographie

#### Principe de trilatération

**Concept de base :**
Le GPS fonctionne sur le principe de **trilatération** : déterminer une position en mesurant les distances à plusieurs points de référence connus.

**Étapes du calcul :**

1. **Réception des signaux** : Le récepteur capte les signaux d'au moins 4 satellites
2. **Calcul des distances** : Temps de trajet × Vitesse de la lumière
3. **Intersection des sphères** : Chaque satellite définit une sphère de positions possibles
4. **Position finale** : Intersection des sphères = position unique

**Exemple simplifié en 2D :**
\`\`\`
Satellite A à 20 000 km → Cercle de rayon 20 000 km
Satellite B à 22 000 km → Cercle de rayon 22 000 km  
Satellite C à 21 000 km → Cercle de rayon 21 000 km

Intersection des 3 cercles = Position du récepteur
\`\`\`

**Pourquoi 4 satellites minimum ?**
- **3 satellites** : Position 3D (latitude, longitude, altitude)
- **4ème satellite** : Correction de l'horloge du récepteur (synchronisation)

#### Calculs de distance par temps de vol

**Signal GPS :**
- **Fréquences** : L1 (1575,42 MHz), L2 (1227,60 MHz), L5 (1176,45 MHz)
- **Vitesse** : 299 792 458 m/s (vitesse de la lumière)
- **Information transmise** : Heure d'émission, position du satellite, corrections

**Calcul de distance :**
\`\`\`
Distance = (Temps de réception - Temps d'émission) × Vitesse de la lumière

Exemple :
Temps de trajet = 0,067 seconde
Distance = 0,067 × 299 792 458 = 20 086 375 mètres ≈ 20 086 km
\`\`\`

**Défis de précision :**
- **Précision d'horloge requise** : 1 nanoseconde d'erreur = 30 cm d'imprécision
- **Horloges atomiques** : Dans les satellites (césium, rubidium)
- **Corrections relativistes** : Théorie de la relativité d'Einstein

### Systèmes de positionnement concurrents

#### GLONASS (Russie)

**Caractéristiques :**
- **Développement** : Années 1970, opérationnel depuis 1996
- **Satellites** : 24 satellites actifs + réserves
- **Orbite** : 19 100 km d'altitude
- **Couverture** : Particulièrement efficace aux hautes latitudes

**Avantages :**
- Complémentaire au GPS
- Meilleure précision en Russie et zones polaires
- Moins sensible aux interférences

#### Galileo (Union Européenne)

**Développement :**
- **Lancement** : 2011, pleinement opérationnel en 2020
- **Investissement** : 10 milliards d'euros
- **Satellites** : 30 satellites (24 opérationnels + 6 de réserve)

**Innovations :**
- **Précision** : 1 mètre (vs 3-5m GPS civil)
- **Service d'intégrité** : Alerte en cas de dysfonctionnement en 6 secondes
- **Autonomie européenne** : Indépendance stratégique
- **Services commerciaux** : Haute précision centimétrique

#### BeiDou (Chine)

**Évolution :**
- **BeiDou-1** (2000) : Couverture Chine uniquement
- **BeiDou-2** (2012) : Couverture Asie-Pacifique  
- **BeiDou-3** (2020) : Couverture mondiale

**Spécificités :**
- **35 satellites** : Plus grande constellation
- **Services bidirectionnels** : Possibilité d'envoyer des messages
- **Précision** : 2,5 mètres en global, 10 cm en Chine

#### Comparaison des systèmes

| Système | Pays | Satellites | Précision | Statut |
|---------|------|------------|-----------|--------|
| **GPS** | États-Unis | 31 | 3-5 mètres | Opérationnel |
| **GLONASS** | Russie | 24 | 3-7 mètres | Opérationnel |
| **Galileo** | UE | 30 | 1 mètre | Opérationnel |
| **BeiDou** | Chine | 35 | 2,5 mètres | Opérationnel |

### Amélioration de la précision

#### DGPS (Differential GPS)

**Principe :**
- **Station de référence** : Position connue avec précision
- **Correction des erreurs** : Mesure de l'écart GPS et diffusion des corrections
- **Récepteurs DGPS** : Appliquent les corrections en temps réel

**Précision :** 1-3 mètres → 10-50 centimètres

#### RTK (Real Time Kinematic)

**Technique avancée :**
- **Phase des ondes** : Mesure des ondes porteuses, pas seulement du code
- **Station de base** : À moins de 10-20 km
- **Liaison temps réel** : Radio, internet, téléphone

**Précision :** Centimétrique (1-2 cm)

**Applications :**
- Agriculture de précision
- Topographie professionnelle
- Véhicules autonomes

#### PPP (Precise Point Positioning)

**Corrections par satellite :**
- **Services commerciaux** : Trimble, Leica, John Deere
- **Corrections globales** : Pas besoin de station de base locale
- **Convergence** : 15-30 minutes pour atteindre la précision centimétrique

### Sources d'erreur et limitations

#### Erreurs atmosphériques

**Ionosphère (50-1000 km d'altitude) :**
- **Cause** : Particules chargées ralentissent le signal GPS
- **Variation** : Selon activité solaire, heure, saison
- **Correction** : Modèles ionosphériques, double fréquence

**Troposphère (0-15 km d'altitude) :**
- **Cause** : Vapeur d'eau et variations de densité
- **Effet** : Retard du signal de 2-3 mètres
- **Correction** : Modèles météorologiques

#### Erreurs géométriques

**Effet de masquage :**
- **Obstacles** : Bâtiments, montagnes, végétation dense
- **Solutions** : Antennes plus sensibles, A-GPS

**Multitrajets :**
- **Cause** : Réflexions sur surfaces (bâtiments, eau)
- **Effet** : Signaux multiples créent des interférences
- **Mitigation** : Antennes directionnelles, filtrage

#### Erreurs d'horloge et orbite

**Dérive des horloges :**
- **Horloges atomiques** : Dérive de 1 ns/jour
- **Correction** : Mise à jour quotidienne depuis stations de contrôle

**Erreurs orbitales :**
- **Perturbations** : Gravité lunaire/solaire, pression de radiation
- **Prédiction** : Éphémérides diffusées aux utilisateurs
- **Précision** : Quelques mètres sur position satellite
      `,
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800',
      imageSource: 'Photo par NASA sur Unsplash',
      video: {
        url: YOUTUBE_URLS.LOCALISATION_GPS,
        title: 'Comment fonctionne le GPS ?',
        channel: 'C\'est pas sorcier',
        duration: '26:18',
        description: 'Émission française culte qui explique le fonctionnement du GPS : satellites, triangulation, précision. Jamy et Fred rendent la technologie GPS accessible à tous.'
      }
    },
    {
      id: 'cartographie-numerique',
      title: 'Cartographie numérique et SIG',
      type: 'text',
      content: `## Evolution de la cartographie vers le numérique

### Transformation de la cartographie traditionnelle

#### Cartographie papier : limites et contraintes

**Limitations techniques :**
- **Échelle fixe** : Impossible de zoomer ou dézoomer
- **Mise à jour** : Processus long et coûteux (réimpression)
- **Stockage** : Encombrement physique important
- **Recherche** : Pas d'index numérique, recherche manuelle
- **Personnalisation** : Impossible d'adapter aux besoins spécifiques

**Processus de création traditionnel :**
1. **Relevés terrain** : Topographes avec instruments optiques
2. **Dessin manuel** : Cartographes sur table à dessin
3. **Photogravure** : Préparation des plaques d'impression
4. **Impression** : Tirages en série limitée
5. **Distribution** : Réseau physique de vente

#### Révolution numérique de la cartographie

**Années 1980-1990 : Naissance des SIG**
- **SIG** : Systèmes d'Information Géographique
- **Pionnier** : ESRI avec ArcInfo (1982)
- **Principe** : Associer données géographiques et attributaires

**Composants d'un SIG :**
\`\`\`
Données géographiques (où ?) + Données attributaires (quoi ?) = Information géographique
\`\`\`

**Exemple concret :**
\`\`\`
Géographie : Polygone représentant une commune
Attributs : {
  "nom": "Paris",
  "population": 2175601,
  "superficie": 105.4,
  "code_postal": ["75001", "75002", ..., "75020"],
  "maire": "Anne Hidalgo",
  "budget": 9800000000
}
\`\`\`

### Types de données géographiques

#### Données vectorielles

**Points :**
- **Définition** : Coordonnées X,Y (et Z si 3D)
- **Exemples** : Restaurants, monuments, arrêts de bus
- **Format** : \`POINT(2.3522 48.8566)\` (Longitude Latitude)

**Lignes (polylignes) :**
- **Définition** : Succession de points connectés
- **Exemples** : Rues, rivières, frontières, lignes de métro
- **Format** : \`LINESTRING(2.3522 48.8566, 2.3550 48.8580)\`

**Polygones :**
- **Définition** : Surfaces fermées délimitées par des lignes
- **Exemples** : Bâtiments, parcelles, lacs, communes
- **Format** : \`POLYGON((2.3522 48.8566, 2.3550 48.8580, 2.3540 48.8590, 2.3522 48.8566))\`

#### Données raster (matricielles)

**Principe :**
- **Grille de pixels** : Chaque pixel contient une valeur
- **Résolution** : Taille d'un pixel en mètres
- **Applications** : Images satellite, modèles d'altitude, cartes de densité

**Exemples :**
- **Photos aériennes** : 10 cm/pixel (très haute résolution)
- **Images Landsat** : 30 mètres/pixel
- **Données météo** : 1 km/pixel
- **Modèle numérique d'altitude** : Variable selon source

#### Données 3D et temporelles

**Nuages de points LiDAR :**
- **Technologie** : Laser pulsé depuis avion ou drone
- **Précision** : Quelques centimètres
- **Applications** : Modélisation 3D urbaine, forêts

**Données temporelles :**
- **Évolution dans le temps** : Croissance urbaine, déforestation
- **Animation** : Visualisation des changements
- **Prédiction** : Modèles d'évolution future

### Systèmes de coordonnées et projections

#### Problème de la représentation terrestre

**La Terre n'est pas ronde :**
- **Géoïde** : Forme réelle complexe de la Terre
- **Ellipsoïde** : Approximation mathématique
- **Problème** : Impossible de représenter une surface courbe sur un plan sans déformation

#### Principales projections cartographiques

**Projection Mercator :**
- **Avantage** : Préserve les angles (conforme)
- **Inconvénient** : Déforme les surfaces (Groenland semble plus grand que l'Afrique)
- **Usage** : Navigation maritime, Google Maps

**Projection Lambert 93 (France) :**
- **Type** : Conique conforme
- **Avantage** : Précise pour la métropole française
- **Distorsion** : Minimale sur le territoire français
- **Usage** : Cartographie officielle française

**Projection UTM (Universal Transverse Mercator) :**
- **Principe** : 60 fuseaux de 6° de longitude
- **France métropolitaine** : Fuseaux 31N et 32N
- **Avantage** : Précision métrique à l'échelle régionale

#### Systèmes géodésiques de référence

**WGS84 (World Geodetic System 1984) :**
- **Standard international** : GPS, web mapping
- **Ellipsoïde** : WGS84
- **Usage** : Coordonnées GPS, OpenStreetMap, Google

**RGF93 (Réseau Géodésique Français 1993) :**
- **Standard français** : Compatible européen ETRS89
- **Projection associée** : Lambert 93
- **Précision** : Centimétrique sur la France

**Transformation entre systèmes :**
\`\`\`javascript
// Exemple de transformation WGS84 → Lambert 93
function wgs84ToLambert93(longitude, latitude) {
  // Transformation complexe par formules mathématiques
  // ou utilisation de bibliothèques (proj4js)
  return {x: x_lambert, y: y_lambert};
}
\`\`\`

### Formats de données géographiques

#### Shapefile (ESRI)

**Structure :**
- **Fichier .shp** : Géométries
- **Fichier .dbf** : Attributs (base de données)
- **Fichier .shx** : Index spatial
- **Fichier .prj** : Système de coordonnées

**Avantages :**
- Standard de facto
- Support universel
- Performances correctes

**Inconvénients :**
- Limitation 2 Go par fichier
- Pas de topologie
- Noms de champs limités à 10 caractères

#### GeoJSON

**Format web moderne :**
\`\`\`json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [2.3522, 48.8566]
      },
      "properties": {
        "nom": "Tour Eiffel",
        "hauteur": 330,
        "annee_construction": 1889,
        "architecte": "Gustave Eiffel"
      }
    }
  ]
}
\`\`\`

**Avantages :**
- Natif pour le web (JavaScript)
- Lisible par l'humain
- Support UTF-8 complet
- Intégration facile dans applications web

#### Autres formats importants

**KML (Keyhole Markup Language) :**
- Développé pour Google Earth
- Format XML pour données géographiques
- Support 3D et temporel

**GeoPackage :**
- Standard OGC moderne
- Base de données SQLite
- Remplaçant du Shapefile

**PostGIS :**
- Extension PostgreSQL
- Base de données géographique complète
- Requêtes spatiales SQL

### Analyse spatiale et géoprocessing

#### Opérations géométriques de base

**Buffer (zone tampon) :**
\`\`\`sql
-- Toutes les écoles dans un rayon de 500m d'un arrêt de bus
SELECT e.nom 
FROM ecoles e, arrets_bus a 
WHERE ST_DWithin(e.geom, a.geom, 500);
\`\`\`

**Intersection :**
\`\`\`sql
-- Parcelles traversées par une nouvelle ligne de métro
SELECT p.numero_parcelle 
FROM parcelles p, ligne_metro l 
WHERE ST_Intersects(p.geom, l.geom);
\`\`\`

**Union :**
\`\`\`sql
-- Fusion de communes pour créer une intercommunalité
SELECT ST_Union(geom) as territoire
FROM communes 
WHERE intercommunalite = 'Grand Paris';
\`\`\`

#### Analyses de proximité

**Plus proche voisin :**
- Trouver l'hôpital le plus proche d'un accident
- Déterminer la pharmacie de garde la plus accessible

**Zones d'influence (polygones de Thiessen) :**
- Délimiter les zones de chalandise
- Répartir les territoires de livraison

**Analyses de réseau :**
- Calcul d'itinéraires optimaux
- Zones d'accessibilité (isochrones)
- Analyse de flot de trafic

#### Modélisation prédictive spatiale

**Interpolation spatiale :**
- **Krigeage** : Prédiction basée sur la corrélation spatiale
- **Inverse Distance Weighting** : Pondération par la distance
- **Applications** : Cartes de pollution, température, pluviométrie

**Modèles de localisation :**
- **Choix d'implantation** : Magasins, services publics
- **Optimisation logistique** : Entrepôts, tournées de livraison
- **Aménagement territorial** : Zones d'activité, transports

### Applications concrètes des SIG

#### Urbanisme et aménagement

**Plans Locaux d'Urbanisme (PLU) :**
- Zonage réglementaire numérique
- Superposition avec cadastre
- Simulation d'impact de projets

**Gestion des réseaux :**
- **Eau potable** : Localisation canalisations, vannes, compteurs
- **Électricité** : Lignes, transformateurs, consommation
- **Télécoms** : Fibre optique, antennes, zones de couverture

**Transport public :**
- Optimisation des lignes et horaires
- Analyse de fréquentation
- Accessibilité PMR (Personnes à Mobilité Réduite)

#### Environnement et risques

**Gestion des risques naturels :**
- **Inondations** : Cartes d'aléa et d'enjeux
- **Incendies** : Modélisation propagation, moyens de lutte
- **Séismes** : Zonage sismique, vulnérabilité du bâti

**Suivi environnemental :**
- Qualité de l'air en temps réel
- Évolution de la biodiversité
- Impact du changement climatique

#### Économie et marketing

**Géomarketing :**
- Analyse de zones de chalandise
- Profilage géographique de clientèle
- Optimisation réseaux de vente

**Immobilier :**
- Estimation automatique de valeurs
- Critères de localisation (transport, écoles, commerces)
- Évolution des marchés locaux

#### Agriculture de précision

**Optimisation agricole :**
- **Variables Rate Application** : Fertilisation adaptée par zone
- **Guidage GPS** : Trajectoires optimales des machines
- **Monitoring** : Drones pour surveillance cultures

**Données mobilisées :**
- Images satellite multispectral
- Analyses de sol géolocalisées
- Données météo hyperlocales
- Capteurs IoT dans les champs
      `,
      image: 'https://images.unsplash.com/photo-1519302959554-a75be0afc82a?w=800',
      imageSource: 'Photo par USGS sur Unsplash'
    },
    {
      id: 'geolocalisation',
      title: 'Géolocalisation et vie privée',
      type: 'text',
      content: `## Les enjeux de la géolocalisation moderne

### Omniprésence de la géolocalisation

#### Sources multiples de localisation

**GPS intégré :**
- **Smartphones** : Puce GPS dans 99% des appareils
- **Voitures connectées** : Navigation, assistance, assurance
- **Montres connectées** : Fitness, santé, sécurité
- **Objets connectés** : Trackers, bagages, animaux

**Géolocalisation par réseau :**
- **Cell-ID** : Triangulation par antennes cellulaires (précision 100m-1km)
- **Wi-Fi** : Base de données des points d'accès (précision 10-50m)
- **Bluetooth beacons** : Localisation indoor précise (précision 1-5m)

**Géolocalisation par IP :**
- **Adresse IP** : Localisation approximative (ville/région)
- **Précision** : Variable selon fournisseur d'accès
- **Limites** : VPN, proxies, réseaux d'entreprise

#### Géolocalisation passive et active

**Géolocalisation active (explicite) :**
- **Applications de navigation** : Google Maps, Waze, Apple Plans
- **Réseaux sociaux** : Check-ins, stories géolocalisées
- **Services de livraison** : Suivi de commandes, géolocalisation livreur
- **Urgences** : Appels 15/17/18 avec localisation automatique

**Géolocalisation passive (implicite) :**
- **Historique de déplacements** : Timeline Google, Historique iPhone
- **Applications tierces** : Météo, actualités, publicité
- **Tracking publicitaire** : Profiling comportemental
- **Analytics** : Mesure d'audience géolocalisée

### Collecte et exploitation des données de localisation

#### Données collectées par les GAFAM

**Google :**
\`\`\`json
{
  "timestamp": "2024-01-15T08:30:00Z",
  "latitudeE7": 488566140,
  "longitudeE7": 23522170,
  "accuracy": 20,
  "velocity": 12,
  "heading": 245,
  "altitude": 35,
  "verticalAccuracy": 8,
  "activity": [
    {
      "timestampMs": "1705309800000",
      "activity": [
        {
          "type": "WALKING",
          "confidence": 85
        }
      ]
    }
  ],
  "source": "GPS",
  "deviceTag": 123456789
}
\`\`\`

**Informations déduites :**
- **Domicile et travail** : Lieux les plus fréquentés
- **Habitudes de déplacement** : Horaires, moyens de transport
- **Centres d'intérêt** : Lieux visités (restaurants, magasins, loisirs)
- **Réseau social** : Colocalisations fréquentes avec d'autres utilisateurs

**Apple :**
- **Localisation différentielle** : Données anonymisées et décalées
- **Traitement local** : Intelligence sur appareil (on-device)
- **Rotation des identifiants** : Changement régulier des IDs

#### Applications commerciales

**Publicité géolocalisée :**
- **Ciblage géographique** : Publicités selon la localisation actuelle
- **Retargeting** : Publicités basées sur les lieux visités
- **Attribution store visits** : Mesure de l'efficacité publicitaire

**Exemple de ciblage :**
\`\`\`
Utilisateur détecté près d'un concurrent
→ Publicité pour promotion spéciale
→ Mesure si visite dans les 7 jours
→ Attribution de la conversion
\`\`\`

**Études de marché :**
- **Analyse de fréquentation** : Flux piétons, zones commerciales
- **Comportement consommateur** : Parcours d'achat, fidélité
- **Concurrence** : Part de marché géographique

**Services basés sur la localisation :**
- **Transport** : Uber, Lyft, vélos en libre-service
- **Livraison** : Optimisation des tournées, suivi temps réel
- **Rencontres** : Applications de dating géolocalisées
- **Jeux** : Pokémon GO, géocaching

### Techniques de tracking et fingerprinting

#### Device fingerprinting

**Empreinte appareil :**
\`\`\`javascript
const fingerprint = {
  userAgent: navigator.userAgent,
  screen: {
    width: screen.width,
    height: screen.height,
    colorDepth: screen.colorDepth
  },
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  language: navigator.language,
  platform: navigator.platform,
  plugins: Array.from(navigator.plugins).map(p => p.name),
  canvas: generateCanvasFingerprint(),
  webgl: getWebGLFingerprint(),
  audio: generateAudioFingerprint()
};
\`\`\`

**Géolocalisation par fingerprinting :**
- **Combinaison de signaux** : Wi-Fi visible, Bluetooth, capteurs
- **Persistance** : Résiste à la désactivation GPS
- **Précision** : Quelques mètres en zone dense

#### Tracking cross-device

**Corrélation d'appareils :**
- **Même réseau Wi-Fi** : Domicile, travail, lieux fréquentés
- **Historique de navigation** : Sites visités simultanément
- **Profil comportemental** : Horaires, habitudes similaires

**Graph matching :**
\`\`\`
Utilisateur A : Smartphone + Ordinateur + Tablette
→ Même localisation 18h-7h (domicile)
→ Même localisation 9h-17h (travail)  
→ Même profil de navigation (centres d'intérêt)
→ Probabilité 95% = même personne
\`\`\`

### Risques pour la vie privée

#### Inférences sur la vie privée

**Données sensibles déductibles :**
- **État de santé** : Visites hôpitaux, médecins spécialisés
- **Religion** : Fréquentation lieux de culte
- **Orientation politique** : Participation manifestations, meetings
- **Situation financière** : Quartiers fréquentés, magasins visités
- **Vie sentimentale** : Colocalisations régulières, lieux intimes

**Cas concrets de fuites :**
- **Strava heatmap (2018)** : Bases militaires révélées par tracés GPS
- **Grindr (2019)** : Localisation précise d'utilisateurs LGBT+ en pays répressifs
- **Catholic priests (2021)** : Identification par données de géolocalisation

#### Surveillance et contrôle social

**Surveillance étatique :**
- **Chine** : Système de crédit social avec géolocalisation
- **Singapour** : TraceTogether pour suivi épidémiologique COVID
- **États-Unis** : Programmes NSA, achats de données aux courtiers

**Contrôle parental et conjugal :**
- **Applications de surveillance** : Find My Friends, Life360
- **Violence conjugale** : Stalkerware et géolocalisation forcée
- **Contrôle employés** : Tracking véhicules de fonction, badges

#### Profilage et discrimination

**Discrimination algorithimique :**
- **Assurance** : Tarifs selon quartiers de résidence/fréquentation
- **Crédit** : Scoring selon géolocalisation (redlining numérique)
- **Emploi** : Sélection candidats selon zone géographique

**Bulles géographiques :**
- **Ségrégation spatiale** : Renforcement par algorithmes
- **Opportunités limitées** : Offres adaptées au profil géographique
- **Auto-réalisation** : Limitation des horizons par prédictions

### Protection et réglementation

#### Cadre juridique européen

**RGPD et géolocalisation :**
- **Données sensibles** : Géolocalisation = donnée personnelle
- **Consentement explicite** : Opt-in obligatoire, granulaire
- **Droit à l'effacement** : Suppression de l'historique
- **Minimisation** : Collecte limitée au nécessaire

**Directive ePrivacy :**
- **Terminal** : Protection accès aux données de localisation
- **Cookies** : Consentement pour tracking géographique
- **Marketing direct** : Règles strictes géolocalisation

#### Réglementation française

**Loi Informatique et Libertés :**
- **Finalité** : Déclaration obligatoire des usages
- **Proportionnalité** : Adéquation moyens/objectifs
- **Information** : Transparence sur la collecte

**CNIL - Recommandations :**
- **Privacy by design** : Protection dès la conception
- **Pseudonymisation** : Techniques de protection
- **Audits réguliers** : Contrôle des pratiques

#### Solutions techniques de protection

**Désactivation sélective :**
\`\`\`javascript
// Gestion permissions géolocalisation
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    success,
    error,
    {
      enableHighAccuracy: false,
      timeout: 5000,
      maximumAge: 600000  // 10 minutes de cache
    }
  );
}
\`\`\`

**Applications privacy-focused :**
- **DuckDuckGo Browser** : Pas de tracking géographique
- **Brave Browser** : Blocage tracking par défaut
- **Firefox** : Protections anti-tracking avancées

**VPN et proxies :**
- **Masquage IP** : Localisation apparente différente
- **Limitations** : GPS et Wi-Fi révèlent localisation réelle
- **Solutions** : VPN + désactivation GPS + mode avion

**Differential privacy :**
- **Ajout de bruit** : Données imprécises volontairement
- **Plausible deniability** : Incertitude sur localisation réelle
- **Implémentation** : Apple (iOS 10+), Google (Chrome)

### Géolocalisation et urgences

#### Services d'urgence géolocalisés

**112/911 Enhanced :**
- **Phase I** : Localisation par antenne cellulaire
- **Phase II** : GPS + Wi-Fi + Bluetooth
- **Précision** : <50 mètres en zone urbaine
- **Temps** : <30 secondes pour localisation

**AML (Advanced Mobile Location) :**
- **Standard européen** : Activation automatique appel d'urgence
- **Technologies** : GPS + Wi-Fi + Cell-ID
- **Transmission** : SMS avec coordonnées précises
- **Adoption** : 26 pays européens, sauve ~8000 vies/an

#### Applications de sécurité personnelle

**Boutons d'urgence :**
- **SOS iPhone** : 5 pressions bouton power
- **SOS Samsung** : 3 pressions bouton power
- **Applications dédiées** : bSafe, Citizen, Zenly

**Partage de localisation temporaire :**
- **WhatsApp Live Location** : Partage temporaire position
- **Google Maps** : Partage temps réel avec contacts
- **Find My** : Localisation familiale permanente

#### Défis éthiques des urgences

**Dilemme vie privée vs sécurité :**
- **Localisation forcée** : Activation sans consentement explicite
- **Conservation données** : Durée de stockage par services secours
- **Accès tiers** : Police, services sociaux, assurances

**Cas limites :**
- **Violence conjugale** : Protection vs localisation par agresseur
- **Personnes vulnérables** : Enfants, personnes âgées, handicap mental
- **Minorités persécutées** : Risques dans régimes autoritaires
      `,
      image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800',
      imageSource: 'Photo par Henry Perks sur Unsplash'
    },
    {
      id: 'applications-mobilite',
      title: 'Applications de mobilité et transport intelligent',
      type: 'text',
      content: `## Révolution des applications de transport

### Navigation GPS et optimisation d'itinéraires

#### Évolution des systèmes de navigation

**Navigation GPS classique :**
- **Données statiques** : Cartes pré-chargées, mise à jour manuelle
- **Algorithme** : Plus court chemin (Dijkstra, A*)
- **Limites** : Pas de prise en compte trafic temps réel

**Navigation intelligente moderne :**
- **Données dynamiques** : Trafic temps réel, incidents, travaux
- **Machine learning** : Prédiction des conditions futures
- **Sources multiples** : GPS utilisateurs, capteurs route, caméras

#### Algorithmes d'optimisation d'itinéraires

**Algorithme de Dijkstra :**
\`\`\`python
def dijkstra(graph, start, end):
    distances = {node: float('infinity') for node in graph}
    distances[start] = 0
    unvisited = set(graph.keys())
    
    while unvisited:
        current = min(unvisited, key=lambda node: distances[node])
        unvisited.remove(current)
        
        for neighbor, weight in graph[current].items():
            distance = distances[current] + weight
            if distance < distances[neighbor]:
                distances[neighbor] = distance
    
    return distances[end]

# Exemple avec temps de trajet
graph = {
    'A': {'B': 5, 'C': 10},
    'B': {'D': 3},
    'C': {'B': 2, 'D': 11},
    'D': {}
}
\`\`\`

**Algorithme A* (A-star) :**
- **Heuristique** : Distance à vol d'oiseau vers destination
- **Efficacité** : Exploration dirigée, plus rapide que Dijkstra
- **Usage** : Navigation GPS temps réel

**Optimisation multi-critères :**
\`\`\`javascript
function calculateRoute(start, end, preferences) {
  const factors = {
    time: preferences.priorityTime || 0.4,
    distance: preferences.priorityDistance || 0.3,
    fuel: preferences.priorityFuel || 0.2,
    tolls: preferences.avoidTolls ? -0.1 : 0.1
  };
  
  // Calcul score composite pour chaque route possible
  routes.forEach(route => {
    route.score = (
      factors.time * (1 / route.duration) +
      factors.distance * (1 / route.distance) +
      factors.fuel * (1 / route.fuelCost) +
      factors.tolls * (route.tollCost === 0 ? 1 : 0)
    );
  });
  
  return routes.sort((a, b) => b.score - a.score)[0];
}
\`\`\`

#### Collecte et traitement des données de trafic

**Sources de données temps réel :**

**Données crowdsourcées :**
- **Téléphones en mouvement** : Vitesse GPS de millions d'utilisateurs
- **Applications de navigation** : Google Maps, Waze, Apple Maps
- **Anonymisation** : Agrégation pour préserver vie privée

**Capteurs d'infrastructure :**
- **Boucles inductives** : Détection véhicules dans chaussée
- **Radars de vitesse** : Mesure vitesse moyenne
- **Caméras intelligentes** : Comptage et classification véhicules

**Données historiques :**
- **Patterns habituels** : Embouteillages récurrents (heure de pointe)
- **Événements** : Impact concerts, matchs, manifestations
- **Saisonnalité** : Variations selon jour/semaine/mois

**Traitement des données :**
\`\`\`python
class TrafficDataProcessor:
    def __init__(self):
        self.historical_data = {}
        self.real_time_feeds = []
    
    def predict_traffic(self, road_segment, time):
        # Données historiques moyennes
        historical_speed = self.get_historical_average(road_segment, time)
        
        # Données temps réel
        current_speed = self.get_real_time_speed(road_segment)
        
        # Événements exceptionnels
        events_impact = self.check_events_impact(road_segment, time)
        
        # Prédiction pondérée
        predicted_speed = (
            0.3 * historical_speed +
            0.5 * current_speed +
            0.2 * events_impact
        )
        
        return predicted_speed
    
    def calculate_eta(self, route, departure_time):
        total_time = 0
        current_time = departure_time
        
        for segment in route.segments:
            predicted_speed = self.predict_traffic(segment, current_time)
            segment_time = segment.length / predicted_speed
            total_time += segment_time
            current_time += segment_time
        
        return total_time
\`\`\`

### Applications de mobilité partagée

#### Modèles économiques de la mobilité partagée

**VTC (Véhicules de Transport avec Chauffeur) :**
- **Uber, Lyft** : Modèle de plateforme
- **Commission** : 20-30% sur chaque course
- **Algorithme** : Matching conducteur-passager optimal

**Autopartage :**
- **Autolib, Car2Go** : Véhicules en libre-service
- **Tarification** : À la minute/heure + distance
- **Optimisation** : Repositionnement des véhicules

**Covoiturage :**
- **BlaBlaCar** : Trajets longue distance planifiés
- **Karos** : Covoiturage quotidien domicile-travail
- **Algorithme** : Matching trajets compatibles

#### Algorithmes de matching et pricing

**Matching conducteur-passager (Uber/Lyft) :**
\`\`\`python
class RideMatching:
    def __init__(self):
        self.available_drivers = []
        self.pending_requests = []
    
    def find_best_match(self, ride_request):
        candidates = []
        
        for driver in self.available_drivers:
            if self.is_compatible(driver, ride_request):
                score = self.calculate_match_score(driver, ride_request)
                candidates.append((driver, score))
        
        # Tri par score décroissant
        candidates.sort(key=lambda x: x[1], reverse=True)
        
        return candidates[0][0] if candidates else None
    
    def calculate_match_score(self, driver, request):
        # Distance pickup
        pickup_distance = self.calculate_distance(
            driver.location, request.pickup_location
        )
        
        # Direction du trajet
        direction_score = self.calculate_direction_compatibility(
            driver.location, request.pickup_location, request.destination
        )
        
        # Note du conducteur
        rating_score = driver.rating / 5.0
        
        # Score composite
        return (
            0.5 * (1 / (pickup_distance + 1)) +  # Plus proche = mieux
            0.3 * direction_score +              # Même direction = mieux  
            0.2 * rating_score                   # Meilleure note = mieux
        )
\`\`\`

**Pricing dynamique (surge pricing) :**
\`\`\`python
class DynamicPricing:
    def __init__(self):
        self.base_price = 2.0
        self.price_per_km = 1.5
        self.price_per_minute = 0.3
    
    def calculate_surge_multiplier(self, zone, time):
        # Ratio demande/offre
        demand = self.get_ride_requests_count(zone, time)
        supply = self.get_available_drivers_count(zone, time)
        demand_supply_ratio = demand / max(supply, 1)
        
        # Facteurs temporels
        time_factor = self.get_time_factor(time)  # Rush hour = +
        
        # Événements spéciaux
        event_factor = self.get_event_factor(zone, time)
        
        # Calcul surge
        surge = min(
            1.0 + 0.5 * demand_supply_ratio + time_factor + event_factor,
            5.0  # Cap à 5x le prix normal
        )
        
        return max(surge, 1.0)  # Minimum 1x
    
    def calculate_ride_price(self, distance_km, duration_min, zone, time):
        base_cost = (
            self.base_price +
            self.price_per_km * distance_km +
            self.price_per_minute * duration_min
        )
        
        surge_multiplier = self.calculate_surge_multiplier(zone, time)
        
        return base_cost * surge_multiplier
\`\`\`

#### Micro-mobilité et vélos en libre-service

**Systèmes de vélos partagés :**
- **Vélib' (Paris)** : 20 000 vélos, 1 800 stations
- **Citi Bike (NYC)** : 25 000 vélos, 1 500 stations
- **Ofo, Mobike** : Vélos sans station (dock-less)

**Défis opérationnels :**
- **Redistribution** : Rééquilibrage des stations
- **Maintenance** : Réparations, vandalisme
- **Saisonnalité** : Variation usage selon météo

**Algorithme de redistribution :**
\`\`\`python
class BikeRebalancing:
    def __init__(self, stations):
        self.stations = stations
        self.trucks = []
    
    def calculate_rebalancing_needs(self):
        needs = {}
        
        for station in self.stations:
            # Prédiction demande prochaines heures
            predicted_demand = self.predict_demand(station)
            
            # Stock actuel vs optimal
            current_bikes = station.available_bikes
            optimal_bikes = station.capacity * 0.4  # 40% de vélos
            
            # Déficit/surplus
            deficit = max(0, optimal_bikes - current_bikes)
            surplus = max(0, current_bikes - optimal_bikes)
            
            if deficit > 2:
                needs[station.id] = -deficit  # A besoin de vélos
            elif surplus > 5:
                needs[station.id] = surplus   # A trop de vélos
        
        return needs
    
    def optimize_truck_routes(self, needs):
        # Problème de tournées de véhicules (VRP)
        # Algorithme génétique ou optimisation par contraintes
        routes = []
        
        for truck in self.trucks:
            route = self.solve_vrp(truck, needs)
            routes.append(route)
        
        return routes
\`\`\`

### Transport public intelligent

#### Systèmes d'information voyageurs

**Données temps réel :**
- **Localisation véhicules** : GPS bus, trains, métros
- **Retards et perturbations** : Incidents, travaux, grèves
- **Fréquentation** : Comptage passagers, affluence stations

**APIs ouvertes :**
\`\`\`json
// Exemple API RATP temps réel
{
  "line": "RER A",
  "station": "Châtelet - Les Halles",
  "direction": "Marne-la-Vallée",
  "missions": [
    {
      "code": "THEO",
      "scheduled_departure": "2024-01-15T08:32:00+01:00",
      "real_time_departure": "2024-01-15T08:35:00+01:00",
      "delay": 180,
      "platform": "2"
    },
    {
      "code": "TOBA", 
      "scheduled_departure": "2024-01-15T08:37:00+01:00",
      "real_time_departure": "2024-01-15T08:37:00+01:00",
      "delay": 0,
      "platform": "2"
    }
  ]
}
\`\`\`

**Calcul d'itinéraires multimodaux :**
\`\`\`python
class MultimodalRouter:
    def __init__(self):
        self.transport_modes = {
            'walk': {'speed': 5, 'cost': 0},      # km/h
            'bike': {'speed': 15, 'cost': 0},
            'bus': {'speed': 20, 'cost': 2},
            'metro': {'speed': 30, 'cost': 2},
            'train': {'speed': 60, 'cost': 5}
        }
    
    def find_route(self, start, end, preferences):
        routes = []
        
        # Route 100% marche
        walk_route = self.calculate_walk_route(start, end)
        routes.append(walk_route)
        
        # Route transport public
        pt_route = self.calculate_public_transport_route(start, end)
        routes.append(pt_route)
        
        # Route combinée (marche + transport)
        combined_route = self.calculate_combined_route(start, end)
        routes.append(combined_route)
        
        # Scoring selon préférences utilisateur
        for route in routes:
            route.score = self.score_route(route, preferences)
        
        return sorted(routes, key=lambda r: r.score, reverse=True)
    
    def score_route(self, route, preferences):
        time_score = preferences['time_weight'] / route.duration
        cost_score = preferences['cost_weight'] / max(route.cost, 0.1)
        comfort_score = preferences['comfort_weight'] * route.comfort
        
        return time_score + cost_score + comfort_score
\`\`\`

#### Optimisation des réseaux de transport

**Planification des horaires :**
- **Théorie des graphes** : Réseau = graphe orienté pondéré
- **Optimisation** : Minimiser temps attente global
- **Contraintes** : Capacité véhicules, personnel, dépôts

**Gestion des perturbations :**
\`\`\`python
class PerturbationManager:
    def __init__(self, network):
        self.network = network
        self.contingency_plans = {}
    
    def handle_incident(self, incident):
        affected_lines = self.find_affected_lines(incident)
        
        for line in affected_lines:
            # Plan de continuité prédéfini
            if incident.type in self.contingency_plans:
                plan = self.contingency_plans[incident.type]
                self.apply_contingency_plan(line, plan)
            else:
                # Calcul dynamique d'alternative
                alternative = self.calculate_alternative_service(line, incident)
                self.implement_alternative(line, alternative)
        
        # Information voyageurs
        self.broadcast_disruption_info(affected_lines, incident)
    
    def calculate_alternative_service(self, line, incident):
        # Algorithmes d'optimisation sous contraintes
        # Minimiser impact sur service global
        available_vehicles = self.get_available_vehicles()
        alternative_routes = self.find_alternative_routes(line, incident)
        
        return self.optimize_alternative_service(
            available_vehicles, alternative_routes
        )
\`\`\`

### Véhicules autonomes et villes intelligentes

#### Niveaux d'autonomie (SAE)

**Niveau 0 - Aucune automation :**
- Conducteur contrôle tout
- Systèmes d'aide : ABS, ESP

**Niveau 1 - Assistance conducteur :**
- Régulateur de vitesse adaptatif
- Assistance maintien de voie

**Niveau 2 - Automation partielle :**
- Tesla Autopilot, Mercedes Drive Pilot
- Pilotage automatique dans certaines conditions
- Surveillance conducteur obligatoire

**Niveau 3 - Automation conditionnelle :**
- Audi Traffic Jam Pilot
- Véhicule pilote, reprend contrôle si nécessaire
- Conducteur doit pouvoir reprendre rapidement

**Niveau 4 - Automation élevée :**
- Waymo, Cruise (dans zones définies)
- Autonomie complète dans domaine opérationnel
- Pas de conducteur nécessaire dans ces zones

**Niveau 5 - Automation complète :**
- Autonomie totale, toutes conditions
- Pas de volant ni pédales nécessaires
- Non atteint commercialement (2024)

#### Technologies des véhicules autonomes

**Capteurs multimodaux :**
\`\`\`python
class AutonomousVehicleSensors:
    def __init__(self):
        self.lidar = LidarSensor(range_meters=200)
        self.cameras = [
            Camera(position='front', fov=120),
            Camera(position='rear', fov=120),
            Camera(position='left', fov=90),
            Camera(position='right', fov=90)
        ]
        self.radar = RadarSensor(range_meters=150)
        self.ultrasonic = UltrasonicSensors(count=12)
        self.gps = GPSReceiver(precision='RTK')
        self.imu = InertialMeasurementUnit()
    
    def perceive_environment(self):
        # Fusion de données multi-capteurs
        lidar_data = self.lidar.scan()
        camera_data = [cam.capture() for cam in self.cameras]
        radar_data = self.radar.detect()
        
        # Détection d'objets
        objects = self.detect_objects(lidar_data, camera_data, radar_data)
        
        # Classification
        classified_objects = self.classify_objects(objects)
        
        # Tracking temporel
        tracked_objects = self.track_objects(classified_objects)
        
        return {
            'objects': tracked_objects,
            'lane_markings': self.detect_lane_markings(camera_data),
            'traffic_signs': self.detect_traffic_signs(camera_data),
            'traffic_lights': self.detect_traffic_lights(camera_data)
        }
\`\`\`

**Algorithmes de décision :**
\`\`\`python
class AutonomousDriving:
    def __init__(self):
        self.perception = AutonomousVehicleSensors()
        self.planner = PathPlanner()
        self.controller = VehicleController()
    
    def drive_cycle(self):
        # 1. Perception
        environment = self.perception.perceive_environment()
        
        # 2. Prédiction
        predictions = self.predict_behavior(environment['objects'])
        
        # 3. Planification
        path = self.planner.plan_path(environment, predictions)
        
        # 4. Contrôle
        commands = self.controller.execute_path(path)
        
        return commands
    
    def predict_behavior(self, objects):
        predictions = {}
        
        for obj in objects:
            if obj.type == 'vehicle':
                # Prédiction trajectoire autres véhicules
                future_positions = self.predict_vehicle_path(obj)
            elif obj.type == 'pedestrian':
                # Prédiction mouvement piétons
                future_positions = self.predict_pedestrian_path(obj)
            
            predictions[obj.id] = future_positions
        
        return predictions
\`\`\`

#### Smart cities et infrastructure connectée

**V2X (Vehicle-to-Everything) :**
- **V2V** : Vehicle-to-Vehicle (évitement collisions)
- **V2I** : Vehicle-to-Infrastructure (feux, panneaux)
- **V2P** : Vehicle-to-Pedestrian (protection piétons)
- **V2N** : Vehicle-to-Network (données trafic)

**Infrastructure connectée :**
\`\`\`python
class SmartIntersection:
    def __init__(self):
        self.traffic_lights = SmartTrafficLights()
        self.vehicle_detector = VehicleDetector()
        self.pedestrian_detector = PedestrianDetector()
        self.v2i_communication = V2ICommunication()
    
    def optimize_traffic_flow(self):
        # Détection véhicules approchant
        approaching_vehicles = self.vehicle_detector.detect()
        
        # Communication avec véhicules connectés
        connected_vehicles = self.v2i_communication.get_vehicle_data()
        
        # Détection piétons
        pedestrians = self.pedestrian_detector.detect()
        
        # Optimisation timing feux
        optimal_timing = self.calculate_optimal_timing(
            approaching_vehicles, connected_vehicles, pedestrians
        )
        
        # Application timing
        self.traffic_lights.update_timing(optimal_timing)
        
        # Information véhicules connectés
        self.v2i_communication.broadcast_timing(optimal_timing)
    
    def calculate_optimal_timing(self, vehicles, connected_vehicles, pedestrians):
        # Algorithme d'optimisation multi-objectifs
        # Minimiser : temps d'attente total, émissions, accidents
        objectives = {
            'waiting_time': self.calculate_waiting_time(vehicles),
            'emissions': self.calculate_emissions(vehicles),
            'safety': self.calculate_safety_score(vehicles, pedestrians)
        }
        
        # Optimisation par algorithme génétique ou programmation linéaire
        return self.optimize_multi_objective(objectives)
\`\`\`

**Gestion centralisée du trafic urbain :**
\`\`\`python
class CityTrafficManagement:
    def __init__(self):
        self.intersections = []
        self.traffic_sensors = []
        self.emergency_vehicles = []
    
    def global_optimization(self):
        # Collecte données temps réel
        traffic_state = self.collect_traffic_data()
        
        # Détection congestions
        congestions = self.detect_congestions(traffic_state)
        
        # Optimisation globale
        for congestion in congestions:
            mitigation_plan = self.plan_congestion_mitigation(congestion)
            self.execute_mitigation_plan(mitigation_plan)
    
    def handle_emergency_vehicle(self, emergency_vehicle):
        # Calcul trajectoire prévisible
        predicted_path = self.predict_emergency_path(emergency_vehicle)
        
        # Optimisation feux sur trajectoire
        for intersection in predicted_path:
            intersection.prioritize_emergency_vehicle(emergency_vehicle)
        
        # Information autres véhicules
        self.broadcast_emergency_alert(emergency_vehicle, predicted_path)
\`\`\`

Cette analyse complète des applications de mobilité montre comment la géolocalisation révolutionne nos déplacements, avec des enjeux techniques, économiques, sociaux et éthiques majeurs pour l'avenir de nos villes.
      `,
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
      imageSource: 'Photo par JESHOOTS.COM sur Unsplash'
    },
    {
      id: 'smart-cities',
      title: 'Villes intelligentes et mobilité durable',
      type: 'text',
      content: `## Concept de ville intelligente (Smart City)

### Définition et enjeux des villes connectées

#### Évolution vers la ville numérique

**Révolution urbaine :**
- **Urbanisation mondiale** : 68% de la population urbaine en 2050
- **Défis majeurs** : Transport, énergie, pollution, qualité de vie
- **Solution numérique** : Technologies pour optimiser ressources urbaines

**Définition Smart City :**
Une **ville intelligente** utilise les technologies de l'information et de la communication (TIC) pour améliorer la qualité de vie des citoyens, optimiser les services urbains et réduire l'impact environnemental.

#### Piliers technologiques des Smart Cities

**IoT (Internet des Objets) :**
- **Capteurs omniprésents** : Air, bruit, trafic, énergie, déchets
- **Réseaux de communication** : 5G, LoRaWAN, Sigfox
- **Données temps réel** : Monitoring continu de la ville

**Big Data et Analytics :**
- **Volume** : Téraoctets de données quotidiennes
- **Variété** : Capteurs, réseaux sociaux, transactions, mobilité
- **Vitesse** : Traitement temps réel pour décisions automatiques

**Intelligence Artificielle :**
- **Machine Learning** : Prédiction demande énergétique, trafic
- **Computer Vision** : Analyse vidéosurveillance, comptage piétons
- **NLP** : Analyse sentiment réseaux sociaux, chatbots citoyens

### Mobilité urbaine intelligente

#### Gestion optimisée du trafic

**Système de gestion du trafic adaptatif :**
\`\`\`python
class AdaptiveTrafficControl:
    def __init__(self):
        self.intersections = {}
        self.traffic_sensors = {}
        self.ml_model = TrafficPredictionModel()
    
    def optimize_city_wide_traffic(self):
        # Collecte données temps réel
        current_traffic = self.collect_traffic_data()
        
        # Prédiction évolution traffic 15min
        predicted_traffic = self.ml_model.predict(current_traffic)
        
        # Optimisation coordonnée des feux
        optimal_timings = self.coordinate_traffic_lights(
            current_traffic, predicted_traffic
        )
        
        # Application des changements
        for intersection_id, timing in optimal_timings.items():
            self.intersections[intersection_id].update_timing(timing)
        
        return {
            'average_waiting_time': self.calculate_avg_waiting_time(),
            'co2_emissions_saved': self.calculate_co2_savings(),
            'intersections_optimized': len(optimal_timings)
        }
    
    def coordinate_traffic_lights(self, current, predicted):
        # Algorithme de coordination (Green Wave)
        coordinated_timings = {}
        
        # Axes principaux : synchronisation vague verte
        main_axes = self.identify_main_axes()
        
        for axis in main_axes:
            speed_limit = axis.speed_limit
            intersections = axis.intersections
            
            # Calcul offset pour vague verte
            for i, intersection in enumerate(intersections):
                if i == 0:
                    offset = 0  # Intersection de référence
                else:
                    distance = intersections[i-1].distance_to(intersection)
                    travel_time = distance / speed_limit
                    offset = travel_time
                
                coordinated_timings[intersection.id] = {
                    'green_offset': offset,
                    'cycle_time': 90,  # secondes
                    'green_duration': self.calculate_green_duration(
                        intersection, current, predicted
                    )
                }
        
        return coordinated_timings
\`\`\`

**Algorithmes d'optimisation multimodale :**
\`\`\`python
class MultimodalOptimization:
    def __init__(self):
        self.transport_modes = [
            'walking', 'cycling', 'bus', 'metro', 'car_sharing', 'scooter'
        ]
        self.capacity_models = {}
        self.emission_factors = {
            'walking': 0,
            'cycling': 0,
            'bus': 0.05,        # kg CO2/km/passager
            'metro': 0.03,
            'car_sharing': 0.12,
            'scooter': 0.08
        }
    
    def optimize_city_mobility(self, travel_demand):
        optimization_result = {}
        
        # Pour chaque paire origine-destination
        for od_pair, demand in travel_demand.items():
            optimal_mix = self.find_optimal_transport_mix(od_pair, demand)
            optimization_result[od_pair] = optimal_mix
        
        return optimization_result
    
    def find_optimal_transport_mix(self, od_pair, demand):
        """Optimisation multi-objectifs : temps, coût, émissions"""
        
        # Variables de décision : % de demande par mode
        from scipy.optimize import minimize
        
        def objective(x):
            # x[i] = proportion de demande satisfaite par mode i
            total_time = sum(x[i] * self.get_travel_time(od_pair, mode) 
                           for i, mode in enumerate(self.transport_modes))
            total_cost = sum(x[i] * self.get_travel_cost(od_pair, mode)
                           for i, mode in enumerate(self.transport_modes))
            total_emissions = sum(x[i] * self.emission_factors[mode] * 
                                self.get_distance(od_pair)
                                for i, mode in enumerate(self.transport_modes))
            
            # Fonction objectif pondérée
            return (0.4 * total_time + 0.3 * total_cost + 0.3 * total_emissions)
        
        # Contraintes
        constraints = [
            {'type': 'eq', 'fun': lambda x: sum(x) - 1},  # Somme = 100%
            {'type': 'ineq', 'fun': lambda x: x}          # x >= 0
        ]
        
        # Contraintes de capacité par mode
        for i, mode in enumerate(self.transport_modes):
            capacity = self.get_mode_capacity(od_pair, mode)
            constraints.append({
                'type': 'ineq', 
                'fun': lambda x, i=i: capacity - x[i] * demand
            })
        
        result = minimize(objective, 
                         x0=[1/len(self.transport_modes)] * len(self.transport_modes),
                         constraints=constraints)
        
        return dict(zip(self.transport_modes, result.x))
\`\`\`

#### Stationnement intelligent

**Gestion dynamique du stationnement :**
\`\`\`python
class SmartParkingSystem:
    def __init__(self):
        self.parking_zones = {}
        self.demand_prediction_model = ParkingDemandModel()
        self.pricing_algorithm = DynamicPricingAlgorithm()
    
    def optimize_parking_availability(self):
        current_time = datetime.now()
        
        for zone_id, zone in self.parking_zones.items():
            # État actuel
            current_occupancy = zone.get_current_occupancy()
            available_spots = zone.total_spots - current_occupancy
            
            # Prédiction demande prochaines heures
            predicted_demand = self.demand_prediction_model.predict(
                zone_id, current_time
            )
            
            # Ajustement prix selon offre/demande
            new_price = self.pricing_algorithm.calculate_price(
                available_spots, predicted_demand, zone.base_price
            )
            
            # Application nouveau tarif
            zone.update_price(new_price)
            
            # Guidance vers zones moins occupées
            if available_spots < 5:  # Zone presque pleine
                self.redirect_to_alternative_zones(zone_id)
    
    def redirect_to_alternative_zones(self, full_zone_id):
        full_zone = self.parking_zones[full_zone_id]
        
        # Recherche zones alternatives dans rayon 500m
        alternatives = []
        for zone_id, zone in self.parking_zones.items():
            if zone_id != full_zone_id:
                distance = full_zone.distance_to(zone)
                if distance <= 500 and zone.available_spots > 10:
                    alternatives.append((zone, distance))
        
        # Tri par distance
        alternatives.sort(key=lambda x: x[1])
        
        # Notification utilisateurs via app
        for zone, distance in alternatives[:3]:  # Top 3 alternatives
            self.notify_alternative_parking(full_zone_id, zone.id, distance)
\`\`\`

### Énergie et réseaux intelligents

#### Smart Grid et véhicules électriques

**Intégration véhicules électriques au réseau :**
\`\`\`python
class V2GManagement:  # Vehicle-to-Grid
    def __init__(self):
        self.ev_fleet = {}  # Véhicules électriques connectés
        self.energy_demand_forecast = EnergyDemandPredictor()
        self.renewable_forecast = RenewableEnergyPredictor()
    
    def optimize_energy_flows(self):
        current_time = datetime.now()
        
        # Prédiction demande énergétique
        energy_demand = self.energy_demand_forecast.predict(current_time)
        
        # Prédiction production renouvelable
        renewable_production = self.renewable_forecast.predict(current_time)
        
        # Gap énergétique
        energy_gap = energy_demand - renewable_production
        
        if energy_gap > 0:  # Déficit énergétique
            # Utiliser batteries véhicules comme stockage
            available_energy = self.calculate_available_ev_energy()
            discharge_plan = self.plan_ev_discharge(available_energy, energy_gap)
            self.execute_discharge_plan(discharge_plan)
            
        else:  # Surplus énergétique
            # Charger véhicules électriques
            charging_capacity = self.calculate_ev_charging_capacity()
            charging_plan = self.plan_ev_charging(charging_capacity, abs(energy_gap))
            self.execute_charging_plan(charging_plan)
    
    def plan_ev_discharge(self, available_energy, needed_energy):
        discharge_plan = {}
        
        # Priorisation selon critères utilisateur
        for ev_id, ev in self.ev_fleet.items():
            if ev.battery_level > 0.8:  # Batterie >80%
                # Vérification besoins utilisateur
                next_trip = ev.get_next_planned_trip()
                if next_trip is None or next_trip.start_time > datetime.now() + timedelta(hours=2):
                    # Peut participer au V2G
                    max_discharge = min(
                        ev.battery_capacity * 0.3,  # Max 30% de la batterie
                        needed_energy
                    )
                    discharge_plan[ev_id] = {
                        'power': max_discharge,
                        'duration': 1,  # heure
                        'compensation': max_discharge * 0.15  # €/kWh
                    }
                    needed_energy -= max_discharge
                    
                    if needed_energy <= 0:
                        break
        
        return discharge_plan
\`\`\`

#### Efficacité énergétique des bâtiments

**Building Management System intelligent :**
\`\`\`python
class SmartBuildingManagement:
    def __init__(self):
        self.sensors = {
            'temperature': [],
            'humidity': [],
            'occupancy': [],
            'light_level': [],
            'co2_level': []
        }
        self.actuators = {
            'hvac': HVACSystem(),
            'lighting': LightingSystem(),
            'blinds': BlindSystem()
        }
        self.ml_model = BuildingEnergyModel()
    
    def optimize_energy_consumption(self):
        # Collecte données capteurs
        sensor_data = self.collect_sensor_data()
        
        # Prédiction occupation et besoins énergétiques
        occupancy_forecast = self.predict_occupancy()
        energy_demand_forecast = self.predict_energy_demand(occupancy_forecast)
        
        # Optimisation consommation
        for zone in self.building_zones:
            current_conditions = sensor_data[zone.id]
            predicted_occupancy = occupancy_forecast[zone.id]
            
            # Température optimale selon occupation
            if predicted_occupancy['people_count'] > 0:
                target_temp = 21  # °C confort
            else:
                target_temp = 18  # °C économique
            
            # Contrôle HVAC prédictif
            if current_conditions['temperature'] != target_temp:
                # Préchauffage/prérefroidissement avant arrivée occupants
                preheat_time = self.calculate_preheat_time(
                    current_conditions['temperature'], target_temp, zone.volume
                )
                
                start_time = predicted_occupancy['first_arrival'] - preheat_time
                self.schedule_hvac_operation(zone.id, start_time, target_temp)
            
            # Éclairage adaptatif
            if predicted_occupancy['people_count'] > 0:
                natural_light = current_conditions['light_level']
                required_artificial_light = max(0, 500 - natural_light)  # lux
                self.actuators['lighting'].set_intensity(
                    zone.id, required_artificial_light
                )
            else:
                self.actuators['lighting'].turn_off(zone.id)
\`\`\`

### Qualité de vie et services citoyens

#### Monitoring environnemental temps réel

**Réseau de capteurs environnementaux :**
\`\`\`python
class EnvironmentalMonitoring:
    def __init__(self):
        self.air_quality_sensors = []
        self.noise_sensors = []
        self.pollution_model = AirPollutionModel()
        self.alert_system = CitizenAlertSystem()
    
    def monitor_air_quality(self):
        measurements = {}
        
        for sensor in self.air_quality_sensors:
            data = sensor.get_current_reading()
            measurements[sensor.location] = {
                'pm25': data.pm25,      # Particules fines
                'pm10': data.pm10,      # Particules
                'no2': data.no2,        # Dioxyde d'azote
                'o3': data.o3,          # Ozone
                'co': data.co,          # Monoxyde de carbone
                'timestamp': data.timestamp
            }
        
        # Calcul indice qualité air européen (AQI)
        for location, reading in measurements.items():
            aqi = self.calculate_aqi(reading)
            
            # Alertes si seuils dépassés
            if aqi > 150:  # Qualité dégradée
                affected_population = self.estimate_affected_population(location)
                self.alert_system.send_air_quality_alert(
                    location, aqi, affected_population
                )
        
        # Prédiction évolution pollution
        pollution_forecast = self.pollution_model.predict_next_hours(measurements)
        
        return {
            'current_measurements': measurements,
            'forecast': pollution_forecast,
            'alerts_sent': self.alert_system.get_active_alerts()
        }
    
    def calculate_aqi(self, reading):
        """Calcul indice européen qualité air (ATMO)"""
        # Sous-indices pour chaque polluant
        sub_indices = {
            'pm25': self.pm25_to_aqi(reading['pm25']),
            'pm10': self.pm10_to_aqi(reading['pm10']),
            'no2': self.no2_to_aqi(reading['no2']),
            'o3': self.o3_to_aqi(reading['o3'])
        }
        
        # AQI = maximum des sous-indices
        return max(sub_indices.values())
\`\`\`

#### Services citoyens numériques

**Plateforme participative citoyenne :**
\`\`\`python
class CitizenEngagementPlatform:
    def __init__(self):
        self.reports = []
        self.sentiment_analyzer = SentimentAnalyzer()
        self.issue_classifier = IssueClassifier()
        self.priority_algorithm = PriorityAlgorithm()
    
    def process_citizen_report(self, report):
        # Classification automatique du problème
        category = self.issue_classifier.classify(report.description)
        
        # Analyse sentiment (urgence perçue)
        sentiment = self.sentiment_analyzer.analyze(report.description)
        
        # Géolocalisation précise
        precise_location = self.geocode_address(report.address)
        
        # Détection doublons (même problème déjà signalé)
        similar_reports = self.find_similar_reports(report, precise_location)
        
        if similar_reports:
            # Agrégation avec rapports existants
            master_report = similar_reports[0]
            master_report.add_supporting_report(report)
            master_report.update_priority()
        else:
            # Nouveau problème
            processed_report = {
                'id': self.generate_report_id(),
                'category': category,
                'priority': self.priority_algorithm.calculate(report, sentiment),
                'location': precise_location,
                'description': report.description,
                'photos': report.photos,
                'citizen_id': report.citizen_id,
                'timestamp': datetime.now(),
                'status': 'open',
                'assigned_service': self.route_to_service(category)
            }
            
            self.reports.append(processed_report)
            
            # Notification service compétent
            self.notify_responsible_service(processed_report)
        
        return processed_report
    
    def route_to_service(self, category):
        """Routage automatique vers service municipal compétent"""
        routing_table = {
            'voirie': 'Direction de la Voirie',
            'proprete': 'Service de Propreté',
            'espaces_verts': 'Direction des Espaces Verts',
            'eclairage': 'Service de l\'Éclairage Public',
            'transport': 'Direction des Transports',
            'bruit': 'Service Hygiène et Santé',
            'securite': 'Police Municipale'
        }
        
        return routing_table.get(category, 'Accueil Général')
\`\`\`

### Défis et limites des Smart Cities

#### Enjeux de cybersécurité

**Vulnérabilités des systèmes connectés :**
- **IoT non sécurisé** : Millions de capteurs avec sécurité minimale
- **Attaques DDoS** : Surcharge des infrastructures critiques
- **Manipulation données** : Fausses mesures, désinformation
- **Espionnage** : Interception communications citoyens

**Mesures de protection :**
\`\`\`python
class SmartCitySecurityFramework:
    def __init__(self):
        self.device_registry = SecureDeviceRegistry()
        self.encryption_manager = EncryptionManager()
        self.intrusion_detection = IntrusionDetectionSystem()
    
    def secure_iot_device(self, device):
        # Authentification forte
        device_certificate = self.generate_device_certificate(device)
        
        # Chiffrement communications
        encryption_key = self.encryption_manager.generate_key()
        device.configure_encryption(encryption_key)
        
        # Monitoring sécurité
        self.intrusion_detection.monitor_device(device)
        
        # Mise à jour sécurité automatique
        self.schedule_security_updates(device)
        
        return {
            'device_id': device.id,
            'security_level': 'high',
            'certificate': device_certificate,
            'last_update': datetime.now()
        }
\`\`\`

#### Questions de vie privée et surveillance

**Surveillance de masse :**
- **Caméras omnipresentes** : Reconnaissance faciale automatique
- **Tracking mobile** : Suivi déplacements via Wi-Fi/Bluetooth
- **Analyse comportementale** : Détection patterns "anormaux"

**Équilibre sécurité/liberté :**
- **Transparence algorithmes** : Explicabilité des décisions automatiques
- **Consentement éclairé** : Information sur collecte de données
- **Anonymisation** : Techniques préservation vie privée
- **Gouvernance démocratique** : Participation citoyenne aux décisions

#### Fracture numérique et inclusivité

**Risques d'exclusion :**
- **Fracture générationnelle** : Seniors moins à l'aise avec numérique
- **Fracture sociale** : Services premium vs basiques
- **Fracture territoriale** : Zones rurales moins équipées

**Solutions d'inclusion :**
- **Interfaces simplifiées** : Design universel, accessibilité
- **Points d'accès physiques** : Espaces publics numériques
- **Formation citoyenne** : Ateliers numérique, médiation
- **Services hybrides** : Maintien options non-numériques

Cette vision complète de la localisation et des Smart Cities montre les transformations profondes de nos modes de vie urbains, avec des opportunités immenses mais aussi des défis éthiques et sociétaux majeurs à relever.
      `,
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800',
      imageSource: 'Photo par chuttersnap sur Unsplash'
    }
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Combien de satellites GPS minimum sont nécessaires pour déterminer une position précise ?',
      options: [
        '2 satellites',
        '3 satellites', 
        '4 satellites',
        '6 satellites'
      ],
      correctAnswer: 2,
      explanation: '4 satellites minimum sont nécessaires : 3 pour la position 3D (latitude, longitude, altitude) et 1 pour corriger l\'horloge du récepteur GPS.'
    },
    {
      id: 'q2',
      question: 'Quel est le principe de fonctionnement du GPS ?',
      options: [
        'Triangulation par mesure d\'angles',
        'Trilatération par mesure de distances',
        'Orientation par champ magnétique',
        'Positionnement par ondes radio'
      ],
      correctAnswer: 1,
      explanation: 'Le GPS fonctionne par trilatération : il mesure les distances aux satellites (temps de vol × vitesse de la lumière) pour déterminer la position à l\'intersection des sphères.'
    },
    {
      id: 'q3',
      question: 'Quelle est la principale différence entre données vectorielles et raster en cartographie ?',
      options: [
        'Les données vectorielles sont en couleur, les raster en noir et blanc',
        'Les données vectorielles représentent des formes géométriques, les raster des grilles de pixels',
        'Les données vectorielles sont plus précises que les raster',
        'Les données raster sont plus récentes que les vectorielles'
      ],
      correctAnswer: 1,
      explanation: 'Les données vectorielles représentent des entités géographiques par des formes géométriques (points, lignes, polygones), tandis que les données raster utilisent une grille de pixels avec des valeurs.'
    },
    {
      id: 'q4',
      question: 'Que signifie l\'acronyme SIG ?',
      options: [
        'Système d\'Information Géologique',
        'Service Internet Géolocalisé',
        'Système d\'Information Géographique',
        'Station d\'Information GPS'
      ],
      correctAnswer: 2,
      explanation: 'SIG signifie Système d\'Information Géographique - un système qui permet de capturer, stocker, analyser et présenter des données géographiques.'
    },
    {
      id: 'q5',
      question: 'Quel est le principal risque de la géolocalisation pour la vie privée ?',
      options: [
        'La consommation de batterie des appareils',
        'L\'inférence d\'informations sensibles sur les habitudes et comportements',
        'Les erreurs de positionnement',
        'Le coût des services de géolocalisation'
      ],
      correctAnswer: 1,
      explanation: 'Le principal risque est l\'inférence d\'informations sensibles : les données de localisation révèlent les habitudes, lieux fréquentés, et permettent de déduire l\'état de santé, religion, situation financière, etc.'
    },
    {
      id: 'q6',
      question: 'Dans une Smart City, que signifie V2X ?',
      options: [
        'Vehicle to X-ray (contrôle technique)',
        'Vehicle to Everything (communication véhicule-environnement)',
        'Virtual to eXtended (réalité augmentée)',
        'Version to eXecution (déploiement logiciel)'
      ],
      correctAnswer: 1,
      explanation: 'V2X signifie Vehicle-to-Everything : les communications entre véhicules et leur environnement (autres véhicules, infrastructure, piétons, réseau) pour améliorer sécurité et efficacité.'
    },
    {
      id: 'q7',
      question: 'Quel algorithme est couramment utilisé pour calculer le plus court chemin en navigation GPS ?',
      options: [
        'Bubble sort',
        'Dijkstra ou A*',
        'Quick sort',
        'Binary search'
      ],
      correctAnswer: 1,
      explanation: 'Les algorithmes de Dijkstra et A* sont utilisés pour trouver le plus court chemin dans un graphe, A* étant plus efficace car il utilise une heuristique pour diriger la recherche vers l\'objectif.'
    }
  ],
  sources: [
    'Kaplan, E.D., Hegarty, C.J. (2017). Understanding GPS/GNSS: Principles and Applications. Artech House.',
    'Longley, P.A., Goodchild, M.F., Maguire, D.J., Rhind, D.W. (2015). Geographic Information Science and Systems. Wiley.',
    'European Global Navigation Satellite Systems Agency (GSA). (2019). GNSS Market Report Issue 6.',
    'Zuboff, S. (2019). The Age of Surveillance Capitalism. PublicAffairs.',
    'Batty, M. (2013). The New Science of Cities. MIT Press.',
    'Townsend, A.M. (2013). Smart Cities: Big Data, Civic Hackers, and the Quest for a New Utopia. Norton.',
    'European Commission. (2020). Digital Single Market Strategy for Europe.',
    'CNIL. (2017). La géolocalisation. Commission Nationale de l\'Informatique et des Libertés.',
    'UN-Habitat. (2020). World Cities Report 2020: The Value of Sustainable Urbanization.',
    'ITU-T. (2014). Smart sustainable cities: An analysis of definitions. International Telecommunication Union.',
    'IEEE. (2014). IEEE Guide for Smart Grid Interoperability of Energy Technology and Information Technology.',
    'McKinsey Global Institute. (2018). Smart cities: Digital solutions for a more livable future.'
  ]
};