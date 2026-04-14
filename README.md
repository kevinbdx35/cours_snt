# SNT - Sciences Numériques et Technologie

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/W7W61I0YBJ)

Cours interactif de Sciences Numériques et Technologie pour la classe de seconde du système éducatif français.

## 📚 Présentation

La SNT (Sciences Numériques et Technologie) est une matière obligatoire du tronc commun en seconde générale et technologique, avec un volume horaire de 1h30 par semaine. Ce cours interactif couvre les 7 thèmes officiels du programme ainsi qu'un module bonus sur l'Intelligence Artificielle.

### 🎯 Objectifs pédagogiques

- Comprendre les enjeux du numérique dans la société actuelle
- Développer l'esprit critique face aux technologies numériques
- Acquérir une culture générale scientifique et technologique
- Découvrir les métiers du numérique

### 📖 Les 7 thèmes au programme + 1 bonus

1. **Internet** - Histoire, fonctionnement, protocoles
2. **Le Web** - Pages web, langages HTML/CSS, moteurs de recherche
3. **Les réseaux sociaux** - Fonctionnement, algorithmes, impact sociétal
4. **Les données structurées** - Bases de données, formats de données
5. **Localisation, cartographie et mobilité** - GPS, cartes numériques
6. **Informatique embarquée et objets connectés** - IoT, capteurs
7. **La photographie numérique** - Capteurs, compression, retouche
8. **Intelligence Artificielle** *(bonus)* - Machine learning, réseaux de neurones, enjeux éthiques

## 🚀 Technologies utilisées

- **Framework** : React Router (nouvelle version de Remix)
- **Build tool** : Vite
- **Design System** : Carbon Design System d'IBM
- **Styling** : SCSS + Carbon Styles
- **TypeScript** : Support complet
- **Images** : Unsplash API pour les visuels
- **Responsive** : Design adaptatif pour tous les écrans

## 🛠️ Installation et développement

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Installation

```bash
# Cloner le dépôt
git clone [url-du-repo]
cd cours-snt-interactif

# Installer les dépendances
npm install
```

### Développement

```bash
# Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur `http://localhost:5173`.

### Build de production

```bash
# Créer le build de production
npm run build
```

## 🌐 Déploiement sur GitHub Pages

Ce projet est configuré pour être déployé sur GitHub Pages.

### Configuration automatique

1. Pousser le code sur GitHub
2. Activer GitHub Pages dans les paramètres du dépôt
3. Sélectionner "GitHub Actions" comme source
4. Le déploiement se fera automatiquement à chaque push sur main

### Configuration manuelle

```bash
# Build pour GitHub Pages
npm run build

# Déployer (si gh-pages est installé)
npm run deploy
```

## 📱 Fonctionnalités

### ✅ Implémentées

- ✅ Page d'accueil avec présentation des 8 thèmes
- ✅ Navigation responsive avec Carbon Design System
- ✅ 8 modules complets avec quiz interactifs
- ✅ Simulateurs interactifs (réseau, base de données, embarqué...)
- ✅ Playground Python (Pyodide)
- ✅ Système de flashcards avec répétition espacée
- ✅ Système de gamification (points, badges, niveaux)
- ✅ Mode sombre / clair
- ✅ Export PDF des cours
- ✅ Architecture modulaire et extensible
- ✅ Système de progression par sections
- ✅ Sources et références citées

## 🎨 Design et UX

- **Design System** : Carbon Design System pour une interface professionnelle
- **Responsive** : Adaptatif mobile, tablette, desktop
- **Accessibilité** : Respect des standards WCAG
- **Performance** : Optimisé pour le web
- **Thème** : Mode clair optimisé pour l'apprentissage

## 🧑‍💻 Architecture technique

### Structure du projet

```
app/
├── components/          # Composants réutilisables
│   ├── Layout.tsx      # Layout principal avec navigation
│   ├── HomePage.tsx    # Page d'accueil
│   └── ModulePage.tsx  # Template pour les modules
├── routes/             # Routes de l'application
│   ├── home.tsx       # Route racine
│   └── themes/        # Routes des thèmes
├── styles/            # Styles SCSS
├── types/             # Types TypeScript
├── utils/             # Utilitaires et données
└── root.tsx          # Configuration racine
```

### Principes de développement respectés

- **KISS** : Simplicité avant tout
- **DRY** : Éviter la duplication de code
- **YAGNI** : Développer seulement ce qui est nécessaire
- **SOLID** : Principes de programmation orientée objet
- **Clean Code** : Code lisible et maintenable
- **Modularité** : Composants découplés et réutilisables

## 📖 Sources et références

- Programme officiel SNT - Ministère de l'Éducation Nationale
- Carbon Design System - IBM
- React Router - Documentation officielle
- Unsplash - Photos libres de droits
- Diverses sources académiques citées dans chaque module

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 💝 Support

Si ce projet vous aide, vous pouvez me soutenir :

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/W7W61I0YBJ)

---

**Développé avec ❤️ pour l'éducation française**
