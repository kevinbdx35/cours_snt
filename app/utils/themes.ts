import type { Theme } from '../types/snt';

export const themes: Theme[] = [
  {
    id: 'internet',
    title: 'Internet',
    description: 'Histoire, fonctionnement et protocoles d\'Internet',
    icon: 'Network',
    color: '#0f62fe',
    path: '/themes/internet',
    duration: '2h'
  },
  {
    id: 'web',
    title: 'Le Web',
    description: 'Pages web, langages HTML/CSS, moteurs de recherche',
    icon: 'Browser',
    color: '#24a148',
    path: '/themes/web',
    duration: '2h30'
  },
  {
    id: 'reseaux-sociaux',
    title: 'Réseaux sociaux',
    description: 'Fonctionnement, algorithmes, impact sociétal et confidentialité',
    icon: 'UserMultiple',
    color: '#8a3ffc',
    path: '/themes/reseaux-sociaux',
    duration: '2h'
  },
  {
    id: 'donnees-structurees',
    title: 'Données structurées',
    description: 'Bases de données, formats de données et traitement',
    icon: 'DataBase',
    color: '#fa4d56',
    path: '/themes/donnees-structurees',
    duration: '3h'
  },
  {
    id: 'localisation',
    title: 'Localisation et cartographie',
    description: 'GPS, cartes numériques et géolocalisation',
    icon: 'Location',
    color: '#ff832b',
    path: '/themes/localisation',
    duration: '2h'
  },
  {
    id: 'informatique-embarquee',
    title: 'Informatique embarquée',
    description: 'IoT, capteurs et objets connectés',
    icon: 'IotConnect',
    color: '#0072c3',
    path: '/themes/informatique-embarquee',
    duration: '2h30'
  },
  {
    id: 'photographie-numerique',
    title: 'Photographie numérique',
    description: 'Capteurs, compression et retouche d\'images',
    icon: 'Camera',
    color: '#6929c4',
    path: '/themes/photographie-numerique',
    duration: '2h'
  },
  {
    id: 'intelligence-artificielle',
    title: 'Intelligence Artificielle',
    description: 'IA, apprentissage automatique et impact sur la société (Module bonus)',
    icon: 'Watson',
    color: '#d12771',
    path: '/themes/intelligence-artificielle',
    duration: '2h30'
  }
];

export const getThemeById = (id: string): Theme | undefined => {
  return themes.find(theme => theme.id === id);
};