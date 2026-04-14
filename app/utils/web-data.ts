import type { Module } from '../types/snt';
import { YOUTUBE_URLS } from './youtube-urls';

export const webModule: Module = {
  id: 'web',
  title: 'Le Web',
  description: 'Pages web, langages HTML/CSS, moteurs de recherche et services en ligne',
  objectives: [
    'Comprendre la différence entre Internet et le Web',
    'Maîtriser les langages HTML et CSS',
    'Connaître le fonctionnement des moteurs de recherche',
    'Analyser les modèles économiques du Web',
    'Comprendre les enjeux de confidentialité en ligne'
  ],
  sections: [
    {
      id: 'introduction',
      title: 'Internet vs Web : quelle différence ?',
      type: 'text',
      content: `
## Distinguer Internet et le Web : Une confusion fréquente

### Internet : l'infrastructure globale

**Définition technique**
Internet est le réseau informatique mondial qui interconnecte des milliards d'appareils à travers des protocoles standardisés. C'est l'infrastructure physique et logique qui permet la communication entre machines distantes.

**Composants d'Internet :**
- **Infrastructure physique** : Câbles sous-marins, fibres optiques, satellites, routeurs
- **Protocoles** : TCP/IP, DNS, BGP pour le routage
- **Fournisseurs d'accès** : Orange, Free, SFR qui donnent accès au réseau
- **Organismes de gouvernance** : ICANN pour les noms de domaine, IETF pour les standards

**Analogie urbaine** : Internet est comme le réseau de transport d'une métropole mondiale :
- Les **autoroutes** = câbles sous-marins et fibres optiques principales
- Les **routes nationales** = réseaux nationaux des opérateurs télécoms
- Les **rues locales** = réseaux locaux (Wi-Fi, Ethernet domestique)
- Les **panneaux de signalisation** = protocoles de routage qui dirigent les données

### Le Web : un service parmi d'autres sur Internet

**Le World Wide Web (WWW)**
Inventé en 1989 par Tim Berners-Lee au CERN, le Web est UN service qui utilise Internet comme infrastructure. Il représente environ 25% du trafic Internet total selon Sandvine (2024).

**Le Web dans l'écosystème Internet :**

**Répartition du trafic Internet par service (données Sandvine 2024) :**
- Streaming vidéo (Netflix, YouTube) : 60%
- Web (HTTP/HTTPS) : 25%
- Jeux en ligne : 7%
- Réseaux sociaux : 4%
- Email et messagerie : 2%
- P2P et torrents : 1%
- Autres services : 1%

**Autres services utilisant Internet (hors Web) :**
- **Email** : Protocoles SMTP, POP3, IMAP
- **Transfert de fichiers** : FTP, SFTP
- **Messagerie instantanée** : WhatsApp, Telegram, Discord
- **Jeux en ligne** : Protocoles dédiés, faible latence
- **Streaming** : RTMP, HLS, DASH
- **VoIP** : Skype, Teams, appels téléphoniques IP
- **Cryptomonnaies** : Bitcoin, Ethereum nodes
- **IoT** : Objets connectés, domotique

{{DIAGRAM:WebDiagram:web-stack}}

### Évolution historique : Du Web statique au Web dynamique

**Web 1.0 (1989-2004) : L'ère documentaire**

**Caractéristiques techniques :**
- **Pages statiques** : HTML pur, contenu fixe
- **Unidirectionnel** : Consultation passive, pas d'interaction
- **Technologies** : HTML 2.0-4.01, CSS1, JavaScript naissant
- **Hébergement** : Serveurs web simples (Apache, IIS)
- **Connexions** : Modem 56k, premiers ADSL 512kbps

**Sites emblématiques de l'époque :**
- **1991** : Première page web info.cern.ch (toujours en ligne)
- **1994** : Yahoo! annuaire web manuel
- **1995** : Amazon (uniquement librairie en ligne)
- **1996** : Altavista moteur de recherche
- **1998** : Google (interface minimaliste révolutionnaire)

**Limitations du Web 1.0 :**
- Mise à jour manuelle des contenus
- Pas d'interaction utilisateur (forums très basiques)
- Design rudimentaire (tableaux HTML pour la mise en page)
- Référencement artisanal (balises meta, soumission manuelle)

**Web 2.0 (2004-2010) : La révolution participative**

**Paradigme shift :**
Le terme Web 2.0, popularisé par Tim O'Reilly en 2004, marque la transition vers un web participatif où les utilisateurs deviennent créateurs de contenu.

**Innovations techniques clés :**
- **AJAX** (Asynchronous JavaScript and XML) : Mise à jour partielle des pages
- **APIs REST** : Communication standardisée entre services
- **CSS avancé** : Positionnement flottant, box model moderne
- **Bases de données dynamiques** : MySQL, PostgreSQL intégrées
- **Framework MVC** : Séparation logique/présentation/données

**Plateformes révolutionnaires :**
- **2003** : MySpace - Premier réseau social de masse
- **2004** : Facebook - Réseau social universitaire puis mondial
- **2005** : YouTube - Démocratisation de la vidéo en ligne
- **2006** : Twitter - Microblogging et information temps réel
- **2006** : Wikipedia - Intelligence collective et édition collaborative

**Web 3.0 et au-delà (2010-présent) : Intelligence et décentralisation**

**Web sémantique et IA :**
- **Métadonnées structurées** : Schema.org, JSON-LD
- **Intelligence artificielle** : Recommandations, chatbots, personnalisation
- **Big Data** : Analyse comportementale, prédictions
- **APIs intelligentes** : GraphQL, webhooks temps réel

**Technologies émergentes :**
- **Progressive Web Apps (PWA)** : Applications web = applications natives
- **WebAssembly (WASM)** : Performances natives dans le navigateur
- **Blockchain web** : NFT, DeFi, applications décentralisées
- **WebXR** : Réalité virtuelle/augmentée dans le navigateur

### Architecture technique moderne du Web

**Protocole HTTP : Évolution constante**

{{DIAGRAM:WebDiagram:http-flow}}

**HTTP/1.1 (1997-2015) : Le standard durable**
- **Connexions persistantes** : Keep-Alive évite reconnexions multiples
- **Pipeline requests** : Requêtes multiples sans attendre réponses
- **Chunked encoding** : Transfert sans connaître taille finale
- **Virtual hosting** : Plusieurs sites sur une IP via header Host

**HTTP/2 (2015-présent) : Performance et multiplexage**
- **Multiplexage binaire** : Plusieurs requêtes simultanées sur une connexion
- **Server Push** : Serveur envoie ressources avant que client les demande
- **Compression headers HPACK** : Réduction redondance en-têtes
- **Priorisation streams** : Gestion priorité ressources critiques

**Adoption HTTP/2 :**
- **2024** : 50% des sites majeurs utilisent HTTP/2
- **Gains performances** : 15-20% réduction temps chargement moyen
- **Complexité** : Nécessite serveurs et CDN compatibles

**HTTP/3 et QUIC (2022-futur) : Révolution transport**
- **QUIC sur UDP** : Évite limitations TCP (Head-of-line blocking)
- **0-RTT Connection** : Connexion instantanée clients connus
- **Résistance pannes réseau** : Migration connexion lors changement IP
- **Adoption progressive** : Google, Cloudflare, Facebook early adopters

### Langages fondamentaux : HTML, CSS, JavaScript

**HTML5 : Structure sémantique moderne**

{{DIAGRAM:WebDiagram:html-structure}}

**Évolution HTML :**
- **HTML 1.0 (1993)** : 18 balises de base
- **HTML 4.01 (1999)** : 91 balises, standard stable 15 ans
- **XHTML (2000-2009)** : Syntaxe XML stricte, échec adoption
- **HTML5 (2014-présent)** : 142 balises, APIs JavaScript intégrées

**Nouveautés sémantiques HTML5 :**
- **Balises structurantes** : <header>, <nav>, <main>, <section>, <aside>, <footer>
- **Contenu multimedia** : <video>, <audio> sans plugins
- **Formulaires avancés** : &lt;input type="date"&gt;, &lt;input type="email"&gt;, etc.
- **APIs JavaScript** : Géolocalisation, LocalStorage, Canvas, WebGL

**Impact SEO et accessibilité :**
- **Moteurs de recherche** : Meilleure compréhension structure contenu
- **Screen readers** : Navigation facilitée pour malvoyants
- **Microformats** : Schema.org pour données structurées

**CSS3 : Révolution visuelle et responsive**

{{DIAGRAM:WebDiagram:css-box-model}}

**Évolutions majeures CSS :**
- **CSS1 (1996)** : Propriétés de base (couleurs, polices, marges)
- **CSS2.1 (2011)** : Positionnement, z-index, media types
- **CSS3 (2012-présent)** : Modules séparés, animations, flexbox, grid

**Modules CSS3 révolutionnaires :**
- **Flexbox** : Alignement flexible une dimension
- **CSS Grid** : Layout bidimensionnel complexe
- **Animations** : Transitions et keyframes sans JavaScript
- **Responsive** : Media queries adaptation écrans
- **Variables CSS** : Propriétés personnalisées dynamiques

**Méthodologies CSS modernes :**
- **BEM** (Block Element Modifier) : Nommage structuré classes
- **Atomic CSS** : Utilities classes (Tailwind CSS)
- **CSS-in-JS** : Styled-components, emotion pour React
- **PostCSS** : Preprocessing modulaire

{{DIAGRAM:WebDiagram:responsive-design}}

**JavaScript : De script basique à langage universel**

**Évolution JavaScript :**
- **JavaScript 1.0 (1995)** : Interactivité basique Netscape
- **AJAX (2005)** : XMLHttpRequest révolutionne UX
- **ES5 (2009)** : JSON, strict mode, méthodes Array
- **ES6/ES2015 (2015)** : Classes, modules, arrow functions, Promises
- **ES2017-2024+** : Async/await, modules ES, optional chaining

**Écosystème JavaScript moderne :**
- **Runtime** : Node.js (serveur), Deno (sécurisé), Bun (performances)
- **Frameworks frontend** : React, Vue.js, Angular, Svelte
- **Build tools** : Webpack, Vite, Parcel, esbuild
- **Superset** : TypeScript (typage statique)

**Performance et optimisation :**
- **V8 engine** : JIT compilation, optimisations automatiques
- **Bundle splitting** : Code splitting dynamique
- **Tree shaking** : Élimination code mort
- **WebAssembly** : Code natif dans navigateur`,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      imageSource: 'Photo par NASA sur Unsplash',
      video: {
        url: YOUTUBE_URLS.WEB_DEVELOPPEMENT,
        title: 'C\'est quoi Internet ?',
        channel: '1 jour, 1 question',
        duration: '1:42',
        description: 'Vidéo pédagogique française qui explique la différence entre Internet et le Web de manière simple et accessible. Animation claire pour tous les âges.'
      }
    },
    {
      id: 'html-css',
      title: 'HTML et CSS : les langages du Web',
      type: 'text',
      content: `## HTML : la structure et l'âme du Web

### Évolution d'HTML : De document simple à application complexe

**HTML 1.0 (1991) - L'invention révolutionnaire**
Tim Berners-Lee crée un langage simple avec 18 balises seulement :
- <title>\, \<h1>\ à \<h6>\, \<p>\, \<a>\, \<ul>\, \<li>- Objectif : Structurer des documents scientifiques avec liens hypertextes
- Révolution : Premier système permettant de naviguer entre documents distants

**HTML 2.0 (1995) - Standardisation**
- **RFC 1866** : Première spécification officielle par l'IETF
- Ajout des formulaires : \<form>\, \<input>\, \<select>- Balises images : \<img>\ révolutionne l'expérience utilisateur

**HTML 3.2 (1997) - Enrichissement visuel**
- Balises de présentation : \<font>\, \<center>\, \<bgcolor>- Tableaux complexes : \<table>\, \<tr>\, \<td>\ pour la mise en page
- Problème : Mélange structure et présentation

**HTML 4.01 (1999) - Séparation des préoccupations**
- **Principe fondamental** : HTML pour la structure, CSS pour la présentation
- Dépréciation des balises de présentation
- Introduction des \id\ et \class\ pour CSS
- Conformité W3C stricte

**XHTML (2000-2009) - Rigueur XML**
- HTML reformulé selon les règles XML
- Balises obligatoirement fermées : \<br />\, \<img />- Attributs entre guillemets obligatoires
- Échec relatif : Trop contraignant pour les développeurs

**HTML5 (2014-aujourd'hui) - Renaissance moderne**
- **Nouveauté majeure** : Balises sémantiques et API JavaScript
- **Support multimédia natif** : \<video>\, \<audio>\ sans plugins
- **APIs modernes** : Canvas, Géolocalisation, Storage local
- **Responsive design** : Adaptation automatique aux écrans

### Anatomie d'un document HTML5 moderne

**Exemple de structure HTML5 moderne avec balises sémantiques**

Une page HTML5 moderne comprend :
- **En-tête de document** : Déclaration DOCTYPE, métadonnées pour le SEO et les réseaux sociaux
- **Structure sémantique** : Utilisation des balises <header>, <nav>, <main>, <article>, <section>, <footer>
- **Navigation dynamique** : Menu adaptatif généré automatiquement
- **Contenu structuré** : Articles avec titres, paragraphes, images avec légendes
- **Métadonnées avancées** : Open Graph pour le partage sur réseaux sociaux, viewport pour le responsive
- **Accessibilité** : Attributs alt pour les images, balise time pour les dates

### Balises HTML5 sémantiques : Au-delà des div

#### Structure de page
- **\<header>\** : En-tête de page ou section (logo, navigation)
- **\<nav>\** : Navigation principale ou secondaire
- **\<main>\** : Contenu principal unique de la page
- **\<article>\** : Contenu autonome (article blog, produit e-commerce)
- **\<section>\** : Section thématique avec titre
- **\<aside>\** : Contenu tangentiel (sidebar, publicités)
- **\<footer>\** : Pied de page avec infos légales/contact

#### Contenu enrichi
- **\<figure>\ + \<figcaption>\** : Images, diagrammes avec légendes
- **\<time>\** : Dates et heures (attribut \datetime\ pour machines)
- **\<address>\** : Informations de contact de l'auteur
- **\<details>\ + \<summary>\** : Contenu pliable/dépliable
- **\<mark>\** : Texte surligné pour recherche
- **\<progress>\** : Barres de progression

#### Multimédia natif
- **\<video>\** : Vidéos avec contrôles natifs, sous-titres WebVTT
- **\<audio>\** : Audio avec fallbacks multiples formats
- **\<canvas>\** : Graphiques 2D/3D programmables en JavaScript
- **\<svg>\** : Graphiques vectoriels intégrés

## CSS : De la décoration à l'expérience utilisateur

### Histoire de CSS : 30 ans d'évolution

**CSS 1 (1996) - Les bases**
- Séparation HTML/CSS révolutionnaire
- Propriétés basiques : couleurs, polices, marges
- Sélecteurs simples : éléments, classes, IDs

**CSS 2.1 (1998-2011) - Maturité**
- **Positionnement** : \relative\, \absolute\, \fixed- **Box model** : margin, border, padding, content
- **Media queries** : Adaptation aux différents médias (écran, impression)
- **Pseudo-classes** : \:hover\, \:focus\, \:nth-child()
**CSS 3 (2011-aujourd'hui) - Renaissance créative**
- **Modules séparés** : Animations, Flexbox, Grid, Transitions
- **Animations** : \@keyframes\, \transition\, \transform- **Layout modernes** : Flexbox (2012), CSS Grid (2017)
- **Responsive design** : Media queries avancées, \clamp()\, \calc()
### Syntaxe CSS moderne : Plus qu'une simple décoration

**Exemple de génération CSS moderne avec variables et responsive design**

Un générateur CSS moderne peut créer automatiquement :
- **Variables CSS personnalisées** : Couleurs, espacements, polices définies une seule fois
- **Grille CSS Grid** : Layout complexe avec zones nommées (header, sidebar, main, aside, footer)
- **Media queries responsives** : Adaptation automatique aux écrans mobiles et préférences utilisateur
- **Animations modernes** : Transitions fluides avec courbes de Bézier personnalisées
- **Mode sombre automatique** : Détection des préférences système et adaptation des couleurs
- **Éléments réutilisables** : Classes utilitaires pour centrage parfait et effets de survol

### Révolutions CSS modernes

#### 1. CSS Grid (2017) - Layout bidimensionnel
**Avant Grid** : Floats, positionnement absolu, hacks avec tables
**Avec Grid** : Contrôle précis en 2D, alignements parfaits, responsive naturel

**Exemple pratique - Layout dashboard :**
**Exemple de dashboard responsive avec CSS Grid**

Un dashboard moderne utilise CSS Grid pour créer :
- **Grille adaptive** : Fonction CSS qui s'adapte automatiquement à la taille d'écran
- **Widgets flexibles** : Conteneurs qui peuvent occuper 1, 2 ou 3 colonnes selon leur importance
- **Effets visuels** : Ombres portées, transitions douces et animations de survol
- **Calcul automatique** : Disposition optimisée selon la largeur d'écran disponible
- **Responsive naturel** : Les widgets se réorganisent automatiquement sur mobile et tablette

#### 2. Flexbox (2012) - Layout unidimensionnel parfait
**Cas d'usage** : Navigation, centrage, distribution d'espace
**Superpouvoir** : \justify-content\ et \align-items\ pour alignements parfaits

#### 3. Variables CSS (2015) - Maintenance simplifiée
**Avant** : Répétition de valeurs, maintenance difficile
**Maintenant** : Thèmes dynamiques, cohérence garantie

#### 4. Animations CSS (2011) - Interfaces vivantes
**Générateur d'animations CSS avancées**

Un système d'animation CSS moderne peut créer automatiquement :
- **Animations de transition** : Slide in depuis les 4 directions (gauche, droite, haut, bas)
- **Effets de fondu** : Fade in/out avec délais personnalisables
- **Animations de rebond** : Effets bounce avec courbes de Bézier complexes
- **Timing functions** : Différentes courbes d'animation (ease, linear, cubic-bezier personnalisés)
- **États d'animation** : Gestion des états initial et final avec forwards
- **Performance optimisée** : Utilisation de transform3d pour l'accélération GPU

### Méthodologies CSS modernes

#### BEM (Block Element Modifier)
**Exemple de génération CSS avec méthodologie BEM**

La méthodologie BEM (Block Element Modifier) permet de créer :
- **Blocks** : Composants indépendants comme "card"
- **Elements** : Parties du block comme "card__title", "card__content", "card__image"
- **Modifiers** : Variations du block comme "card--featured" ou "card__title--large"

**Structure organisée automatiquement :**
- Nommage cohérent avec double underscore (__) pour les éléments
- Double tiret (--) pour les modifiers
- CSS modulaire et maintenable
- Évite les conflits de noms grâce au préfixage

**Exemple HTML généré :**
Structure d'une carte avec classes BEM :
- Conteneur principal avec class="card card--featured" (block + modifier)
- Image avec class="card__image" (élément de la carte)
- Titre avec class="card__title card__title--large" (élément + modifier)
- Contenu avec class="card__content" (élément de la carte)

#### CSS-in-JS et Utility-First
- **Styled Components** : CSS dans JavaScript
- **Tailwind CSS** : Classes utilitaires prêtes à l'emploi
- **CSS Modules** : Portée locale automatique

### Performance et bonnes pratiques CSS

#### Optimisation du rendu
1. **Critical CSS** : CSS critique inliné dans head
2. **Lazy loading** : CSS non-critique chargé après
3. **Purge CSS** : Suppression du CSS inutilisé
4. **Compression** : Minification et Gzip

#### Accessibilité
- **Contrastes** : Ratio 4.5:1 minimum (WCAG AA)
- **Focus visible** : Indicateurs pour navigation clavier
- **Reduced motion** : Respect des préférences utilisateur

**Génération de CSS accessible et respectueux des préférences utilisateur**

Un générateur de CSS accessible peut créer automatiquement :
- **Reduced motion** : Détection de prefers-reduced-motion pour désactiver les animations
- **Contraste élevé** : Media query prefers-contrast pour améliorer la lisibilité
- **Focus visible** : Styles de focus accessibles pour la navigation au clavier
- **Vérification de contraste** : Calcul automatique des ratios selon WCAG (4.5:1 minimum)
- **Préférences système** : Adaptation automatique mode sombre/clair
- **Indicateurs visuels** : Outlines et box-shadows pour l'accessibilité clavier

**Standards respectés :**
- WCAG 2.1 AA : Ratio 4.5:1 pour texte normal, 3:1 pour texte large
- WCAG 2.1 AAA : Ratio 7:1 pour accessibilité maximale
- Navigation clavier complète avec :focus-visible

### CSS et l'écosystème web moderne

#### Intégration avec JavaScript
- **CSS Custom Properties** manipulées via JS
- **Intersection Observer** + CSS pour animations on-scroll
- **Web Components** avec Shadow DOM CSS isolé

#### Outils de développement
- **Preprocesseurs** : Sass, Less (moins utilisés grâce aux variables CSS)
- **PostCSS** : Transformation CSS avec plugins
- **Frameworks** : Bootstrap 5, Tailwind CSS, Bulma
- **Design Systems** : Cohérence à l'échelle (Material Design, Human Interface Guidelines)
- **Élément** : \p { }\ (tous les paragraphes)
- **Classe** : \.nom { }\ (éléments avec class="nom")
- **ID** : \#nom { }\ (élément avec id="nom")
- **Universel** : \* { }\ (tous les éléments)

#### Sélecteurs combinés
- **Descendant** : \div p { }\ (p dans un div)
- **Enfant direct** : \div > p { }\ (p fils direct de div)
- **Frère adjacent** : \h1 + p { }\ (p après h1)

### Propriétés CSS importantes

#### Couleurs et arrière-plans
- color : couleur du texte
- background-color : couleur d'arrière-plan
- background-image : image d'arrière-plan

#### Typographie
- font-family : famille de polices
- font-size : taille de police
- font-weight : graisse (bold, normal)
- text-align : alignement du texte

#### Modèle de boîte
- width\, \height : dimensions
- margin : marge extérieure
- padding : marge intérieure
- border : bordure

#### Positionnement
- position : static, relative, absolute, fixed
- top\, \right\, \bottom\, \left : décalages
- display : block, inline, flex, grid

### CSS Grid et Flexbox

#### Flexbox (mise en page 1D)
**Générateur de layouts modernes avec Flexbox et CSS Grid**

Un système de génération de layouts peut créer automatiquement :
- **Flexbox layouts** : Centrage parfait, navigation horizontale, distribution d'espace
- **CSS Grid layouts** : Grilles personnalisables avec colonnes fixes ou fluides
- **Layouts responsifs** : Adaptation automatique mobile/desktop avec media queries
- **Templates prédéfinis** : Navigation, page principale, grille de cartes
- **Zones nommées** : grid-template-areas pour une structure claire

**Layouts générés automatiquement :**
- Centrage Flexbox parfait avec justify-content et align-items
- Navigation horizontale avec espacement distribué
- Grille 3 colonnes proportionnelles (1fr 2fr 1fr)
- Grille de cartes responsive avec auto-fit et minmax()
- Media queries intégrées pour l'adaptation mobile

#### CSS Grid (mise en page 2D)
**Exemples avancés de CSS Grid avec zones nommées et masonry**

Les techniques avancées de CSS Grid permettent de créer :
- **Zones nommées** : grid-template-areas avec "header", "nav", "main", "aside", "footer"
- **Layout masonry** : Simulation d'un effet Pinterest avec grid-auto-rows et span
- **Variables CSS dynamiques** : --row-span pour contrôler la hauteur des éléments
- **Classes utilitaires** : .small, .medium, .large pour différentes tailles
- **Analyse responsive** : Calcul automatique du nombre de colonnes selon la largeur d'écran

**Avantages des grilles nommées :**
- Structure claire et lisible dans le CSS
- Réorganisation facile avec les media queries  
- Maintenance simplifiée pour les layouts complexes
- Adaptation automatique des zones sur mobile`,
      image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800',
      imageSource: 'Photo par Michał Kubalczyk sur Unsplash'
    },
    {
      id: 'moteurs-recherche',
      title: 'Les moteurs de recherche',
      type: 'text',
      content: `## Comment fonctionnent les moteurs de recherche ?

### Les trois étapes principales

#### 1. L'exploration (Crawling)
Les **robots d'exploration** (ou "crawlers") parcourent le Web en suivant les liens de page en page.

**Principaux crawlers :**
- **Googlebot** (Google)
- **Bingbot** (Microsoft Bing)
- **Slurp** (Yahoo)

**Processus :**
1. Le robot part d'une liste d'URLs connues
2. Il télécharge chaque page
3. Il suit tous les liens trouvés sur ces pages
4. Il répète l'opération indéfiniment

#### 2. L'indexation
Les pages explorées sont analysées et stockées dans d'immenses bases de données.

**Analyse du contenu :**
- Extraction du texte et des images
- Identification des mots-clés
- Analyse de la structure (balises HTML)
- Évaluation de la qualité du contenu

**Structure de l'index :**
- Table inversée : mot → liste des pages
- Métadonnées pour chaque page
- Score de pertinence pré-calculé

#### 3. Le classement (Ranking)
Quand un utilisateur fait une recherche, l'algorithme classe les résultats par pertinence.

### Les algorithmes de Google

#### PageRank (1998)
Créé par Larry Page et Sergey Brin, fondateurs de Google.

**Principe :** Une page est importante si d'autres pages importantes pointent vers elle.

**Analogie :** Système de citations académiques - un article cité par de nombreux articles respectés est considéré comme important.

**Calcul simplifié :**
- Chaque lien = "vote" pour la page destination
- Le poids du vote dépend de l'importance de la page source
- Plus une page reçoit de "votes" importants, plus elle monte dans les résultats

#### Évolution des algorithmes Google

**Panda (2011) :** Pénalise le contenu de faible qualité
- Contenu dupliqué
- Texte généré automatiquement
- Pages avec peu de contenu original

**Penguin (2012) :** Lutte contre le spam de liens
- Liens artificiels achetés
- Réseaux de sites créés pour manipuler PageRank
- Liens de mauvaise qualité

**Hummingbird (2013) :** Comprend mieux les requêtes
- Recherche sémantique
- Compréhension du contexte
- Requêtes en langage naturel

**RankBrain (2015) :** Intelligence artificielle
- Machine learning pour comprendre les requêtes
- Adaptation aux nouvelles requêtes jamais vues
- Amélioration continue des résultats

### Types de recherche

#### Recherche organique
Résultats "naturels" basés sur la pertinence du contenu.

#### Recherche payante (SEA)
**Google Ads, Bing Ads :** Annonces achetées qui apparaissent en haut des résultats.

**Modèle d'enchères :**
- Les annonceurs enchérissent sur des mots-clés
- Le coût dépend de la concurrence
- Position déterminée par l'enchère × qualité de l'annonce

#### Recherche universelle
Intégration de différents types de contenu :
- Images (Google Images)
- Vidéos (YouTube)
- Actualités (Google News)
- Cartes (Google Maps)
- Shopping (Google Shopping)

### Optimisation pour les moteurs de recherche (SEO)

#### SEO technique
- **Balises HTML** : \<title>\, \<meta description>\, \<h1>\-\<h6>- **URL structure** : URLs claires et descriptives
- **Vitesse de chargement** : Pages rapides favorisées
- **Mobile-friendly** : Adaptation aux smartphones

#### SEO de contenu
- **Mots-clés pertinents** : Recherche et utilisation naturelle
- **Contenu original** : Information unique et utile
- **Fraîcheur** : Mise à jour régulière
- **Longueur** : Contenu approfondi souvent mieux classé

#### SEO off-page
- **Backlinks** : Liens entrants de qualité
- **Autorité du domaine** : Réputation du site
- **Signaux sociaux** : Partages sur réseaux sociaux

### Enjeux économiques et sociétaux

#### Modèle économique
- **Revenue principal** : Publicité (Google Ads représente 80% des revenus d'Alphabet)
- **Données utilisateur** : Profiling pour cibler la publicité
- **Position dominante** : Google = 92% du marché mondial

#### Questions de neutralité
- **Personnalisation** : Résultats différents selon l'utilisateur
- **Bulle informationnelle** : Renforcement des opinions existantes
- **Manipulation** : Possibilité d'influencer l'opinion publique

#### Alternatives aux moteurs dominants
- **DuckDuckGo** : Recherche sans tracking
- **Qwant** : Moteur français respectueux de la vie privée
- **Ecosia** : Moteur qui plante des arbres
- **Startpage** : Résultats Google sans tracking`,
      image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800',
      imageSource: 'Photo par Edho Pratama sur Unsplash'
    },
    {
      id: 'services-web',
      title: 'Services et applications web',
      type: 'text',
      content: `## L'évolution des services web

### Web 1.0 : Le web statique (1990-2000)

#### Caractéristiques
- **Pages statiques** : Contenu fixe, rarement mis à jour
- **Information descendante** : Lecture seule pour les utilisateurs
- **HTML simple** : Peu d'interactivité
- **Bande passante limitée** : Connexions lentes (56k modem)

#### Exemples typiques
- Sites vitrine d'entreprises
- Annuaires en ligne
- Pages personnelles basiques
- Forums très simples

### Web 2.0 : Le web social et interactif (2000-2010)

#### Innovations techniques
- **AJAX** : Mise à jour partielle des pages sans rechargement
- **CSS avancé** : Designs plus riches et layouts complexes
- **JavaScript** : Interactivité côté client
- **Bases de données** : Contenu dynamique

#### Nouveaux usages
- **Contenu généré par les utilisateurs** (User Generated Content)
- **Réseaux sociaux** : Facebook, Twitter, LinkedIn
- **Wikis** : Wikipédia, édition collaborative
- **Blogs** : Wordpress, Blogger
- **Partage de médias** : YouTube, Flickr

#### Modèles économiques émergents
- **Publicité ciblée** : Basée sur les données utilisateur
- **Freemium** : Services gratuits + options payantes
- **Économie de l'attention** : Temps passé = monétisation

### Web 3.0 : Le web sémantique et décentralisé (2010-aujourd'hui)

#### Technologies émergentes
- **Intelligence artificielle** : Assistants vocaux, recommandations
- **Blockchain** : Décentralisation, cryptomonnaies
- **IoT** : Internet des objets connectés
- **API** : Interconnexion des services

#### Nouveaux paradigmes
- **Cloud computing** : SaaS, PaaS, IaaS
- **Progressive Web Apps** : Applications web natives
- **Single Page Applications** : Expérience fluide
- **Web components** : Composants réutilisables

## Types de services web actuels

### Services de communication
#### Email
- **Webmails** : Gmail, Outlook, Yahoo Mail
- **Fonctionnalités** : Spam filtering, organisation, intégration calendrier
- **Enjeux** : Confidentialité, chiffrement end-to-end

#### Messagerie instantanée
- **Plateformes** : WhatsApp, Telegram, Signal, Discord
- **Évolution** : Texte → Multimédia → Appels → Bots

#### Visioconférence
- **Solutions** : Zoom, Teams, Meet, Skype
- **Démocratisation** : Pandémie COVID-19
- **Intégration** : Calendriers, partage d'écran, enregistrement

### Services de contenu
#### Streaming vidéo
- **Plateformes** : YouTube, Netflix, Twitch, TikTok
- **Technologies** : Compression H.264/H.265, CDN, streaming adaptatif
- **Modèles** : Publicité, abonnement, pay-per-view

#### Streaming audio
- **Services** : Spotify, Apple Music, Deezer, Podcast
- **Algorithmes** : Recommandations personnalisées
- **Impact** : Transformation de l'industrie musicale

#### Réseaux sociaux
- **Généralistes** : Facebook, Instagram, Twitter, TikTok
- **Professionnels** : LinkedIn, GitHub
- **Spécialisés** : Pinterest (images), Goodreads (livres)

### Services de productivité
#### Suite bureautique en ligne
- **Google Workspace** : Docs, Sheets, Slides
- **Microsoft 365** : Word Online, Excel Online, PowerPoint Online
- **Avantages** : Collaboration temps réel, accès multi-device

#### Stockage cloud
- **Providers** : Google Drive, Dropbox, OneDrive, iCloud
- **Fonctionnalités** : Synchronisation, partage, sauvegarde
- **Modèles** : Freemium avec limites de stockage

#### Gestion de projet
- **Outils** : Trello, Asana, Notion, Monday.com
- **Méthodes** : Kanban, Scrum, Gantt
- **Intégrations** : APIs avec autres outils

### E-commerce et services financiers
#### Plateformes de vente
- **Marketplaces** : Amazon, eBay, Alibaba
- **Solutions** : Shopify, WooCommerce, Magento
- **Innovations** : Réalité augmentée, try-before-you-buy

#### Paiement en ligne
- **Solutions** : PayPal, Stripe, Square
- **Cryptomonnaies** : Bitcoin, Ethereum, stablecoins
- **Mobile payment** : Apple Pay, Google Pay, Samsung Pay

#### Banque en ligne
- **Néobanques** : Revolut, N26, Monzo
- **Services traditionnels** : Migration digitale
- **FinTech** : Prêts P2P, robo-advisors, crowdfunding

## Architecture des applications web modernes

### Architecture frontend
#### Frameworks JavaScript
- **React** : Bibliothèque de Facebook pour interfaces utilisateur
- **Vue.js** : Framework progressif, courbe d'apprentissage douce
- **Angular** : Framework complet de Google

#### État et données
- **State management** : Redux, Vuex, Context API
- **Fetching de données** : REST APIs, GraphQL
- **Caching** : Service workers, localStorage

### Architecture backend
#### Serveurs et APIs
- **REST APIs** : Architecture standard pour services web
- **GraphQL** : Query language flexible pour APIs
- **Microservices** : Architecture distribuée vs monolithique

#### Bases de données
- **Relationnelles** : PostgreSQL, MySQL, SQL Server
- **NoSQL** : MongoDB, Cassandra, DynamoDB
- **In-memory** : Redis, Memcached pour le cache

### Infrastructure et déploiement
#### Cloud providers
- **AWS** : Amazon Web Services (leader du marché)
- **Azure** : Microsoft Cloud Platform
- **GCP** : Google Cloud Platform
- **Alternatives** : DigitalOcean, Linode, Vultr

#### Containerisation
- **Docker** : Containerisation d'applications
- **Kubernetes** : Orchestration de containers
- **Serverless** : AWS Lambda, Azure Functions

#### CDN et performance
- **Content Delivery Networks** : CloudFlare, AWS CloudFront
- **Optimisations** : Compression, minification, lazy loading
- **Monitoring** : Analytics, error tracking, performance`,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      imageSource: 'Photo par Austin Distel sur Unsplash'
    },
    {
      id: 'enjeux-web',
      title: 'Enjeux et perspectives du Web',
      type: 'text',
      content: `## Enjeux économiques du Web

### Modèles économiques dominants

#### Économie de l'attention
**Principe :** Le temps d'attention des utilisateurs est la ressource rare que se disputent les plateformes.

**Mécanismes :**
- **Algorithmes de recommandation** : Optimisés pour maximiser le temps passé
- **Notifications push** : Rappeler l'utilisateur sur la plateforme
- **Design persuasif** : Couleurs, sons, animations pour captiver
- **FOMO** (Fear Of Missing Out) : Peur de rater quelque chose

**Conséquences :**
- Addiction aux écrans et aux réseaux sociaux
- Fragmentation de l'attention
- Impact sur la santé mentale

#### Capitalisme de surveillance
Concept développé par Shoshana Zuboff.

**Fonctionnement :**
1. **Extraction** : Collecte massive de données comportementales
2. **Traitement** : Analyse par IA pour prédire les comportements
3. **Prédiction** : Vente de ces prédictions à des annonceurs
4. **Modification** : Influence des comportements futurs

**Exemples concrets :**
- **Google** : Analyse des recherches, mails, déplacements
- **Facebook** : Tracking sur des millions de sites externes
- **Amazon** : Historique d'achats, recherches, Alexa

### Concentration du marché

#### Les GAFAM/NATU
**GAFAM** (Google, Apple, Facebook/Meta, Amazon, Microsoft)
**NATU** (Netflix, Airbnb, Tesla, Uber) - nouveaux acteurs

**Chiffres clés (2023) :**
- **Google** : 92% du marché des moteurs de recherche
- **Facebook** : 3 milliards d'utilisateurs actifs mensuels
- **Amazon** : 40% du e-commerce américain
- **Apple** : 28% du marché mondial des smartphones

#### Effets de réseau
**Principe :** Plus il y a d'utilisateurs, plus le service devient utile.

**Exemples :**
- **Facebook** : Plus vos amis sont dessus, plus c'est utile pour vous
- **WhatsApp** : Inutile si personne dans vos contacts ne l'utilise
- **LinkedIn** : Efficace seulement si vos contacts professionnels y sont

**Conséquences :**
- Barrières à l'entrée très élevées pour nouveaux entrants
- Position de quasi-monopole naturel
- Difficile pour les utilisateurs de changer de plateforme

## Enjeux de confidentialité et surveillance

### Collecte de données personnelles

#### Types de données collectées
**Données explicites :**
- Profil utilisateur (âge, sexe, localisation)
- Contenus publiés (posts, photos, commentaires)
- Contacts et relations

**Données implicites :**
- Historique de navigation
- Temps passé sur chaque contenu
- Clics, scrolling, pauses dans la lecture
- Métadonnées des photos (lieu, heure, appareil)

#### Méthodes de tracking
**Cookies :**
- Fichiers stockés par le navigateur
- Tracking entre différents sites
- Persistance même après fermeture du navigateur

**Fingerprinting :**
- Identification unique basée sur la configuration (OS, navigateur, plugins, résolution d'écran)
- Fonctionne même sans cookies
- Difficile à détecter et bloquer

**Pixels de tracking :**
- Images invisibles de 1x1 pixel dans les emails et pages web
- Confirmment l'ouverture d'un email ou la visite d'une page
- Remontent des informations à l'émetteur

#### Cross-device tracking
**Principe :** Relier les activités d'un même utilisateur sur différents appareils.

**Méthodes :**
- Comptes utilisateur (connexion Gmail sur tous les appareils)
- Adresses IP et WiFi partagés
- Similarité des comportements de navigation

### Réglementation et protection

#### RGPD (Règlement Général sur la Protection des Données)
**Principes fondamentaux :**
- **Consentement explicite** : Opt-in obligatoire, pas de cases pré-cochées
- **Droit à l'oubli** : Suppression des données sur demande
- **Portabilité** : Récupération de ses données dans un format standard
- **Transparence** : Information claire sur l'usage des données

**Sanctions :**
- Amendes jusqu'à 4% du chiffre d'affaires mondial
- Exemples : Google (50M€, 2019), Amazon (746M€, 2021)

#### Autres réglementations
**CCPA (California Consumer Privacy Act) :**
- Équivalent américain du RGPD
- Droit de savoir quelles données sont collectées
- Droit de refuser la vente de ses données

**Lois nationales :**
- **Brésil** : Lei Geral de Proteção de Dados (LGPD)
- **Inde** : Personal Data Protection Bill
- **Chine** : Personal Information Protection Law (PIPL)

### Solutions techniques de protection

#### Navigateurs respectueux de la vie privée
**Brave :**
- Bloque publicités et trackers par défaut
- Système de micropaiements pour rémunérer les créateurs
- Basé sur Chromium mais sans les services Google

**Tor Browser :**
- Anonymisation via réseau Tor
- Chiffrement en couches multiples
- Accès au "dark web"

**Firefox avec extensions :**
- uBlock Origin : Bloqueur de publicités et trackers
- Privacy Badger : Anti-tracking intelligent
- ClearURLs : Supprime les paramètres de tracking des URLs

#### VPN (Virtual Private Network)
**Fonctionnement :**
- Chiffrement du trafic internet
- Masquage de l'adresse IP réelle
- Contournement de la censure géographique

**Limites :**
- Le fournisseur VPN peut logger les activités
- Ralentissement de la connexion
- Certains services bloquent les VPNs

#### Moteurs de recherche alternatifs
**DuckDuckGo :**
- Pas de tracking des utilisateurs
- Pas de personnalisation des résultats
- Résultats basés principalement sur Bing

**Startpage :**
- Résultats Google sans le tracking
- Proxy pour visiter les sites anonymement
- Basé aux Pays-Bas (RGPD)

## Perspectives d'avenir

### Web3 et décentralisation

#### Blockchain et Web décentralisé
**Principe :** Remplacer les serveurs centralisés par des réseaux distribués.

**Technologies :**
- **IPFS** (InterPlanetary File System) : Stockage distribué
- **Ethereum** : Plateforme pour applications décentralisées (dApps)
- **ENS** (Ethereum Name Service) : DNS décentralisé

**Avantages promis :**
- Résistance à la censure
- Propriété réelle des données par les utilisateurs
- Interopérabilité entre services

**Défis actuels :**
- Consommation énergétique importante
- Complexité technique pour l'utilisateur moyen
- Scalabilité limitée
- Spéculation financière dominante

#### NFT et économie créative
**Non-Fungible Tokens :**
- Certificats de propriété numérique sur blockchain
- Applications : Art, musique, jeux, collections

**Nouveaux modèles :**
- Créateurs rémunérés directement par les fans
- Royalties automatiques sur les reventes
- Communautés de propriétaires (DAOs)

### Intelligence Artificielle et Web

#### IA générative et contenu
**Outils émergents :**
- **ChatGPT, Claude** : Génération de texte
- **DALL-E, Midjourney** : Génération d'images
- **GitHub Copilot** : Génération de code

**Impact sur le Web :**
- Contenu généré automatiquement en masse
- Nouveaux enjeux de véracité et d'authenticité
- Transformation des métiers créatifs

#### Recherche conversationnelle
**Évolution des moteurs de recherche :**
- **Bing Chat, Bard** : Réponses directes vs liste de liens
- Recherche en langage naturel
- Synthèse d'informations de multiples sources

**Conséquences :**
- Moins de trafic vers les sites sources
- Nouveaux modèles économiques à inventer
- Questions sur l'attribution et la rémunération

### Réalité augmentée et métavers

#### Nouvelles interfaces
**Technologies :**
- **WebXR** : Réalité virtuelle et augmentée dans le navigateur
- **WebAssembly** : Performances natives pour applications web complexes
- **WebGPU** : Accès direct aux cartes graphiques

**Applications :**
- Essayage virtuel pour l'e-commerce
- Visites virtuelles immobilières
- Formation et éducation interactive

#### Métavers et espaces virtuels
**Plateformes :**
- **Horizon Worlds** (Meta), **VRChat**, **Fortnite Creative**
- Mondes persistants avec économies virtuelles
- Événements et concerts virtuels

**Défis :**
- Adoption grand public limitée
- Coût des équipements VR/AR
- Questions de modération et sécurité
- Interopérabilité entre plateformes`,
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
      imageSource: 'Photo par rawpixel sur Unsplash'
    },
    {
      id: 'playground-html-css',
      title: 'Simulateur : Créer votre première page web',
      type: 'simulator',
      content: `## Atelier pratique : HTML, CSS et JavaScript

### Exercice guidé
Dans ce simulateur interactif, vous allez créer une page web moderne en écrivant directement du code HTML, CSS et JavaScript. 

**Objectifs :**
- Comprendre la structure d'une page HTML5
- Appliquer des styles CSS modernes
- Ajouter de l'interactivité avec JavaScript
- Créer une page responsive

**Instructions :**
1. Explorez les différents onglets : HTML, CSS et JavaScript
2. Modifiez le code et voyez les changements en temps réel
3. Utilisez les templates prédéfinis pour démarrer rapidement
4. Expérimentez avec les animations CSS et l'interactivité JavaScript
5. Téléchargez votre création pour l'utiliser dans vos propres projets

Le simulateur vous permet de voir instantanément le résultat de votre code dans la prévisualisation.`,
      simulator: {
        type: 'html-css',
        title: 'Simulateur HTML/CSS/JS Interactif',
        description: 'Créez et modifiez du code HTML, CSS et JavaScript en temps réel avec prévisualisation instantanée'
      }
    }
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Quelle est la principale différence entre Internet et le Web ?',
      options: [
        'Internet est plus récent que le Web',
        'Internet est l\'infrastructure, le Web est un service qui fonctionne dessus',
        'Le Web est plus sécurisé qu\'Internet',
        'Internet et le Web sont exactement la même chose'
      ],
      correctAnswer: 1,
      explanation: 'Internet est l\'infrastructure réseau mondiale, tandis que le Web est un service qui utilise cette infrastructure pour faire fonctionner les sites web.'
    },
    {
      id: 'q2',
      question: 'Qui a inventé le World Wide Web ?',
      options: [
        'Larry Page et Sergey Brin',
        'Vint Cerf et Bob Kahn',
        'Tim Berners-Lee',
        'Mark Zuckerberg'
      ],
      correctAnswer: 2,
      explanation: 'Tim Berners-Lee a inventé le World Wide Web en 1989 au CERN, créant les fondements du web moderne.'
    },
    {
      id: 'q3',
      question: 'Que signifie l\'acronyme CSS ?',
      options: [
        'Computer Style Sheets',
        'Cascading Style Sheets',
        'Creative Style System',
        'Custom Style Scripts'
      ],
      correctAnswer: 1,
      explanation: 'CSS signifie Cascading Style Sheets, le langage utilisé pour styliser l\'apparence des pages web.'
    },
    {
      id: 'q4',
      question: 'Quel est le principe de base de l\'algorithme PageRank de Google ?',
      options: [
        'Plus une page a de mots-clés, mieux elle est classée',
        'Les pages les plus récentes sont mieux classées',
        'Une page est importante si d\'autres pages importantes pointent vers elle',
        'Les pages avec plus d\'images sont mieux classées'
      ],
      correctAnswer: 2,
      explanation: 'PageRank fonctionne comme un système de citations : une page est considérée comme importante si elle reçoit des liens d\'autres pages importantes.'
    },
    {
      id: 'q5',
      question: 'Qu\'est-ce que le "capitalisme de surveillance" selon Shoshana Zuboff ?',
      options: [
        'La surveillance gouvernementale des citoyens',
        'Un modèle économique basé sur la collecte et l\'exploitation des données comportementales',
        'L\'utilisation de caméras de sécurité dans les entreprises',
        'La protection des données personnelles par les entreprises'
      ],
      correctAnswer: 1,
      explanation: 'Le capitalisme de surveillance désigne un modèle économique où les entreprises extraient et exploitent massivement les données comportementales pour prédire et influencer les comportements futurs.'
    },
    {
      id: 'q6',
      question: 'Que garantit principalement le RGPD ?',
      options: [
        'La gratuité d\'Internet pour tous',
        'La protection et le contrôle des données personnelles par les utilisateurs',
        'L\'accès libre à tous les sites web',
        'La vitesse minimale de connexion Internet'
      ],
      correctAnswer: 1,
      explanation: 'Le RGPD (Règlement Général sur la Protection des Données) garantit aux citoyens européens le contrôle sur leurs données personnelles avec des droits comme le consentement explicite et le droit à l\'oubli.'
    }
  ],
  sources: [
    'Berners-Lee, T. (1989). Information Management: A Proposal. CERN.',
    'Page, L., Brin, S. (1998). The Anatomy of a Large-Scale Hypertextual Web Search Engine. Stanford University.',
    'Zuboff, S. (2019). The Age of Surveillance Capitalism. PublicAffairs.',
    'Mozilla Developer Network (MDN). HTML and CSS Documentation. https://developer.mozilla.org/',
    'W3C. Web Standards and Guidelines. https://www.w3.org/',
    'Règlement Général sur la Protection des Données (RGPD). Journal officiel de l\'Union européenne.',
    'Google. How Search organizes information. https://www.google.com/search/howsearchworks/',
    'StatCounter Global Stats. Search Engine Market Share. https://gs.statcounter.com/',
    'Cisco. Visual Networking Index: Forecast and Trends. Annual Report.',
    'Internet Live Stats. Internet Usage Statistics. https://www.internetlivestats.com/'
  ]
};