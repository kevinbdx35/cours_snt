/**
 * URLs des vidéos YouTube utilisées dans les cours SNT
 * Ce fichier centralise toutes les URLs pour faciliter leur maintenance
 */

export const YOUTUBE_URLS = {
  // Module Intelligence Artificielle
  IA_INTRODUCTION: 'https://www.youtube.com/watch?v=uDiE8Cg7tTY',
  
  // Module Internet
  INTERNET_FONCTIONNEMENT: 'https://www.youtube.com/watch?v=bHj6ySIFT2Y',
  INTERNET_SECURITE: 'https://www.youtube.com/watch?v=rlPhH-yfq8A',
  
  // Module Photographie numérique
  PHOTO_NUMERIQUE: 'https://www.youtube.com/watch?v=7R5OG5bXRtY',
  
  // Module Réseaux sociaux
  RESEAUX_SOCIAUX: 'https://www.youtube.com/watch?v=YJjv_OeiHmo',
  
  // Module Données structurées
  DONNEES_STRUCTUREES: 'https://www.youtube.com/watch?v=Wjj_XfnCMSM',
  
  // Module Informatique embarquée
  INFORMATIQUE_EMBARQUEE: 'https://www.youtube.com/watch?v=6uO_wrSj3oY',
  
  // Module Localisation
  LOCALISATION_GPS: 'https://www.youtube.com/watch?v=FU_pY2sTwTA',
  
  // Module Web
  WEB_DEVELOPPEMENT: 'https://www.youtube.com/watch?v=bHj6ySIFT2Y',
} as const;

// Type pour assurer la cohérence des clés
export type YouTubeUrlKey = keyof typeof YOUTUBE_URLS;