import type { Module } from '../types/snt';
import { YOUTUBE_URLS } from './youtube-urls';

export const intelligenceArtificielleModule: Module = {
  id: 'intelligence-artificielle',
  title: 'Intelligence Artificielle',
  description: 'IA, apprentissage automatique et impact sur la société',
  objectives: [
    'Comprendre les concepts fondamentaux de l\'intelligence artificielle',
    'Distinguer les différents types d\'apprentissage automatique',
    'Analyser les applications concrètes de l\'IA dans la société',
    'Évaluer les enjeux éthiques et sociétaux de l\'IA',
    'Comprendre les limites actuelles de l\'intelligence artificielle'
  ],
  sections: [
    {
      id: 'histoire-ia',
      title: 'Histoire et concepts fondamentaux',
      type: 'text',
      content: `## Les origines de l'Intelligence Artificielle

### Naissance du concept (1940-1960)
L'Intelligence Artificielle naît de la convergence de plusieurs disciplines scientifiques dans les années 1940-1950.

**Événements fondateurs :**
- **1943** : McCulloch et Pitts créent le premier modèle mathématique du neurone artificiel (McCulloch & Pitts, 1943)
- **1950** : Alan Turing propose le célèbre "Test de Turing" dans son article "Computing Machinery and Intelligence" (Turing, 1950)
- **1956** : Conférence de Dartmouth organisée par John McCarthy qui forge le terme "Intelligence Artificielle" (McCarthy et al., 1955)

### Les premiers programmes (1950-1970)
- **1951** : Premier programme d'IA, Ferranti Mark 1, joue aux dames
- **1966** : ELIZA de Joseph Weizenbaum, premier chatbot psychothérapeute (Weizenbaum, 1966)
- **1969** : Première démonstration de résolution automatique de problèmes avec STRIPS (Fikes & Nilsson, 1971)

### L'hiver de l'IA (1970-1980)
Période de désillusion due aux limitations techniques :
- Puissance de calcul insuffisante
- Problème de l'explosion combinatoire
- Surévaluation des premières promesses

### Renaissance avec l'apprentissage automatique (1980-2000)
- **1986** : Redécouverte de l'algorithme de rétropropagation pour les réseaux de neurones (Rumelhart et al., 1986)
- **1997** : Deep Blue d'IBM bat le champion du monde d'échecs Garry Kasparov (Campbell et al., 2002)

### L'ère moderne (2000-aujourd'hui)
- **2006** : Geoffrey Hinton révolutionne l'apprentissage profond (deep learning) (Hinton & Salakhutdinov, 2006)
- **2012** : AlexNet révolutionne la reconnaissance d'images (Krizhevsky et al., 2012)
- **2016** : AlphaGo de DeepMind bat le champion du monde de Go Lee Sedol (Silver et al., 2016)
- **2022** : ChatGPT popularise l'IA générative auprès du grand public (OpenAI, 2022)`,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      imageSource: 'Photo par Google DeepMind sur Unsplash',
      video: {
        url: YOUTUBE_URLS.IA_INTRODUCTION,
        title: 'C\'est quoi l\'intelligence artificielle ?',
        channel: '1 jour, 1 question',
        duration: '1:42',
        description: 'Vidéo pédagogique française qui explique simplement ce qu\'est l\'intelligence artificielle, son fonctionnement et ses applications. Animation claire et accessible.'
      }
    },
    {
      id: 'types-ia',
      title: 'Types d\'IA et apprentissage automatique',
      type: 'text',
      content: `## Classification des systèmes d'IA

### Types d'Intelligence Artificielle
#### IA faible (ANI - Artificial Narrow Intelligence)
- **Définition** : Systèmes spécialisés dans une tâche spécifique
- **Exemples actuels** : Reconnaissance vocale (Siri, Alexa), recommandations (Netflix, Spotify), traduction automatique (Google Translate)
- **Caractéristiques** : Performance humaine ou supérieure dans un domaine restreint

#### IA forte (AGI - Artificial General Intelligence)
- **Définition** : Intelligence équivalente à l'intelligence humaine dans tous les domaines
- **Statut** : Objectif théorique non encore atteint
- **Défis** : Conscience, créativité, adaptation généralisée

#### Super-Intelligence (ASI)
- **Définition** : Intelligence dépassant largement les capacités humaines
- **Débat** : Opportunité ou menace existentielle selon les experts (Bostrom, 2014)

### Méthodes d'apprentissage automatique

#### 1. Apprentissage supervisé
**Principe** : Apprendre à partir d'exemples étiquetés (données d'entrainement avec réponses connues)

**Applications :**
- **Classification** : Détection de spam email (précision ~99.9% selon Google, 2021)
- **Régression** : Prédiction de prix immobiliers
- **Reconnaissance d'images** : Diagnostic médical par imagerie (Li et al., 2018)

**Algorithmes principaux :**
- Réseaux de neurones : Inspirés du cerveau humain avec couches interconnectées
- Machines à vecteurs de support (SVM) : Séparation optimale des classes
- Arbres de décision : Règles logiques hiérarchiques

#### 2. Apprentissage non supervisé
**Principe** : Découvrir des structures cachées dans des données non étiquetées

**Applications :**
- **Clustering** : Segmentation client, groupement de gènes similaires
- **Réduction de dimensionnalité** : Visualisation de données complexes
- **Détection d'anomalies** : Fraude bancaire, cybersécurité

**Algorithmes :**
- K-means : Partitionnement en k groupes
- Analyse en composantes principales (ACP) : Réduction de dimensions
- Réseaux de neurones génératifs (GAN) : Création de contenu artificiel

#### 3. Apprentissage par renforcement
**Principe** : Apprendre par essais-erreurs avec un système de récompenses/punitions

**Applications :**
- **Jeux** : AlphaGo (jeu de Go), OpenAI Five (Dota 2)
- **Robotique** : Navigation autonome, manipulation d'objets
- **Optimisation** : Gestion de trafic, allocation de ressources

**Mécanisme :**
- Agent : Système qui prend des décisions
- Environnement : Contexte dans lequel l'agent évolue
- Récompense : Signal de feedback sur la qualité des actions`,
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
      imageSource: 'Photo par Possessed Photography sur Unsplash'
    },
    {
      id: 'applications',
      title: 'Applications concrètes de l\'IA',
      type: 'text',
      content: `## L'IA dans notre quotidien

### Santé et médecine
#### Diagnostic médical
- **Imagerie médicale** : Watson for Oncology d'IBM aide au diagnostic du cancer avec 96% de précision (Somashekhar et al., 2018)
- **Radiologie** : Détection de pneumonie sur radiographies thoraciques avec performance égale aux radiologues (Rajpurkar et al., 2017)
- **Dermatologie** : Classification des lésions cutanées avec précision supérieure aux dermatologues (Esteva et al., 2017)

#### Découverte de médicaments
- **AlphaFold** de DeepMind prédit la structure 3D des protéines, révolutionnant la recherche pharmaceutique (Jumper et al., 2021)
- **Réduction des délais** : De 10-15 ans à 3-5 ans pour développer un nouveau médicament

### Transport autonome
#### Véhicules autonomes
**Niveaux d'autonomie** (SAE International, 2021) :
- **Niveau 0** : Aucune automatisation
- **Niveau 3** : Automatisation conditionnelle (Tesla Autopilot)
- **Niveau 5** : Automatisation complète (objectif à long terme)

**Technologies clés :**
- **Vision par ordinateur** : Reconnaissance d'objets, piétons, panneaux
- **Capteurs LIDAR** : Cartographie 3D en temps réel
- **Apprentissage par renforcement** : Adaptation aux situations imprévisibles

#### Statistiques sécuritaires
- **Tesla** : 10x moins d'accidents avec Autopilot activé selon les données constructeur (Tesla, 2023)
- **Waymo** : Plus de 20 millions de kilomètres parcourus en conduite autonome (Waymo, 2023)

### Commerce et recommandations
#### Systèmes de recommandation
- **Netflix** : 80% du contenu visionné provient des recommandations IA (Gomez-Uribe & Hunt, 2016)
- **Amazon** : 35% des ventes générées par l'algorithme de recommandation (McKinsey, 2021)
- **Spotify** : Découverte musicale personnalisée avec 4 milliards de playlists générées (Spotify, 2023)

#### Traitement du langage naturel
- **Traduction automatique** : Google Translate supporte 108 langues avec 143 milliards de mots traduits quotidiennement (Google, 2023)
- **Assistants vocaux** : 4.2 milliards d'assistants numériques utilisés mondialement (Juniper Research, 2023)

### Finance et assurance
#### Trading algorithmique
- **75% des transactions** sur les marchés financiers sont automatisées (Bank for International Settlements, 2019)
- **Analyse de sentiment** : Impact des réseaux sociaux sur les cours boursiers

#### Détection de fraude
- **Taux de détection** : 95% des fraudes détectées automatiquement vs 45% manuellement (Nilson Report, 2022)
- **Économies** : 12 milliards d'euros de pertes évitées annuellement en Europe (European Banking Authority, 2023)`,
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
      imageSource: 'Photo par Aideal Hwa sur Unsplash'
    },
    {
      id: 'enjeux-ethiques',
      title: 'Enjeux éthiques et sociétaux',
      type: 'text',
      content: `## Les défis éthiques de l'IA

### Biais et discrimination algorithmique
#### Sources de biais
- **Données d'entraînement** : Reflet des inégalités historiques et sociales
- **Biais de sélection** : Sous-représentation de certains groupes
- **Biais de confirmation** : Renforcement des stéréotypes existants

#### Exemples documentés
- **Reconnaissance faciale** : Taux d'erreur 35% plus élevé pour les femmes à peau foncée (Buolamwini & Gebru, 2018)
- **Recrutement** : Amazon abandonne son IA de recrutement discriminatoire envers les femmes (Reuters, 2018)
- **Justice pénale** : COMPAS sureval ue le risque de récidive des prévenus afro-américains (ProPublica, 2016)

### Impact sur l'emploi
#### Automatisation des tâches
**Emplois menacés** selon Oxford Economics (2019) :
- **20 millions d'emplois manufacturiers** d'ici 2030
- **40% des emplois** potentiellement automatisables (Frey & Osborne, 2017)

**Secteurs les plus impactés :**
- Transport : Conducteurs, livreurs
- Finance : Comptables, analystes junior
- Services : Téléopérateurs, caissiers

**Nouveaux emplois créés :**
- Data scientists, ingénieurs IA
- Éthiciens en technologie
- Spécialistes en IA explicable

### Vie privée et surveillance
#### Collecte de données massives
- **Reconnaissance faciale** : 1 milliard de personnes identifiées quotidiennement en Chine (Human Rights Watch, 2021)
- **Profilage comportemental** : Prédiction des intentions d'achat, opinions politiques
- **Score social** : Système chinois de crédit social basé sur le comportement (Liang et al., 2018)

### Transparence et explicabilité
#### IA "boîte noire"
- **Deep learning** : Millions de paramètres incompréhensibles pour l'humain
- **Droit à l'explication** : RGPD européen exige la transparence des décisions automatisées
- **IA explicable (XAI)** : Recherche pour rendre l'IA interprétable (Arrieta et al., 2020)

### Régulation et gouvernance
#### Initiatives réglementaires
- **Union Européenne** : AI Act, première loi mondiale sur l'IA (2024)
- **États-Unis** : Executive Order on AI (Biden, 2023)
- **UNESCO** : Recommandation sur l'éthique de l'IA (2021)

#### Principes éthiques
1. **Bénéfice humain** : L'IA doit servir l'humanité
2. **Équité** : Éviter les discriminations
3. **Responsabilité** : Traçabilité des décisions
4. **Transparence** : Compréhension du fonctionnement
5. **Respect de la vie privée** : Protection des données personnelles`,
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800',
      imageSource: 'Photo par Markus Spiske sur Unsplash'
    },
    {
      id: 'visualisation-algorithmes',
      title: 'Visualisation : Algorithmes d\'apprentissage',
      type: 'simulator',
      content: `## Comprendre les algorithmes par la visualisation

Cette section vous permet d'explorer visuellement le fonctionnement des algorithmes fondamentaux utilisés en intelligence artificielle et en informatique.

### Algorithmes disponibles :

**1. Tri à bulles** : Algorithme de tri simple qui compare les éléments adjacents et les échange si nécessaire.

**2. Recherche binaire** : Algorithme de recherche efficace dans un tableau trié, divisant l'espace de recherche par deux à chaque étape.

**3. Réseau de neurones** : Simulation simplifiée de la propagation avant dans un réseau de neurones artificiel.

Ces visualisations interactives vous aideront à comprendre comment ces algorithmes fonctionnent étape par étape, concept essentiel pour appréhender les mécanismes sous-jacents de l'intelligence artificielle.`,
      simulator: {
        type: 'algorithm',
        title: 'Visualisateur d\'Algorithmes Interactif',
        description: 'Explorez le fonctionnement des algorithmes fondamentaux étape par étape',
        initialConfig: { 
          algorithm: 'bubble-sort',
          data: [64, 34, 25, 12, 22, 11, 90]
        }
      }
    },
    {
      id: 'limites-futur',
      title: 'Limites actuelles et perspectives',
      type: 'text',
      content: `## Les limites de l'IA actuelle

### Limites techniques
#### Consommation énergétique
- **Entraînement GPT-3** : 1287 MWh, équivalent à la consommation de 120 foyers américains pendant un an (Strubell et al., 2019)
- **Empreinte carbone** : 626 000 tonnes de CO₂ pour l'entraînement des grands modèles (Patterson et al., 2021)
- **Centre de données** : 1% de la consommation électrique mondiale dédiée à l'IA (IEA, 2022)

#### Robustesse et fiabilité
- **Attaques adverses** : Modification imperceptible d'images trompe les algorithmes (Goodfellow et al., 2014)
- **Généralisation limitée** : Performance dégradée hors du domaine d'entraînement
- **Hallucinations** : IA générative produit des informations fausses mais plausibles

### Défis scientifiques
#### Compréhension vs mémorisation
- **Perroquet stochastique** : Les LLMs reproduisent sans comprendre (Bender et al., 2021)
- **Raisonnement causal** : Difficulté à établir des relations cause-effet
- **Sens commun** : Absence de connaissance intuitive du monde physique

#### Apprentissage few-shot
- **Efficacité des données** : Humains apprennent avec moins d'exemples
- **Transfert de connaissances** : Difficulté à généraliser entre domaines
- **Apprentissage continu** : Oubli catastrophique des anciennes connaissances

### Perspectives d'avenir

#### IA frugale et durable
- **Modèles compacts** : Recherche sur la compression d'algorithmes
- **Calcul neuromorphique** : Puces inspirées du cerveau, 1000x plus efficaces
- **Edge computing** : IA embarquée réduisant les transferts de données

#### Vers l'IA générale (AGI)
**Défis techniques :**
- **Architecture unifiée** : Combiner perception, raisonnement, action
- **Conscience artificielle** : Modélisation de la conscience et des émotions
- **Créativité** : Génération d'idées véritablement nouvelles

**Estimations temporelles :**
- **2029** : AGI selon Ray Kurzweil (2005)
- **2045** : Singularité technologique hypothétique
- **Sceptiques** : AGI peut-être impossible ou très lointaine

#### Applications émergentes
- **IA quantique** : Combinaison IA et ordinateurs quantiques
- **Médecine personnalisée** : Traitements adaptés au génome individuel
- **Science augmentée** : IA assistant les chercheurs (Nobel Prize 2024 en chimie)
- **Robotique sociale** : Robots compagnons pour personnes âgées

### Recommandations pour l'avenir
1. **Éducation numérique** : Former les citoyens aux enjeux de l'IA
2. **Recherche responsable** : Intégrer l'éthique dès la conception
3. **Régulation adaptative** : Lois évoluant avec la technologie
4. **Coopération internationale** : Gouvernance mondiale de l'IA
5. **Inclusion sociale** : Démocratiser l'accès aux bénéfices de l'IA`,
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
      imageSource: 'Photo par Samuele Errico Piccarini sur Unsplash'
    }
  ],
  quiz: [
    {
      id: 'ia-q1',
      question: "Qui a organisé la conférence de Dartmouth en 1956 qui a donné naissance au terme 'Intelligence Artificielle' ?",
      options: [
        "Alan Turing",
        "John McCarthy",
        "Marvin Minsky",
        "Claude Shannon"
      ],
      correctAnswer: 1,
      explanation: "John McCarthy a organisé la conférence de Dartmouth en 1956 et a forgé le terme 'Intelligence Artificielle'. Cette conférence est considérée comme l'acte de naissance officiel de l'IA en tant que discipline scientifique."
    },
    {
      id: 'ia-q2',
      question: "Quel type d'apprentissage automatique utilise des données étiquetées pour entraîner un modèle ?",
      options: [
        "Apprentissage non supervisé",
        "Apprentissage par renforcement",
        "Apprentissage supervisé",
        "Apprentissage adversarial"
      ],
      correctAnswer: 2,
      explanation: "L'apprentissage supervisé utilise des données d'entraînement étiquetées, c'est-à-dire des exemples avec les bonnes réponses connues, pour entraîner le modèle à faire des prédictions correctes."
    },
    {
      id: 'ia-q3',
      question: "Selon les données Tesla, quel est le facteur de réduction des accidents avec l'Autopilot activé ?",
      options: [
        "2x moins d'accidents",
        "5x moins d'accidents",
        "10x moins d'accidents",
        "Aucune différence significative"
      ],
      correctAnswer: 2,
      explanation: "Selon les données communiquées par Tesla en 2023, il y aurait 10 fois moins d'accidents lorsque l'Autopilot est activé comparé à la conduite manuelle, bien que ces chiffres soient débattus par les experts indépendants."
    },
    {
      id: 'ia-q4',
      question: "Quel pourcentage du contenu visionné sur Netflix provient des recommandations de l'IA ?",
      options: [
        "35%",
        "50%",
        "65%",
        "80%"
      ],
      correctAnswer: 3,
      explanation: "Selon Netflix, 80% du contenu visionné par les utilisateurs provient des recommandations générées par leurs algorithmes d'IA, démontrant l'efficacité de leurs systèmes de personnalisation."
    },
    {
      id: 'ia-q5',
      question: "Quelle est la principale limitation des grands modèles de langage (LLM) actuelle ?",
      options: [
        "Vitesse de traitement trop lente",
        "Consommation mémoire excessive",
        "Production d'hallucinations (informations fausses mais plausibles)",
        "Incompatibilité avec les langues non-anglaises"
      ],
      correctAnswer: 2,
      explanation: "Les hallucinations sont un problème majeur des LLM : ils peuvent générer des informations qui semblent plausibles et cohérentes mais qui sont factuellement incorrectes, ce qui pose des défis importants pour leur fiabilité."
    }
  ],
  sources: [
    "McCulloch, W. S., & Pitts, W. (1943). A logical calculus of the ideas immanent in nervous activity. The bulletin of mathematical biophysics, 5(4), 115-133.",
    "Turing, A. M. (1950). Computing machinery and intelligence. Mind, 59(236), 433-460.",
    "McCarthy, J., Minsky, M. L., Rochester, N., & Shannon, C. E. (1955). A proposal for the Dartmouth summer research project on artificial intelligence.",
    "Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). Learning representations by back-propagating errors. Nature, 323(6088), 533-536.",
    "Silver, D., et al. (2016). Mastering the game of Go with deep neural networks and tree search. Nature, 529(7587), 484-489.",
    "Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet classification with deep convolutional neural networks. Communications of the ACM, 60(6), 84-90.",
    "OpenAI. (2022). ChatGPT: Optimizing Language Models for Dialogue. https://openai.com/blog/chatgpt/",
    "Bostrom, N. (2014). Superintelligence: Paths, dangers, strategies. Oxford University Press.",
    "Buolamwini, J., & Gebru, T. (2018). Gender shades: Intersectional accuracy disparities in commercial gender classification. Conference on fairness, accountability and transparency, 77-91.",
    "Frey, C. B., & Osborne, M. A. (2017). The future of employment: How susceptible are jobs to computerisation? Technological forecasting and social change, 114, 254-280.",
    "Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and policy considerations for deep learning in NLP. Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, 3645-3650.",
    "Jumper, J., et al. (2021). Highly accurate protein structure prediction with AlphaFold. Nature, 596(7873), 583-589.",
    "European Parliament. (2024). Artificial Intelligence Act. Official Journal of the European Union.",
    "UNESCO. (2021). Recommendation on the Ethics of Artificial Intelligence. General Conference, 41st session.",
    "Goodfellow, I. J., Shlens, J., & Szegedy, C. (2014). Explaining and harnessing adversarial examples. arXiv preprint arXiv:1412.6572."
  ]
};