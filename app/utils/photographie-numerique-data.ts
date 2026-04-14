import type { Module } from '../types/snt';
import { YOUTUBE_URLS } from './youtube-urls';

export const photographieNumeriqueModule: Module = {
  id: 'photographie-numerique',
  title: 'Photographie numérique',
  description: 'Capteurs, traitement d\'image, compression et enjeux de l\'image numérique',
  objectives: [
    'Comprendre le fonctionnement des capteurs photographiques numériques',
    'Découvrir les techniques de traitement et de compression d\'images',
    'Analyser l\'évolution de la photographie à l\'ère numérique',
    'Explorer les enjeux éthiques et sociétaux de l\'image numérique',
    'Appréhender les technologies émergentes en imagerie'
  ],
  sections: [
    {
      id: 'introduction',
      title: 'De l\'argentique au numérique',
      type: 'text',
      content: `## Révolution de la photographie numérique

### Évolution historique de la photographie

#### Photographie argentique : principes physiques

**Processus photochimique :**
La photographie argentique repose sur la réaction de cristaux d'halogénure d'argent à la lumière.

**Chaîne de création traditionnelle :**
\`\`\`
Lumière → Objectif → Film argentique → Développement chimique → Tirage papier
\`\`\`

**Étapes du processus argentique :**
1. **Exposition** : Photons frappent émulsion sensible
2. **Image latente** : Formation cristaux d'argent réduits
3. **Développement** : Révélation chimique image latente
4. **Fixage** : Élimination halogénures non exposés
5. **Tirage** : Projection sur papier photosensible

**Caractéristiques argentique :**
- **Grain** : Texture liée à la taille des cristaux
- **Latitude d'exposition** : Tolérance sur/sous-exposition
- **Dynamique** : Gamme de luminosité représentable
- **Fidélité couleur** : Réponse spectrale émulsion

#### Naissance de la photographie numérique

**Invention du capteur CCD (1969) :**
- **Willard Boyle et George Smith** (Bell Labs)
- **Principe** : Conversion photons → électrons → signal électrique
- **Prix Nobel 2009** : Reconnaissance révolution numérique

**Premiers appareils commerciaux :**
- **1975** : Kodak DCS (prototype Steven Sasson)
- **1988** : Fuji DS-1P (premier appareil grand public)
- **1990** : Kodak DCS-100 (professionnel)
- **1995** : Démocratisation avec Casio QV-10R

**Évolution des capteurs :**
\`\`\`
1990: 0.1 Mégapixels
1995: 1 Mégapixel
2000: 3-5 Mégapixels
2005: 8-12 Mégapixels
2010: 16-24 Mégapixels
2015: 36-50 Mégapixels
2020: 61-100 Mégapixels
2024: 150+ Mégapixels (format moyen)
\`\`\`

### Transformation de l'industrie photographique

#### Disruption des acteurs traditionnels

**Kodak : de leader à faillite :**
- **1975** : Invention capteur numérique chez Kodak
- **1990s** : Résistance transition (protection film argentique)
- **2000s** : Retard rattrapage impossible
- **2012** : Faillite après 130 ans de leadership

**Nouveaux entrants :**
- **Canon/Nikon** : Transition réussie reflex numérique
- **Sony** : Innovation capteurs et hybrides
- **Smartphone makers** : Apple, Samsung, Google, Huawei

#### Démocratisation de la photographie

**Réduction des coûts :**
\`\`\`python
class PhotographyCostEvolution:
    def __init__(self):
        self.argentique_costs = {
            'film_36_poses': 5,     # €
            'développement': 8,      # €
            'tirages_10x15': 15,     # € pour 36 photos
            'total_per_photo': 0.78  # € par photo
        }
        
        self.numérique_costs = {
            'carte_mémoire_128GB': 30,    # € (20000+ photos)
            'coût_par_photo': 0.0015,     # € négligeable
            'électricité_traitement': 0.001, # € par photo
            'total_per_photo': 0.0025     # € par photo
        }
    
    def calculate_cost_reduction(self, photos_per_year=1000):
        argentique_annual = photos_per_year * self.argentique_costs['total_per_photo']
        numérique_annual = photos_per_year * self.numérique_costs['total_per_photo']
        
        return {
            'argentique_cost': argentique_annual,
            'numérique_cost': numérique_annual,
            'savings': argentique_annual - numérique_annual,
            'cost_reduction_ratio': argentique_annual / numérique_annual
        }
\`\`\`

**Explosion du volume photographique :**
- **1995** : 25 milliards de photos/an (monde)
- **2010** : 350 milliards de photos/an
- **2020** : 1400 milliards de photos/an
- **2024** : 2000+ milliards de photos/an

### Impact sur les usages sociaux

#### Transformation des pratiques

**Passage de "moment spécial" à "quotidien" :**
- **Argentique** : Photographie événements importants
- **Numérique** : Documentation vie quotidienne
- **Smartphone** : Photographie compulsive (selfies, nourriture, etc.)

**Nouvelles typologies photographiques :**
\`\`\`python
class ModernPhotographyTypes:
    def __init__(self):
        self.photo_categories = {
            'selfies': {
                'percentage': 25,  # % photos totales
                'demographics': 'majoritairement 16-35 ans',
                'psychology': 'construction identité numérique'
            },
            'food_photography': {
                'percentage': 15,
                'social_media_driven': True,
                'cultural_phenomenon': 'partage expériences culinaires'
            },
            'street_photography': {
                'percentage': 10,
                'democratization': 'smartphones haute qualité',
                'ethical_concerns': 'vie privée espace public'
            },
            'travel_photography': {
                'percentage': 20,
                'instagram_effect': 'tourisme influencé par photos',
                'overtourism': 'sites saturés par photographes'
            },
            'documentation_family': {
                'percentage': 30,
                'digital_memory': 'archives familles numériques',
                'storage_challenges': 'pérennité long terme'
            }
        }
    
    def analyze_social_impact(self):
        return {
            'positive_effects': [
                'Démocratisation expression artistique',
                'Préservation mémoires personnelles',
                'Communication visuelle universelle',
                'Éducation par l\'image accessible'
            ],
            'negative_effects': [
                'Superficialité relation à l\'image',
                'Pression esthétique réseaux sociaux',
                'Vie privée et droit à l\'image',
                'Désinformation par manipulation'
            ]
        }
\`\`\`

#### Émergence de nouveaux métiers

**Créateurs de contenu :**
- **Influenceurs photographes** : Monétisation audiences
- **Stock photographers** : Banques d'images en ligne
- **Photographes événementiels** : Mariages, événements corporate
- **Photographes produits** : E-commerce explosion

**Métiers techniques :**
- **Retoucheurs numériques** : Post-production professionnelle
- **Gestionnaires DAM** : Digital Asset Management
- **Développeurs applications photo** : Filtres, édition mobile
- **Spécialistes archivage numérique** : Conservation patrimoniale

### Comparaison technique argentique vs numérique

#### Qualité d'image

**Résolution et détail :**
\`\`\`python
class ImageQualityComparison:
    def __init__(self):
        self.argentique_specs = {
            'film_35mm': {
                'résolution_équivalente': '25-40 mégapixels',
                'grain': 'visible mais organque',
                'dynamique': '11-13 stops',
                'couleur': 'rendu caractéristique par émulsion'
            },
            'moyen_format': {
                'résolution_équivalente': '80-150 mégapixels',
                'grain': 'très fin',
                'dynamique': '12-14 stops',
                'qualité': 'référence professionnelle'
            }
        }
        
        self.numérique_specs = {
            'APS_C_24MP': {
                'résolution_native': '24 mégapixels',
                'bruit': 'ISO dépendant',
                'dynamique': '12-14 stops',
                'traitement': 'personnalisable infini'
            },
            'plein_format_50MP': {
                'résolution_native': '50 mégapixels',
                'bruit': 'excellente gestion hautes ISO',
                'dynamique': '14-15 stops',
                'polyvalence': 'tous genres photographiques'
            }
        }
    
    def evaluate_advantages(self):
        return {
            'argentique_advantages': [
                'Rendu couleur naturel',
                'Latitude exposition tolérante',
                'Archivage très long terme',
                'Processus créatif réfléchi'
            ],
            'numérique_advantages': [
                'Feedback immédiat',
                'Coût marginal nul',
                'Post-traitement flexible',
                'Partage instantané',
                'Haute sensibilité ISO',
                'Automatismes intelligents'
            ]
        }
\`\`\`

#### Workflow de production

**Argentique :**
\`\`\`
Préparation → Prise de vue → Développement → Scan/Tirage → Diffusion
     ↓            ↓             ↓           ↓         ↓
Réflexion    Technique       Chimie     Physique   Limité
 poussée    maîtrisée     spécialisée  artisanal
\`\`\`

**Numérique :**
\`\`\`
Prise de vue → Tri/Sélection → Post-traitement → Export → Diffusion
     ↓             ↓              ↓            ↓         ↓
Spontanéité   Software DAM   Software edit.  Multi-format Multi-canal
 possible      organisé      puissant/flexible optimal    instantané
\`\`\`

Cette révolution numérique a fondamentalement transformé non seulement la technique photographique, mais aussi notre rapport à l'image, créant de nouveaux usages sociaux et de nouveaux enjeux éthiques.
      `,
      image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800',
      imageSource: 'Photo par Jakob Owens sur Unsplash',
      video: {
        url: YOUTUBE_URLS.PHOTO_NUMERIQUE,
        title: 'Comment marche un appareil photo numérique ?',
        channel: 'Micmaths',
        duration: '8:45',
        description: 'Mickaël Launay explique en français le fonctionnement de la photographie numérique : capteurs, pixels, couleurs. Vulgarisation mathématique et technique accessible.'
      }
    },
    {
      id: 'capteurs-numeriques',
      title: 'Capteurs et acquisition d\'image',
      type: 'text',
      content: `## Fonctionnement des capteurs photographiques

### Principe physique de l'acquisition numérique

#### Effet photoélectrique et conversion photon-électron

**Processus de base :**
1. **Photon incident** : Énergie lumineuse frappe photosite
2. **Excitation électronique** : Électron passe bande de valence → bande de conduction
3. **Accumulation charges** : Électrons stockés dans puits de potentiel
4. **Lecture électronique** : Conversion charge → tension → signal numérique

**Équation fondamentale :**
\`\`\`
Nombre d'électrons = Efficacité quantique × Nombre de photons × Temps d'exposition
\`\`\`

#### Architecture des capteurs CCD vs CMOS

**CCD (Charge-Coupled Device) :**
\`\`\`python
class CCDSensor:
    def __init__(self, width, height):
        self.photosites = [[PhotoSite() for _ in range(width)] for _ in range(height)]
        self.shift_registers = ShiftRegisterArray()
        
    def capture_and_readout(self, exposure_time):
        # Phase 1: Accumulation charges
        for row in self.photosites:
            for photosite in row:
                photosite.accumulate_charge(exposure_time)
        
        # Phase 2: Transfert charges ligne par ligne
        digital_data = []
        for i, row in enumerate(self.photosites):
            # Transfert vertical vers registre horizontal
            self.shift_registers.load_row(row)
            
            # Lecture horizontale pixel par pixel
            for j in range(len(row)):
                charge = self.shift_registers.shift_out()
                voltage = self.charge_to_voltage(charge)
                digital_value = self.adc.convert(voltage)
                digital_data.append(digital_value)
        
        return self.format_image_data(digital_data)
    
    def characteristics(self):
        return {
            'avantages': [
                'Très faible bruit électronique',
                'Excellente uniformité pixel à pixel',
                'Dynamique élevée',
                'Qualité image supérieure'
            ],
            'inconvénients': [
                'Consommation élevée',
                'Lecture séquentielle lente',
                'Sensible aux surtensions',
                'Coût de fabrication élevé'
            ],
            'applications': [
                'Astronomie professionnelle',
                'Photographie haute qualité',
                'Microscopie scientifique'
            ]
        }
\`\`\`

**CMOS (Complementary Metal-Oxide-Semiconductor) :**
\`\`\`python
class CMOSSensor:
    def __init__(self, width, height):
        self.pixels = [[CMOSPixel() for _ in range(width)] for _ in range(height)]
        self.row_decoders = RowDecoderArray()
        self.column_amplifiers = ColumnAmplifierArray()
        
    def capture_and_readout(self, exposure_time):
        # Exposition simultanée tous pixels
        for row in self.pixels:
            for pixel in row:
                pixel.accumulate_charge(exposure_time)
        
        digital_data = []
        
        # Lecture par adressage aléatoire
        for i in range(len(self.pixels)):
            self.row_decoders.select_row(i)
            
            # Lecture parallèle de la ligne
            row_data = []
            for j in range(len(self.pixels[i])):
                pixel = self.pixels[i][j]
                # Amplification directe dans le pixel
                voltage = pixel.amplify_signal()
                digital_value = pixel.adc.convert(voltage)
                row_data.append(digital_value)
            
            digital_data.extend(row_data)
        
        return self.format_image_data(digital_data)
    
    def characteristics(self):
        return {
            'avantages': [
                'Faible consommation',
                'Lecture rapide (adressage aléatoire)',
                'Intégration fonctions sur puce',
                'Coût réduit production masse',
                'Résistance aux surcharges'
            ],
            'inconvénients': [
                'Bruit électronique plus élevé',
                'Uniformité pixel variable',
                'Complexité conception'
            ],
            'applications': [
                'Appareils photo numériques',
                'Smartphones',
                'Webcams',
                'Systèmes embarqués'
            ]
        }
\`\`\`

### Caractéristiques techniques des capteurs

#### Taille et format des capteurs

**Formats courants et leurs implications :**
\`\`\`python
class SensorFormats:
    def __init__(self):
        self.formats = {
            'smartphone': {
                'dimensions': '1/2.3" (6.17 × 4.55 mm)',
                'crop_factor': 7.2,
                'pixels_typical': '12-108 MP',
                'photosite_size': '0.7-1.4 µm',
                'applications': ['Mobile photography', 'Social media']
            },
            'micro_4_3': {
                'dimensions': '17.3 × 13.0 mm',
                'crop_factor': 2.0,
                'pixels_typical': '16-25 MP',
                'photosite_size': '3.3-4.3 µm',
                'applications': ['Hybrides compacts', 'Vidéo 4K']
            },
            'aps_c': {
                'dimensions': '23.6 × 15.7 mm',
                'crop_factor': 1.5,
                'pixels_typical': '20-32 MP',
                'photosite_size': '3.9-5.9 µm',
                'applications': ['Reflex entrée/milieu gamme', 'Hybrides']
            },
            'full_frame': {
                'dimensions': '36 × 24 mm',
                'crop_factor': 1.0,
                'pixels_typical': '20-61 MP',
                'photosite_size': '4.3-8.4 µm',
                'applications': ['Professionnel', 'Haute qualité']
            },
            'medium_format': {
                'dimensions': '44 × 33 mm',
                'crop_factor': 0.79,
                'pixels_typical': '50-150 MP',
                'photosite_size': '3.76-5.3 µm',
                'applications': ['Studio professionnel', 'Mode', 'Architecture']
            }
        }
    
    def analyze_trade_offs(self):
        return {
            'taille_vs_qualité': {
                'plus_grand_capteur': [
                    'Meilleure qualité image',
                    'Profondeur de champ réduite',
                    'Performance basse lumière',
                    'Dynamique étendue'
                ],
                'plus_petit_capteur': [
                    'Compacité équipement',
                    'Coût réduit',
                    'Profondeur de champ étendue',
                    'Stabilisation facilitée'
                ]
            },
            'résolution_vs_sensibilité': {
                'plus_de_pixels': [
                    'Résolution accrue',
                    'Recadrage possible',
                    'Détails fins'
                ],
                'pixels_plus_grands': [
                    'Sensibilité ISO élevée',
                    'Rapport signal/bruit amélioré',
                    'Dynamique supérieure'
                ]
            }
        }
\`\`\`

#### Sensibilité et bruit numérique

**Relation ISO et qualité :**
\`\`\`python
class ISOPerformance:
    def __init__(self, sensor_type):
        self.sensor_type = sensor_type
        self.noise_model = NoiseModel()
        
    def calculate_noise_level(self, iso_value, base_iso=100):
        """Calcul niveau bruit selon ISO"""
        # Bruit suit approximativement racine carrée de l'ISO
        iso_factor = iso_value / base_iso
        
        noise_components = {
            'shot_noise': math.sqrt(iso_factor),      # Bruit de photons
            'read_noise': 1.0,                       # Bruit lecture (constant)
            'thermal_noise': iso_factor * 0.1,       # Bruit thermique
            'amplifier_noise': iso_factor * 0.3      # Bruit amplification
        }
        
        total_noise = math.sqrt(sum(n**2 for n in noise_components.values()))
        
        return {
            'total_noise': total_noise,
            'components': noise_components,
            'signal_to_noise_ratio': self.calculate_snr(iso_value, total_noise)
        }
    
    def iso_performance_chart(self):
        """Performance selon valeurs ISO"""
        iso_range = [100, 200, 400, 800, 1600, 3200, 6400, 12800, 25600]
        
        performance = {}
        for iso in iso_range:
            noise_data = self.calculate_noise_level(iso)
            
            performance[iso] = {
                'noise_level': noise_data['total_noise'],
                'snr_db': noise_data['signal_to_noise_ratio'],
                'quality_rating': self.assess_quality(noise_data),
                'recommended_use': self.recommend_usage(iso, noise_data)
            }
        
        return performance
    
    def assess_quality(self, noise_data):
        """Évaluation qualitative du bruit"""
        snr = noise_data['signal_to_noise_ratio']
        
        if snr > 40:
            return "excellent"
        elif snr > 30:
            return "très bon"
        elif snr > 25:
            return "bon"
        elif snr > 20:
            return "acceptable"
        else:
            return "bruité"
\`\`\`

### Technologies avancées des capteurs

#### Rétro-éclairage et architecture BSI

**BSI (Back-Side Illuminated) :**
\`\`\`python
class BSISensorTechnology:
    def __init__(self):
        self.architecture_comparison = {
            'traditional_frontside': {
                'structure': 'Lumière → Métal/circuits → Photodiode',
                'light_efficiency': 60,  # % lumière atteignant photodiode
                'crosstalk': 'Élevé (réflexions internes)',
                'sensibilité': 'Limitée par obstruction circuits'
            },
            'backside_illuminated': {
                'structure': 'Lumière → Photodiode → Circuits (arrière)',
                'light_efficiency': 90,  # % lumière atteignant photodiode
                'crosstalk': 'Réduit (isolation optique)',
                'sensibilité': 'Améliorée 40-50%'
            }
        }
    
    def advantages_bsi(self):
        return {
            'performance_gains': {
                'low_light_sensitivity': '+40% signal',
                'noise_reduction': '-30% bruit lecture',
                'color_accuracy': 'Réponse spectrale améliorée',
                'quantum_efficiency': '>90% dans visible'
            },
            'design_benefits': {
                'smaller_pixels': 'Miniaturisation sans perte qualité',
                'higher_resolution': 'Plus de pixels même surface',
                'better_isolation': 'Moins de crosstalk inter-pixels'
            },
            'applications': [
                'Smartphones haut de gamme',
                'Appareils photo mirrorless',
                'Caméras surveillance',
                'Imagerie scientifique'
            ]
        }
\`\`\`

#### Capteurs empilés et mémoire intégrée

**Architecture Stacked CMOS :**
\`\`\`python
class StackedCMOSSensor:
    def __init__(self):
        self.layers = {
            'top_layer': {
                'function': 'Photodiodes et pixels',
                'technology': 'Optimisé capture lumière',
                'thickness': '2-3 µm'
            },
            'middle_layer': {
                'function': 'Circuits logiques et traitement',
                'technology': 'Processeur dédié image',
                'capabilities': ['Auto-focus', 'HDR', 'Stabilisation']
            },
            'bottom_layer': {
                'function': 'Mémoire DRAM intégrée',
                'capacity': '1-8 GB',
                'bandwidth': '> 1000 GB/s'
            }
        }
    
    def capabilities(self):
        return {
            'high_speed_capture': {
                'burst_rate': '30-120 fps',
                'buffer_capacity': '1000+ images RAW',
                'continuous_recording': '8K video sans limite'
            },
            'advanced_features': {
                'global_shutter': 'Élimination rolling shutter',
                'real_time_hdr': 'Fusion expositions multiples',
                'ai_processing': 'Détection objets, visages temps réel',
                'computational_photography': 'Super-résolution, débruitage'
            },
            'power_efficiency': {
                'on_chip_processing': 'Réduction transferts données',
                'selective_readout': 'Lecture zones intérêt seulement',
                'dynamic_power_scaling': 'Adaptation consommation usage'
            }
        }
\`\`\`

#### Innovations futures

**Capteurs organiques et Quantum Dots :**
\`\`\`python
class NextGenSensorTech:
    def __init__(self):
        self.emerging_technologies = {
            'organic_sensors': {
                'principle': 'Photodiodes organiques multicouches',
                'advantages': [
                    'Sensibilité spectrale programmable',
                    'Fabrication basse température',
                    'Flexibilité substrats',
                    'Coût production réduit'
                ],
                'applications': [
                    'Capteurs couleur sans filtre Bayer',
                    'Imagerie hyperspectrale',
                    'Écrans photodetecteurs'
                ]
            },
            'quantum_dot_sensors': {
                'principle': 'Nanoparticules semiconductrices',
                'advantages': [
                    'Efficacité quantique >95%',
                    'Sensibilité infrarouge étendue',
                    'Stabilité spectrale élevée',
                    'Facilité integration CMOS'
                ],
                'applications': [
                    'Imagerie multispectrale',
                    'Vision nocturne',
                    'Imagerie médicale'
                ]
            },
            'event_based_sensors': {
                'principle': 'Pixels asynchrones détection changement',
                'advantages': [
                    'Consommation ultra-faible',
                    'Dynamique temporelle élevée',
                    'Pas de motion blur',
                    'Compression données native'
                ],
                'applications': [
                    'Véhicules autonomes',
                    'Robotique',
                    'Surveillance intelligente',
                    'Sports haute vitesse'
                ]
            }
        }
    
    def predict_future_trends(self):
        return {
            '2025-2027': [
                'Capteurs 200+ MP grand public',
                'Globalisation shutter CMOS',
                'Intelligence artificielle intégrée',
                'Imagerie hyperspectrale mobile'
            ],
            '2028-2030': [
                'Capteurs organiques commerciaux',
                'Vision computationnelle temps réel',
                'Imagerie 3D holographique',
                'Fusion multi-capteurs standard'
            ],
            '2030+': [
                'Capteurs quantiques pratiques',
                'Imagerie moléculaire portable',
                'Interface cerveau-capteur',
                'Réalité mixte native'
            ]
        }
\`\`\`

Cette exploration technique des capteurs montre comment l'innovation technologique continue de repousser les limites de la capture d'image, ouvrant de nouvelles possibilités créatives et scientifiques.
      `,
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800',
      imageSource: 'Photo par Daniil Silantev sur Unsplash'
    },
    {
      id: 'traitement-compression',
      title: 'Traitement et compression d\'images',
      type: 'text',
      content: `## Pipeline de traitement d'image numérique

### De la capture à l'image finale

#### Chaîne de traitement dans l'appareil photo

**Étapes de traitement ISP (Image Signal Processor) :**
\`\`\`python
class ImageSignalProcessor:
    def __init__(self):
        self.pipeline_stages = [
            'raw_capture',
            'dark_frame_subtraction',
            'defective_pixel_correction',
            'demosaicing',
            'white_balance',
            'color_correction',
            'gamma_correction',
            'noise_reduction',
            'sharpening',
            'compression'
        ]
    
    def process_raw_image(self, raw_data):
        """Pipeline complet traitement ISP"""
        
        # 1. Soustraction dark frame (bruit thermique)
        clean_data = self.subtract_dark_frame(raw_data)
        
        # 2. Correction pixels défectueux
        corrected_data = self.correct_defective_pixels(clean_data)
        
        # 3. Démosaïcage (Bayer → RGB)
        rgb_image = self.demosaic_bayer(corrected_data)
        
        # 4. Balance des blancs
        wb_corrected = self.white_balance_correction(rgb_image)
        
        # 5. Correction couleurs (matrice de couleur)
        color_corrected = self.color_matrix_correction(wb_corrected)
        
        # 6. Correction gamma (réponse non-linéaire)
        gamma_corrected = self.gamma_correction(color_corrected)
        
        # 7. Réduction de bruit
        denoised = self.noise_reduction(gamma_corrected)
        
        # 8. Renforcement netteté
        sharpened = self.unsharp_masking(denoised)
        
        # 9. Compression finale
        final_image = self.jpeg_compression(sharpened)
        
        return final_image
    
    def demosaic_bayer(self, bayer_data):
        """Algorithme démosaïcage Bayer vers RGB"""
        # Pattern Bayer typique: RGGB
        height, width = bayer_data.shape
        rgb_image = np.zeros((height, width, 3), dtype=np.float32)
        
        for y in range(height):
            for x in range(width):
                # Détermination couleur pixel selon position
                if y % 2 == 0:  # Ligne paire
                    if x % 2 == 0:  # Colonne paire = Rouge
                        rgb_image[y, x, 0] = bayer_data[y, x]
                        # Interpolation Vert et Bleu
                        rgb_image[y, x, 1] = self.interpolate_green(bayer_data, x, y)
                        rgb_image[y, x, 2] = self.interpolate_blue(bayer_data, x, y)
                    else:  # Colonne impaire = Vert
                        rgb_image[y, x, 1] = bayer_data[y, x]
                        # Interpolation Rouge et Bleu
                        rgb_image[y, x, 0] = self.interpolate_red(bayer_data, x, y)
                        rgb_image[y, x, 2] = self.interpolate_blue(bayer_data, x, y)
                else:  # Ligne impaire
                    if x % 2 == 0:  # Colonne paire = Vert
                        rgb_image[y, x, 1] = bayer_data[y, x]
                        rgb_image[y, x, 0] = self.interpolate_red(bayer_data, x, y)
                        rgb_image[y, x, 2] = self.interpolate_blue(bayer_data, x, y)
                    else:  # Colonne impaire = Bleu
                        rgb_image[y, x, 2] = bayer_data[y, x]
                        rgb_image[y, x, 0] = self.interpolate_red(bayer_data, x, y)
                        rgb_image[y, x, 1] = self.interpolate_green(bayer_data, x, y)
        
        return rgb_image
    
    def noise_reduction(self, image):
        """Réduction bruit adaptative"""
        # Détection zones de bruit
        noise_map = self.detect_noise_regions(image)
        
        # Application filtrage adaptatif
        denoised = np.copy(image)
        
        for y in range(image.shape[0]):
            for x in range(image.shape[1]):
                noise_level = noise_map[y, x]
                
                if noise_level > 0.5:  # Zone bruitée
                    # Filtre gaussien fort
                    denoised[y, x] = self.gaussian_filter(image, x, y, sigma=2.0)
                elif noise_level > 0.2:  # Bruit modéré
                    # Filtre bilateral (préserve contours)
                    denoised[y, x] = self.bilateral_filter(image, x, y)
                # Zones peu bruitées : pas de filtrage
        
        return denoised
\`\`\`

#### Formats de fichiers et compression

**RAW vs JPEG - Philosophies différentes :**
\`\`\`python
class ImageFormats:
    def __init__(self):
        self.format_comparison = {
            'RAW': {
                'description': 'Données brutes capteur non traitées',
                'bit_depth': '12-16 bits par canal',
                'compression': 'Sans perte ou légèrement compressé',
                'file_size': '25-100 MB',
                'editing_latitude': 'Maximale (récupération hautes/basses lumières)',
                'workflow': 'Traitement obligatoire',
                'applications': 'Professionnel, post-traitement intensif'
            },
            'JPEG': {
                'description': 'Image traitée et compressée',
                'bit_depth': '8 bits par canal',
                'compression': 'Avec perte (réglable)',
                'file_size': '2-15 MB',
                'editing_latitude': 'Limitée (dégradation qualité)',
                'workflow': 'Prêt à utiliser',
                'applications': 'Grand public, partage web, archivage'
            },
            'HEIF': {
                'description': 'Successeur JPEG (Apple/Samsung)',
                'bit_depth': '8-16 bits par canal',
                'compression': 'H.265 très efficace',
                'file_size': '50% plus petit que JPEG',
                'editing_latitude': 'Meilleure que JPEG',
                'workflow': 'Support limité logiciels',
                'applications': 'Smartphones, stockage optimisé'
            }
        }
    
    def jpeg_compression_analysis(self):
        """Analyse détaillée compression JPEG"""
        return {
            'algorithm_steps': {
                '1_color_space': 'RGB → YCbCr (séparation luminance/chrominance)',
                '2_subsampling': 'Réduction résolution chrominance (4:2:2 ou 4:2:0)',
                '3_block_division': 'Division en blocs 8×8 pixels',
                '4_dct_transform': 'Transformée cosinus discrète (fréquentiel)',
                '5_quantization': 'Réduction précision hautes fréquences',
                '6_entropy_coding': 'Compression Huffman (codes longueur variable)',
                '7_file_structure': 'Encapsulation format JFIF/Exif'
            },
            'quality_impact': {
                'quality_100': 'Quasi sans perte (facteur compression 3:1)',
                'quality_95': 'Excellent (facteur compression 6:1)',
                'quality_85': 'Très bon (facteur compression 10:1)',
                'quality_75': 'Bon (facteur compression 15:1)',
                'quality_50': 'Moyen (facteur compression 25:1)',
                'quality_25': 'Faible (facteur compression 50:1)',
                'quality_10': 'Très faible (facteur compression 100:1)'
            },
            'artifacts_analysis': {
                'blocking': 'Visible blocs 8×8 (basse qualité)',
                'ringing': 'Oscillations près contours nets',
                'color_bleeding': 'Bavures couleur (subsampling chrominance)',
                'mosquito_noise': 'Bruit granulaire zones uniformes'
            }
        }
\`\`\`

### Algorithmes de traitement d'image

#### Amélioration d'image

**Renforcement de la netteté :**
\`\`\`python
class ImageEnhancement:
    def __init__(self):
        self.sharpening_kernels = {
            'simple': np.array([
                [0, -1, 0],
                [-1, 5, -1],
                [0, -1, 0]
            ]),
            'complex': np.array([
                [-1, -1, -1],
                [-1,  9, -1],
                [-1, -1, -1]
            ])
        }
    
    def unsharp_masking(self, image, radius=2, amount=1.0, threshold=0):
        """Masque flou pour renforcement netteté"""
        # 1. Création masque flou (Gaussien)
        blurred = self.gaussian_blur(image, radius)
        
        # 2. Calcul masque (différence image originale - floue)
        mask = image - blurred
        
        # 3. Application seuil (éviter amplifier bruit)
        mask[np.abs(mask) < threshold] = 0
        
        # 4. Addition masque pondéré à image originale
        sharpened = image + amount * mask
        
        # 5. Limitation valeurs [0, 255]
        sharpened = np.clip(sharpened, 0, 255)
        
        return sharpened.astype(np.uint8)
    
    def adaptive_histogram_equalization(self, image, clip_limit=2.0):
        """Égalisation histogramme adaptative (CLAHE)"""
        # Division image en tuiles
        tile_size = (64, 64)
        height, width = image.shape[:2]
        
        enhanced = np.copy(image)
        
        for y in range(0, height, tile_size[0]):
            for x in range(0, width, tile_size[1]):
                # Extraction tuile
                tile = image[y:y+tile_size[0], x:x+tile_size[1]]
                
                # Calcul histogramme local
                hist, bins = np.histogram(tile, bins=256, range=(0, 256))
                
                # Limitation contraste (CLAHE)
                hist = self.clip_histogram(hist, clip_limit)
                
                # Égalisation locale
                enhanced_tile = self.equalize_tile(tile, hist)
                
                # Remplacement dans image
                enhanced[y:y+tile_size[0], x:x+tile_size[1]] = enhanced_tile
        
        return enhanced
    
    def hdr_tone_mapping(self, hdr_image):
        """Tone mapping HDR vers gamme affichable"""
        # Algorithme Reinhard global
        luminance = 0.299 * hdr_image[:,:,0] + 0.587 * hdr_image[:,:,1] + 0.114 * hdr_image[:,:,2]
        
        # Calcul luminance moyenne logarithmique
        log_avg = np.exp(np.mean(np.log(luminance + 1e-6)))
        
        # Normalisation
        scaled_luminance = luminance / log_avg
        
        # Tone mapping
        tone_mapped = scaled_luminance / (1 + scaled_luminance)
        
        # Application aux canaux couleur
        result = np.zeros_like(hdr_image)
        for i in range(3):
            result[:,:,i] = hdr_image[:,:,i] * tone_mapped / luminance
        
        return np.clip(result * 255, 0, 255).astype(np.uint8)
\`\`\`

#### Intelligence artificielle en traitement d'image

**Super-résolution par IA :**
\`\`\`python
class AIImageProcessing:
    def __init__(self):
        self.neural_networks = {
            'super_resolution': self.load_srcnn_model(),
            'denoising': self.load_dncnn_model(),
            'style_transfer': self.load_neural_style_model()
        }
    
    def super_resolution_cnn(self, low_res_image, scale_factor=4):
        """Super-résolution par réseau convolutionnel"""
        # Architecture SRCNN simplifiée
        # Couche 1: Extraction features
        conv1 = self.conv2d(low_res_image, filters=64, kernel_size=9, activation='relu')
        
        # Couche 2: Mapping non-linéaire
        conv2 = self.conv2d(conv1, filters=32, kernel_size=1, activation='relu')
        
        # Couche 3: Reconstruction
        conv3 = self.conv2d(conv2, filters=3, kernel_size=5, activation='linear')
        
        # Upsampling bicubique puis CNN
        upsampled = self.bicubic_upsampling(low_res_image, scale_factor)
        super_res = upsampled + conv3  # Résiduel
        
        return super_res
    
    def ai_denoising(self, noisy_image):
        """Débruitage par DnCNN"""
        # Réseau résiduel : apprend le bruit à soustraire
        noise_estimate = self.dncnn_forward(noisy_image)
        denoised = noisy_image - noise_estimate
        
        return np.clip(denoised, 0, 255).astype(np.uint8)
    
    def computational_photography_pipeline(self, multi_frame_input):
        """Pipeline photographie computationnelle"""
        frames = multi_frame_input
        
        # 1. Alignement frames (stabilisation)
        aligned_frames = self.optical_flow_alignment(frames)
        
        # 2. Fusion HDR multi-exposition
        hdr_image = self.hdr_merge(aligned_frames)
        
        # 3. Super-résolution multi-frame
        super_res = self.multi_frame_super_resolution(aligned_frames)
        
        # 4. Débruitage temporal
        denoised = self.temporal_denoising(aligned_frames)
        
        # 5. Tone mapping intelligent
        final_image = self.ai_tone_mapping(hdr_image)
        
        return {
            'hdr_merged': hdr_image,
            'super_resolution': super_res,
            'denoised': denoised,
            'final_enhanced': final_image
        }
\`\`\`

### Compression avancée et formats émergents

#### HEIF/HEVC et compression moderne

**Comparaison efficacité compression :**
\`\`\`python
class ModernCompression:
    def __init__(self):
        self.codec_comparison = {
            'JPEG': {
                'year': 1992,
                'algorithm': 'DCT + Quantization',
                'compression_ratio': '10:1 - 20:1',
                'quality_retention': 'Dégradation visible >15:1',
                'features': ['Baseline', 'Progressive'],
                'browser_support': '100%'
            },
            'WebP': {
                'year': 2010,
                'algorithm': 'VP8 intra-frame + prédiction',
                'compression_ratio': '25-35% plus efficace que JPEG',
                'quality_retention': 'Meilleure à ratio équivalent',
                'features': ['Lossy', 'Lossless', 'Animation', 'Alpha'],
                'browser_support': '95%+'
            },
            'HEIF': {
                'year': 2015,
                'algorithm': 'H.265/HEVC intra-frame',
                'compression_ratio': '50% plus efficace que JPEG',
                'quality_retention': 'Excellente même haute compression',
                'features': ['16-bit', 'Métadonnées riches', 'Séquences'],
                'browser_support': 'Limité (Safari iOS/macOS)'
            },
            'AVIF': {
                'year': 2019,
                'algorithm': 'AV1 intra-frame',
                'compression_ratio': '60% plus efficace que JPEG',
                'quality_retention': 'État de l\'art',
                'features': ['HDR', 'Large gamut', 'Alpha', 'Animation'],
                'browser_support': 'Croissant (Chrome, Firefox)'
            }
        }
    
    def analyze_heif_advantages(self):
        """Analyse avantages HEIF/HEVC"""
        return {
            'technical_improvements': {
                'advanced_prediction': 'Prédiction intra/inter améliorée',
                'flexible_block_sizes': 'Blocs 4×4 à 64×64 (vs 8×8 JPEG)',
                'better_quantization': 'Quantification adaptative',
                'entropy_coding': 'CABAC plus efficace que Huffman'
            },
            'feature_advantages': {
                'bit_depth': 'Support natif 10-16 bits (vs 8 bits JPEG)',
                'color_space': 'Rec.2020, DCI-P3 (vs sRGB JPEG)',
                'metadata': 'Métadonnées riches (depth maps, HDR)',
                'container': 'Multiples images, séquences, thumbnails'
            },
            'real_world_benefits': {
                'storage_savings': '40-60% réduction taille fichiers',
                'image_quality': 'Meilleure préservation détails',
                'hdr_support': 'Images HDR10, Dolby Vision natives',
                'computational_photography': 'Support multi-exposition native'
            }
        }
\`\`\`

#### Formats vectoriels et compression adaptative

**SVG et imagerie vectorielle :**
\`\`\`python
class VectorImageFormats:
    def __init__(self):
        self.vector_advantages = {
            'scalability': 'Résolution indépendante',
            'file_size': 'Très compact pour images simples',
            'editability': 'Modification paramétrique',
            'interactivity': 'Support animations CSS/JS',
            'accessibility': 'Contenu texte indexable'
        }
    
    def svg_optimization_techniques(self):
        """Techniques optimisation SVG"""
        return {
            'path_simplification': {
                'description': 'Réduction nombre points courbes',
                'tools': ['Simplify.js', 'SVGO'],
                'gain': '20-50% réduction taille'
            },
            'decimal_precision': {
                'description': 'Limitation précision coordonnées',
                'example': '10.123456 → 10.1',
                'gain': '10-20% réduction taille'
            },
            'attribute_optimization': {
                'description': 'Suppression attributs par défaut',
                'example': 'fill="black" (défaut) supprimé',
                'gain': '5-15% réduction taille'
            },
            'gzip_compression': {
                'description': 'Compression texte SVG',
                'format': 'SVGZ',
                'gain': '60-80% réduction taille finale'
            }
        }
    
    def adaptive_format_selection(self, image_characteristics):
        """Sélection format optimal selon contenu"""
        content_type = image_characteristics['type']
        color_count = image_characteristics['colors']
        has_transparency = image_characteristics['transparency']
        target_use = image_characteristics['usage']
        
        recommendations = []
        
        if content_type == 'photograph':
            if target_use == 'web':
                recommendations.append('WebP (moderne) ou JPEG (compatible)')
            elif target_use == 'print':
                recommendations.append('TIFF non compressé ou JPEG haute qualité')
            elif target_use == 'archive':
                recommendations.append('RAW + TIFF comme master')
                
        elif content_type == 'illustration':
            if color_count < 256:
                recommendations.append('PNG-8 ou GIF (si animation)')
            elif has_transparency:
                recommendations.append('PNG-24 ou WebP avec alpha')
            else:
                recommendations.append('JPEG ou WebP')
                
        elif content_type == 'line_art':
            if color_count < 16:
                recommendations.append('SVG (vectoriel idéal)')
            else:
                recommendations.append('PNG-8 avec palette optimisée')
        
        return {
            'primary_recommendation': recommendations[0] if recommendations else 'PNG-24',
            'alternatives': recommendations[1:],
            'reasoning': self.explain_format_choice(image_characteristics)
        }
\`\`\`

Cette analyse complète du traitement et de la compression d'images révèle la complexité technique derrière chaque photo numérique et l'importance cruciale de ces algorithmes pour la qualité finale des images.
      `,
      image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800',
      imageSource: 'Photo par Aideal Hwa sur Unsplash'
    },
    {
      id: 'enjeux-ethiques',
      title: 'Enjeux éthiques et manipulation d\'images',
      type: 'text',
      content: `## Authenticité et manipulation d'images

### Histoire de la manipulation photographique

#### Manipulation pré-numérique

**Techniques argentiques classiques :**
\`\`\`python
class AnalogManipulation:
    def __init__(self):
        self.techniques_history = {
            'early_photography': {
                'period': '1850-1900',
                'techniques': [
                    'Double exposition',
                    'Montage physique',
                    'Retouche pinceau sur négatif',
                    'Masquage lors tirage'
                ],
                'famous_examples': [
                    'Abraham Lincoln portrait composite (1860)',
                    'Cottingley Fairies (1917-1920)',
                    'Tourist Guy 9/11 (pré-numérique mais célèbre)'
                ]
            },
            'war_propaganda': {
                'period': '1900-1990',
                'purpose': 'Propagande politique et militaire',
                'techniques': [
                    'Suppression personnages (purges staliniennes)',
                    'Ajout éléments dramatiques',
                    'Recadrage tendancieux',
                    'Colorisation sélective'
                ],
                'impact': 'Manipulation opinion publique massive'
            },
            'commercial_retouching': {
                'period': '1960-2000',
                'purpose': 'Amélioration esthétique commerciale',
                'techniques': [
                    'Aérographe manuel',
                    'Peinture détails',
                    'Composite multi-négatifs',
                    'Filtres physiques'
                ],
                'evolution': 'Prémices standards beauté actuels'
            }
        }
    
    def analyze_pre_digital_impact(self):
        return {
            'limitations': [
                'Processus long et coûteux',
                'Expertise technique requise',
                'Difficulté reproduction masse',
                'Traces physiques détectables'
            ],
            'consequences': [
                'Manipulation limitée élites',
                'Public généralement confiant authenticité',
                'Détection possible par experts',
                'Impact localisé géographiquement'
            ]
        }
\`\`\`

#### Révolution numérique de la manipulation

**Photoshop et démocratisation :**
\`\`\`python
class DigitalManipulationEvolution:
    def __init__(self):
        self.milestone_software = {
            '1987_photoshop_1.0': {
                'capabilities': ['Retouche basique', 'Calques simples'],
                'accessibility': 'Professionnels seulement ($895)',
                'impact': 'Révolution workflow professionnel'
            },
            '1994_photoshop_3.0': {
                'capabilities': ['Calques avancés', 'Masques', 'Filtres'],
                'accessibility': 'Semi-professionnels',
                'impact': 'Standardisation industrie'
            },
            '2003_photoshop_cs': {
                'capabilities': ['Camera Raw', 'Scripting', '16-bit'],
                'accessibility': 'Photographes amateurs avancés',
                'impact': 'Workflow RAW démocratisé'
            },
            '2015_ai_integration': {
                'capabilities': ['Content-Aware Fill', 'Face-Aware Liquify'],
                'accessibility': 'Utilisateurs moyens',
                'impact': 'Manipulation semi-automatique'
            },
            '2021_neural_filters': {
                'capabilities': ['Age modification', 'Expression change', 'Style transfer'],
                'accessibility': 'Grand public',
                'impact': 'Manipulation réaliste accessible'
            }
        }
    
    def modern_manipulation_categories(self):
        return {
            'cosmetic_enhancement': {
                'description': 'Amélioration apparence',
                'techniques': [
                    'Suppression imperfections peau',
                    'Modification proportions corporelles',
                    'Changement couleur yeux/cheveux',
                    'Blanchiment dents'
                ],
                'prevalence': '99% photos mode/beauté',
                'ethical_concerns': 'Standards beauté irréalistes'
            },
            'content_manipulation': {
                'description': 'Modification contenu factuel',
                'techniques': [
                    'Ajout/suppression personnes',
                    'Modification arrière-plans',
                    'Changement expressions faciales',
                    'Insertion objets fictifs'
                ],
                'prevalence': 'Courant médias, publicité',
                'ethical_concerns': 'Désinformation, faux témoignages'
            },
            'deepfake_integration': {
                'description': 'Remplacement visages IA',
                'techniques': [
                    'Face swap neural networks',
                    'Expression transfer',
                    'Voice sync video',
                    'Full body puppeteering'
                ],
                'prevalence': 'Émergent mais croissant',
                'ethical_concerns': 'Usurpation identité, fake news'
            }
        }
\`\`\`

### Technologies de détection

#### Analyse forensique numérique

**Méthodes techniques de détection :**
\`\`\`python
class ImageForensics:
    def __init__(self):
        self.detection_methods = {
            'metadata_analysis': {
                'description': 'Analyse données EXIF',
                'indicators': [
                    'Incohérences timestamps',
                    'Logiciels édition détectés',
                    'Géolocalisation impossible',
                    'Données appareil photo manquantes'
                ],
                'reliability': 'Faible (facilement effaçable)',
                'tools': ['ExifTool', 'Jeffrey\'s EXIF Viewer']
            },
            'compression_artifacts': {
                'description': 'Analyse artefacts compression',
                'indicators': [
                    'Double compression JPEG',
                    'Grilles compression différentes',
                    'Niveaux qualité hétérogènes',
                    'Blocs 8×8 incohérents'
                ],
                'reliability': 'Moyenne (expertisé requis)',
                'tools': ['JPEGsnoop', 'Amped FIVE']
            },
            'lighting_analysis': {
                'description': 'Cohérence éclairage scène',
                'indicators': [
                    'Directions ombres incohérentes',
                    'Sources lumière impossibles',
                    'Reflets manquants/ajoutés',
                    'Température couleur variable'
                ],
                'reliability': 'Élevée (difficile falsifier)',
                'tools': ['Forensic analysis manuel', 'Adobe Forensics']
            },
            'noise_pattern_analysis': {
                'description': 'Analyse patterns bruit capteur',
                'indicators': [
                    'PRNU (Photo Response Non-Uniformity)',
                    'Bruit thermique incohérent',
                    'Patterns filtrage différents',
                    'Réseaux neuraux détection'
                ],
                'reliability': 'Très élevée (signature unique)',
                'tools': ['Recherche académique', 'Logiciels spécialisés']
            }
        }
    
    def deep_learning_detection(self, image):
        """Détection manipulation par IA"""
        # Modèle CNN entraîné sur millions d'images
        features = self.extract_manipulation_features(image)
        
        detection_results = {
            'overall_authenticity': self.cnn_authenticity_score(features),
            'specific_manipulations': {
                'face_swap': self.detect_face_replacement(image),
                'content_aware_fill': self.detect_inpainting(image),
                'clone_stamp': self.detect_cloning(image),
                'frequency_filtering': self.detect_frequency_manipulation(image)
            },
            'confidence_map': self.generate_manipulation_heatmap(image),
            'temporal_consistency': self.check_video_consistency(image) if self.is_video_frame(image) else None
        }
        
        return detection_results
    
    def blockchain_provenance(self, image):
        """Traçabilité blockchain photos"""
        return {
            'concept': 'Enregistrement hash image sur blockchain',
            'workflow': [
                '1. Capture image avec hash cryptographique',
                '2. Enregistrement blockchain timestamp',
                '3. Métadonnées photographe/lieu/conditions',
                '4. Vérification ultérieure par hash'
            ],
            'advantages': [
                'Immutabilité historique',
                'Preuves temporelles',
                'Décentralisation confiance',
                'Attribution claire auteur'
            ],
            'limitations': [
                'Adoption limitée actuellement',
                'Coût énergétique blockchain',
                'Ne garantit pas contenu original',
                'Complexité technique grand public'
            ],
            'implementations': [
                'Kodak KODAKOne',
                'Canon/Adobe Content Authenticity Initiative',
                'Project Origin (Microsoft/BBC)'
            ]
        }
\`\`\`

### Impact sociétal et psychologique

#### Standards de beauté et santé mentale

**Influence réseaux sociaux :**
\`\`\`python
class SocialMediaImpact:
    def __init__(self):
        self.beauty_standards_distortion = {
            'instagram_reality': {
                'statistics': {
                    'filtered_photos': '87% posts beauté utilisent filtres',
                    'editing_apps': '64% utilisatrices retouchent selfies',
                    'time_spent_editing': '16 minutes moyenne/photo',
                    'comparison_behavior': '71% comparent apparence aux photos'
                },
                'psychological_effects': [
                    'Dysmorphie corporelle',
                    'Estime de soi dégradée',
                    'Anxiété sociale',
                    'Comportements compensatoires'
                ]
            },
            'unrealistic_standards': {
                'common_modifications': [
                    'Peau parfaite (0% imperfections)',
                    'Proportions corporelles impossibles',
                    'Symétrie faciale artificielle',
                    'Couleurs yeux/cheveux irréalistes'
                ],
                'industry_impact': [
                    'Chirurgie esthétique +158% (2010-2020)',
                    'Produits cosmétiques correcteurs',
                    'Applications beautification mobiles',
                    'Filtres temps réel généralisés'
                ]
            }
        }
    
    def analyze_mental_health_correlations(self):
        """Corrélations santé mentale et exposition images retouchées"""
        return {
            'vulnerable_populations': {
                'adolescents_13_17': {
                    'exposure_rate': '95% utilisent réseaux sociaux',
                    'daily_usage': '7-9 heures/jour',
                    'mental_health_trends': [
                        '+25% troubles anxiété (2015-2020)',
                        '+18% dépression adolescents',
                        '+31% dysmorphie corporelle',
                        '-12% estime de soi globale'
                    ]
                },
                'young_women_18_25': {
                    'exposure_rate': '99% utilisent Instagram',
                    'editing_behavior': '78% retouchent photos régulièrement',
                    'comparison_frequency': 'Moyenne 47 comparisons/jour',
                    'interventions': [
                        'Applications détox réseaux sociaux',
                        'Campagnes body positivity',
                        'Éducation médiatique',
                        'Régulation publicité ciblée'
                    ]
                }
            },
            'positive_movements': {
                'authenticity_campaigns': [
                    '#NoFilter movement',
                    '#RealSkin hashtags',
                    'Dove Real Beauty campaigns',
                    'Instagram hiding likes experiment'
                ],
                'platform_responses': [
                    'TikTok effet beauté disclaimers',
                    'Instagram hidden likes tests',
                    'Snapchat body dysmorphia warnings',
                    'YouTube demonetization retouching tutorials'
                ]
            }
        }
\`\`\`

#### Désinformation et fake news visuelles

**Manipulation de l'information :**
\`\`\`python
class VisualMisinformation:
    def __init__(self):
        self.disinformation_tactics = {
            'context_manipulation': {
                'description': 'Image vraie, contexte faux',
                'examples': [
                    'Photo ancienne présentée comme récente',
                    'Événement différent même image',
                    'Géolocalisation erronée',
                    'Acteurs différents identifiés'
                ],
                'prevalence': '60% fake news visuelles',
                'detection_difficulty': 'Très difficile techniquement'
            },
            'synthetic_media': {
                'description': 'Images/vidéos entièrement artificielles',
                'technologies': [
                    'GANs (Generative Adversarial Networks)',
                    'StyleGAN pour visages',
                    'DeepFake videos',
                    'AI-generated scenarios'
                ],
                'quality_evolution': {
                    '2018': 'Détectable par œil humain',
                    '2020': 'Quasi-indétectable grand public',
                    '2022': 'Temps réel possible',
                    '2024': 'Qualité photo-réaliste parfaite'
                }
            },
            'emotional_manipulation': {
                'description': 'Exploitation réponses émotionnelles',
                'techniques': [
                    'Images choquantes hors contexte',
                    'Victimisation enfants/animaux',
                    'Catastrophes naturelles detournées',
                    'Violence communautaire amplifiée'
                ],
                'psychological_impact': [
                    'Polarisation opinions',
                    'Radicalisation groupes',
                    'Anxiété collective',
                    'Défiance institutionnelle'
                ]
            }
        }
    
    def case_study_covid_misinfo(self):
        """Étude cas : désinformation visuelle COVID-19"""
        return {
            'hospital_overwhelm_fake_images': {
                'tactic': 'Photos hôpitaux bondés autres pays/périodes',
                'impact': 'Minimisation gravité pandémie',
                'detection_methods': [
                    'Reverse image search',
                    'Metadata analysis',
                    'Expert hospital verification',
                    'Cross-referencing news sources'
                ]
            },
            'vaccine_side_effects_fakes': {
                'tactic': 'Images supposed effets secondaires extrêmes',
                'impact': 'Hesitation vaccinale accrue',
                'psychological_mechanism': 'Availability heuristic (surestimation risques visuels)',
                'counter_measures': [
                    'Fact-checking partnerships',
                    'Medical expert verification',
                    'Platform content warnings',
                    'Educational media literacy'
                ]
            },
            'protest_manipulation': {
                'tactic': 'Images manifestations détournées/amplifiées',
                'impact': 'Polarisation politique exacerbée',
                'technical_analysis': [
                    'Crowd size estimation algorithms',
                    'Weather/lighting consistency checks',
                    'Architectural landmark verification',
                    'Social media timestamp correlation'
                ]
            }
        }
\`\`\`

### Régulation et éthique

#### Approches réglementaires mondiales

**Cadres juridiques émergents :**
\`\`\`python
class DigitalImageRegulation:
    def __init__(self):
        self.regulatory_approaches = {
            'european_union': {
                'ai_act_provisions': {
                    'deepfake_labeling': 'Obligation marquage contenu IA',
                    'synthetic_media_disclosure': 'Transparence génération automatique',
                    'penalties': 'Amendes jusqu\'à 6% CA mondial',
                    'scope': 'Systèmes IA à risque élevé'
                },
                'gdpr_image_rights': {
                    'consent_requirements': 'Consentement explicite traitement biométrique',
                    'right_to_deletion': 'Effacement images personnelles',
                    'data_minimization': 'Limitation collecte nécessaire',
                    'profiling_restrictions': 'Limitations profilage automatisé'
                }
            },
            'united_states': {
                'sectoral_approach': {
                    'california_privacy_laws': 'CCPA/CPRA protection consommateurs',
                    'ftc_enforcement': 'Protection contre pratiques trompeuses',
                    'first_amendment_tensions': 'Liberté expression vs régulation',
                    'state_level_initiatives': 'Lois anti-deepfake spécifiques'
                },
                'platform_self_regulation': {
                    'content_moderation': 'Policies communautaires',
                    'ai_detection_tools': 'Investissements détection automatique',
                    'transparency_reports': 'Rapports suppression contenu',
                    'researcher_access': 'APIs données recherche académique'
                }
            },
            'china': {
                'state_control_model': {
                    'deepfake_regulations': 'Interdiction sans autorisation',
                    'social_credit_integration': 'Impact score citoyen',
                    'platform_liability': 'Responsabilité stricte plateformes',
                    'content_pre_approval': 'Validation préalable contenu'
                }
            }
        }
    
    def industry_self_regulation_initiatives(self):
        """Initiatives auto-régulation industrie"""
        return {
            'content_authenticity_initiative': {
                'participants': ['Adobe', 'Canon', 'Microsoft', 'Twitter'],
                'technology': 'C2PA (Coalition for Content Provenance)',
                'mechanism': 'Métadonnées cryptographiques immutables',
                'adoption_challenges': [
                    'Coût implémentation',
                    'Interopérabilité systèmes',
                    'Résistance utilisateurs',
                    'Complexité technique'
                ]
            },
            'platform_policies': {
                'facebook_meta': {
                    'deepfake_policy': 'Suppression vidéos deepfake malveillantes',
                    'fact_checking': 'Partenariats organismes vérification',
                    'ai_labeling': 'Étiquetage contenu IA détecté',
                    'appeals_process': 'Processus recours automatisé'
                },
                'youtube_google': {
                    'synthetic_media_policy': 'Suppression contenu trompeur',
                    'creator_education': 'Formation créateurs authentification',
                    'technology_investment': 'R&D détection manipulations',
                    'transparency_center': 'Publication règles modération'
                }
            },
            'professional_standards': {
                'journalism': [
                    'AP Stylebook guidelines image editing',
                    'Reuters picture standards',
                    'National Press Photographers Association ethics',
                    'World Press Photo contest rules'
                ],
                'advertising': [
                    'ASA (UK) retouching disclosure requirements',
                    'France anti-retouching law models',
                    'Industry self-regulation beauty standards',
                    'Platform-specific advertising policies'
                ]
            }
        }
\`\`\`

#### Éthique et bonnes pratiques

**Framework éthique développement IA images :**
\`\`\`python
class EthicalAIImageFramework:
    def __init__(self):
        self.ethical_principles = {
            'transparency': {
                'description': 'Divulgation claire génération/modification IA',
                'implementation': [
                    'Watermarking visible contenu synthétique',
                    'Métadonnées traçables',
                    'Documentation processus création',
                    'Éducation utilisateurs outils'
                ]
            },
            'consent': {
                'description': 'Accord explicite personnes représentées',
                'implementation': [
                    'Opt-in pour utilisation likeness',
                    'Révocation consentement possible',
                    'Protection mineurs renforcée',
                    'Clarté utilisation commerciale'
                ]
            },
            'authenticity': {
                'description': 'Préservation véracité information',
                'implementation': [
                    'Standards journalistiques renforcés',
                    'Séparation art/information',
                    'Contexte approprié diffusion',
                    'Correction erreurs publiques'
                ]
            },
            'dignity': {
                'description': 'Respect dignité humaine représentations',
                'implementation': [
                    'Interdiction deepfake non-consensuel',
                    'Protection contre exploitation',
                    'Standards décence communautaires',
                    'Recours juridiques effectifs'
                ]
            }
        }
    
    def best_practices_creators(self):
        """Bonnes pratiques créateurs contenu"""
        return {
            'professional_photographers': [
                'Documentation process post-traitement',
                'Distinction enhancement vs manipulation',
                'Transparence avec clients/éditeurs',
                'Archivage images originales',
                'Formation continue éthique'
            ],
            'social_media_influencers': [
                'Disclosure filtres/retouches',
                'Promotion body positivity',
                'Éducation audiences jeunes',
                'Responsabilité influence exercée',
                'Collaboration marques éthiques'
            ],
            'news_organizations': [
                'Policies éditoriales strictes',
                'Formation staff détection manipulations',
                'Vérification sources multiples',
                'Correction erreurs transparente',
                'Investment in detection technology'
            ],
            'ai_researchers_developers': [
                'Impact assessment sociétal',
                'Safeguards against misuse',
                'Open research publication',
                'Stakeholder engagement',
                'Ethical review processes'
            ]
        }
\`\`\`

Cette exploration complète des enjeux éthiques révèle que la photographie numérique n'est plus seulement une question technique, mais pose des défis fondamentaux sur la vérité, l'authenticité et notre rapport à la réalité dans une société de l'image.
      `,
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800',
      imageSource: 'Photo par Lechon Kirb sur Unsplash'
    },
    {
      id: 'innovations-futures',
      title: 'Innovations et technologies émergentes',
      type: 'text',
      content: `## Photographie computationnelle

### Au-delà de la capture traditionnelle

#### Redéfinition de la photographie

**Passage de physique à algorithmique :**
La photographie computationnelle révolutionne le concept même de "prise de vue" en remplaçant les contraintes physiques par des solutions logicielles.

\`\`\`python
class ComputationalPhotography:
    def __init__(self):
        self.paradigm_shift = {
            'traditional_photography': {
                'process': 'Lumière → Objectif → Capteur → Image finale',
                'limitations': [
                    'Une seule exposition',
                    'Dynamique limitée capteur',
                    'Profondeur de champ fixe',
                    'Conditions éclairage contraignantes'
                ],
                'quality_factors': [
                    'Qualité optique objectif',
                    'Taille capteur',
                    'Stabilité photographe',
                    'Conditions lumière'
                ]
            },
            'computational_photography': {
                'process': 'Multi-capture → Algorithmes → Fusion intelligente → Image optimale',
                'capabilities': [
                    'HDR temps réel',
                    'Super-résolution multi-frame',
                    'Profondeur de champ variable post-capture',
                    'Éclairage synthétique'
                ],
                'quality_factors': [
                    'Sophistication algorithmes',
                    'Puissance calcul',
                    'Qualité modèles IA',
                    'Base données apprentissage'
                ]
            }
        }
    
    def multi_frame_techniques(self):
        """Techniques multi-frames avancées"""
        return {
            'hdr_plus': {
                'description': 'HDR par fusion expositions multiples',
                'algorithm': 'Google Pixel HDR+',
                'process': [
                    '1. Capture 5-15 frames burst',
                    '2. Alignement subpixel images',
                    '3. Rejet frames floutées',
                    '4. Fusion pondérée dynamique',
                    '5. Tone mapping local adaptatif'
                ],
                'benefits': [
                    'Dynamique 14+ stops',
                    'Réduction bruit 90%',
                    'Détails ombres/hautes lumières',
                    'Pas de ghosting mouvement'
                ]
            },
            'night_sight': {
                'description': 'Photographie nocturne sans trépied',
                'algorithm': 'Machine learning + fusion temporelle',
                'process': [
                    '1. Détection mouvement scène',
                    '2. Adaptation durée exposition',
                    '3. Capture 6-15 frames',
                    '4. Stabilisation optique/électronique',
                    '5. Fusion intelligente ML'
                ],
                'innovation': 'Photos nettes 4 secondes exposition main levée'
            },
            'super_resolution': {
                'description': 'Augmentation résolution par multi-sampling',
                'algorithm': 'Pixel shift + reconstruction',
                'process': [
                    '1. Micro-décalages capteur (0.5 pixel)',
                    '2. Capture 4-16 images décalées',
                    '3. Interpolation sous-pixel',
                    '4. Reconstruction haute résolution',
                    '5. Post-traitement IA'
                ],
                'results': 'Résolution effective 4x sans interpolation'
            }
        }
\`\`\`

#### Réinvention de l'optique par logiciel

**Objectifs virtuels et correction aberrations :**
\`\`\`python
class VirtualOptics:
    def __init__(self):
        self.software_lens_corrections = {
            'distortion_correction': {
                'types': ['Barrel', 'Pincushion', 'Mustache'],
                'algorithm': 'Polynomial warping + interpolation',
                'real_time': 'Possible sur smartphones haut de gamme',
                'quality': 'Quasi-parfaite avec calibration'
            },
            'chromatic_aberration': {
                'cause': 'Dispersion lumière différentes longueurs onde',
                'detection': 'Analyse franges colorées contours',
                'correction': 'Décalage sélectif canaux couleur',
                'effectiveness': '95% réduction visible'
            },
            'vignetting_removal': {
                'detection': 'Modélisation fall-off lumineux',
                'correction': 'Gain adaptatif radial',
                'challenges': 'Préservation caractère artistique',
                'automation': 'Profils objectifs base données'
            }
        }
    
    def revolutionary_techniques(self):
        """Techniques révolutionnaires optique computationnelle"""
        return {
            'light_field_photography': {
                'technology': 'Capteur microlentilles (Lytro)',
                'capability': 'Refocus post-capture infini',
                'data_structure': '4D light field (x, y, u, v)',
                'limitations': [
                    'Résolution réduite (trade-off)',
                    'Taille fichiers massive',
                    'Coût computationnel élevé',
                    'Adoption commerciale limitée'
                ],
                'evolution': 'Intégration smartphones (iPhone Pro depth)'
            },
            'coded_aperture': {
                'principle': 'Masque optique programmable',
                'benefits': [
                    'Extension profondeur champ',
                    'Réduction flou mouvement',
                    'Information 3D scène',
                    'Optimisation SNR'
                ],
                'applications': [
                    'Microscopie médicale',
                    'Astronomie',
                    'Surveillance',
                    'Réalité augmentée'
                ]
            },
            'fourier_ptychography': {
                'description': 'Super-résolution par illumination variable',
                'process': 'Multiples captures éclairages différents',
                'resolution_gain': '4-10x résolution native',
                'applications': 'Imagerie biomédicale, inspection industrielle'
            }
        }
\`\`\`

### Intelligence artificielle générative

#### Génération d'images par IA

**Évolution des modèles génératifs :**
\`\`\`python
class GenerativeAIEvolution:
    def __init__(self):
        self.model_generations = {
            'gan_era': {
                'period': '2014-2020',
                'breakthrough': 'Goodfellow GAN paper',
                'milestones': [
                    '2014: GAN original (64×64 flou)',
                    '2016: DCGAN (génération visages)',
                    '2018: StyleGAN (contrôle style)',
                    '2019: StyleGAN2 (photo-réalisme)',
                    '2020: StyleGAN3 (rotation équivariance)'
                ],
                'limitations': [
                    'Training instable',
                    'Mode collapse fréquent',
                    'Résolution limitée',
                    'Contrôle difficile'
                ]
            },
            'diffusion_era': {
                'period': '2020-présent',
                'breakthrough': 'Stable Diffusion public',
                'milestones': [
                    '2020: DDPM (Denoising Diffusion)',
                    '2021: DALL-E première version',
                    '2022: Stable Diffusion open source',
                    '2023: Midjourney v5 photo-réalisme',
                    '2024: DALL-E 3 compréhension avancée'
                ],
                'advantages': [
                    'Training stable',
                    'Qualité exceptionnelle',
                    'Contrôle précis prompts',
                    'Diversité génération'
                ]
            }
        }
    
    def analyze_generation_quality(self):
        """Analyse qualité génération actuelle"""
        return {
            'technical_metrics': {
                'resolution': 'Jusqu\'à 2048×2048 natif',
                'fid_score': '<10 (humain indistinguable)',
                'inception_score': '>8.5 (excellente diversité)',
                'lpips_distance': '<0.1 (cohérence perceptuelle)'
            },
            'qualitative_assessment': {
                'photorealism': '95% indistinguable photos réelles',
                'artistic_coherence': 'Styles artistiques maîtrisés',
                'concept_understanding': 'Composition complexe possible',
                'text_integration': 'Texte lisible dans images'
            },
            'remaining_challenges': [
                'Mains/doigts anatomiquement correctes',
                'Cohérence temporelle vidéos',
                'Physique réaliste objets',
                'Évitement biais formation'
            ]
        }
    
    def prompt_engineering_advanced(self):
        """Ingénierie prompts avancée"""
        return {
            'prompt_structure': {
                'subject': 'Élément principal (personne, objet, animal)',
                'style': 'Artistique (photographie, peinture, 3D)',
                'composition': 'Cadrage, angle, perspective',
                'lighting': 'Éclairage, ambiance, heure',
                'technical_specs': 'Résolution, ratio, qualité',
                'negative_prompts': 'Éléments à éviter'
            },
            'advanced_techniques': {
                'weight_modifiers': '(concept:1.2) pour emphase',
                'prompt_blending': '[concept1:concept2:0.5] fusion',
                'step_scheduling': 'Changement prompt cours génération',
                'controlnet_integration': 'Guidage par image référence'
            },
            'professional_workflows': {
                'concept_art': 'Itération rapide idées visuelles',
                'product_design': 'Variations design concepts',
                'marketing_content': 'Génération assets adaptatifs',
                'architectural_viz': 'Exploration spatiale créative'
            }
        }
\`\`\`

#### Impact sur l'industrie créative

**Transformation métiers visuels :**
\`\`\`python
class CreativeIndustryDisruption:
    def __init__(self):
        self.industry_transformation = {
            'photography': {
                'traditional_roles_affected': [
                    'Stock photography',
                    'Product photography basique',
                    'Portraits corporate standards',
                    'Architecture générique'
                ],
                'emerging_opportunities': [
                    'AI prompt specialist',
                    'Computational photography expert',
                    'Image authenticity consultant',
                    'Hybrid analog-digital artist'
                ],
                'skill_evolution': [
                    'Maîtrise outils IA génératifs',
                    'Direction artistique conceptuelle',
                    'Post-production AI-assisted',
                    'Storytelling multi-modal'
                ]
            },
            'graphic_design': {
                'democratization_effects': [
                    'Non-designers créent contenus visuels',
                    'Accélération processus idéation',
                    'Réduction coûts production',
                    'Accessibilité styles sophistiqués'
                ],
                'professional_adaptation': [
                    'Focus stratégie créative vs exécution',
                    'Curation et direction IA',
                    'Personnalisation masse',
                    'Innovation conceptuelle'
                ]
            },
            'advertising': {
                'personalization_revolution': {
                    'dynamic_ad_generation': 'Publicités générées temps réel',
                    'cultural_adaptation': 'Localisation automatique visuelle',
                    'a_b_testing_infinite': 'Variants créatifs illimités',
                    'demographic_targeting': 'Visuels adaptés audiences'
                },
                'ethical_considerations': [
                    'Transparence contenu généré IA',
                    'Évitement stéréotypes algorithmiques',
                    'Protection données biométriques',
                    'Authenticité marque préservée'
                ]
            }
        }
    
    def economic_impact_analysis(self):
        """Analyse impact économique IA générative"""
        return {
            'market_disruption': {
                'stock_photography': {
                    'market_size_2023': '4.2 milliards USD',
                    'ai_threat_level': 'Élevé (60-80% substitution)',
                    'timeline': '2024-2027 disruption majeure',
                    'adaptation_strategies': [
                        'Spécialisation niches techniques',
                        'Services éditoriaux haut de gamme',
                        'Authenticité garantie blockchain',
                        'Formation création prompts'
                    ]
                },
                'creative_agencies': {
                    'productivity_gains': '+200-500% vitesse production',
                    'cost_reductions': '-40-70% coûts créatifs',
                    'skill_premiums': 'Direction IA valorisée',
                    'business_model_shift': 'Volume → Strategy & Curation'
                }
            },
            'new_value_chains': {
                'ai_model_providers': [
                    'OpenAI (DALL-E)',
                    'Stability AI (Stable Diffusion)', 
                    'Midjourney',
                    'Adobe (Firefly)'
                ],
                'platform_monetization': [
                    'Subscription créateurs',
                    'API usage enterprise',
                    'Custom model training',
                    'Marketplace prompts/styles'
                ],
                'supporting_ecosystem': [
                    'Prompt engineering services',
                    'AI art direction consulting',
                    'Model fine-tuning specialists',
                    'Authenticity verification tools'
                ]
            }
        }
\`\`\`

### Technologies émergentes

#### Imagerie 3D et holographique

**Capture volumétrique et photogrammétrie :**
\`\`\`python
class VolumetricImaging:
    def __init__(self):
        self.capture_technologies = {
            'photogrammetry': {
                'principle': 'Reconstruction 3D par photos multiples',
                'requirements': '50-200 photos angles différents',
                'processing': 'Structure from Motion + Dense reconstruction',
                'accuracy': '1-2mm précision objets statiques',
                'applications': [
                    'Archéologie digitale',
                    'E-commerce 3D',
                    'Jeux vidéo assets',
                    'Architecture heritage'
                ]
            },
            'lidar_fusion': {
                'principle': 'Combinaison LiDAR + photographie',
                'advantages': [
                    'Géométrie précise instantanée',
                    'Texture haute résolution',
                    'Robustesse éclairage variable',
                    'Temps capture réduit'
                ],
                'devices': [
                    'iPhone Pro LiDAR scanner',
                    'iPad Pro depth cameras',
                    'Azure Kinect professional',
                    'Industrial 3D scanners'
                ]
            },
            'neural_radiance_fields': {
                'breakthrough': 'NeRF 2020 (Mildenhall et al.)',
                'innovation': 'Représentation 3D par réseaux neuronaux',
                'capabilities': [
                    'View synthesis photo-réaliste',
                    'Relighting scenes 3D',
                    'Novel viewpoint generation',
                    'Compact scene representation'
                ],
                'limitations': [
                    'Training computationnellement intensif',
                    'Objets statiques seulement',
                    'Qualité dépendante données entrée',
                    'Pas de temps réel (encore)'
                ]
            }
        }
    
    def holographic_displays_future(self):
        """Affichage holographique futur"""
        return {
            'current_limitations': [
                'Angles vision limités',
                'Résolution insuffisante',
                'Coût prohibitif',
                'Taille displays restreinte'
            ],
            'breakthrough_technologies': {
                'metasurface_optics': {
                    'description': 'Surfaces optiques nano-structurées',
                    'benefits': 'Contrôle précis phase/amplitude lumière',
                    'applications': 'Displays ultra-fins holographiques'
                },
                'spatial_light_modulators': {
                    'description': 'Modulation spatiale lumière électrique',
                    'resolution': 'Jusqu\'à 8K par œil',
                    'refresh_rate': '120 Hz holographique'
                },
                'volumetric_displays': {
                    'description': 'Affichage dans volume 3D réel',
                    'technologies': ['Plasma ionisation', 'Projection multi-plans'],
                    'viewing_angles': '360° sans lunettes'
                }
            },
            'timeline_predictions': {
                '2025-2027': 'Hologrammes tablettes/smartphones premium',
                '2028-2030': 'Displays holographiques grand public',
                '2030-2035': 'Télévision holographique domestique',
                '2035+': 'Réalité mixte holographique ubiquitaire'
            }
        }
\`\`\`

#### Interface cerveau-ordinateur et imagerie

**BCI et photographie mentale :**
\`\`\`python
class BrainComputerImaging:
    def __init__(self):
        self.research_frontiers = {
            'visual_cortex_decoding': {
                'current_state': 'Reconstruction grossière images vues',
                'technology': 'fMRI + deep learning',
                'resolution': '64×64 pixels formes basiques',
                'researchers': [
                    'UC Berkeley (Gallant lab)',
                    'ATR Japan (Kamitani lab)',
                    'Meta Reality Labs',
                    'Neuralink visual team'
                ]
            },
            'imagined_image_reconstruction': {
                'challenge': 'Décoder images mentales (non vues)',
                'approach': 'EEG + IA prédictive',
                'current_limitations': [
                    'Signal bruit très élevé',
                    'Variabilité inter-individuelle',
                    'Résolution temporelle insuffisante',
                    'Training extensive requis'
                ],
                'breakthrough_potential': '5-10 ans recherche intensive'
            }
        }
    
    def mind_photography_scenarios(self):
        """Scénarios photographie mentale futuriste"""
        return {
            'dream_recording': {
                'concept': 'Enregistrement rêves en images',
                'technical_requirements': [
                    'Interfaces non-invasives haute résolution',
                    'IA décodage états conscience',
                    'Reconstruction temps réel',
                    'Stockage expériences subjectives'
                ],
                'applications': [
                    'Thérapie troubles sommeil',
                    'Art expérientiel nouveau',
                    'Recherche neurosciences',
                    'Divertissement immersif'
                ]
            },
            'memory_photography': {
                'concept': 'Extraction souvenirs visuels',
                'challenges': [
                    'Mémoire reconstructive (pas photographique)',
                    'Subjectivité perception',
                    'Dégradation temporelle souvenirs',
                    'Implications légales témoignages'
                ],
                'potential_benefits': [
                    'Justice : témoignages objectifs',
                    'Médecine : diagnostic troubles mémoire',
                    'Thérapie : traitement traumatismes',
                    'Éducation : partage expériences'
                ]
            },
            'thought_to_image': {
                'concept': 'Génération images par pensée directe',
                'workflow_futur': [
                    '1. Intention créative formulée mentalement',
                    '2. Décodage neural patterns créatifs',
                    '3. Translation en prompts IA génératifs',
                    '4. Génération image correspondante',
                    '5. Feedback boucle fermée ajustements'
                ],
                'revolutionary_impact': [
                    'Créativité sans barrière technique',
                    'Expression artistique directe',
                    'Communication visuelle universelle',
                    'Nouveaux métiers direction mentale'
                ]
            }
        }
\`\`\`

### Défis et opportunités futures

#### Sustainability et empreinte carbone

**Impact environnemental photographie numérique :**
\`\`\`python
class EnvironmentalImpact:
    def __init__(self):
        self.carbon_footprint_analysis = {
            'hardware_manufacturing': {
                'smartphone_camera': '70 kg CO2 équivalent',
                'dslr_professional': '200-400 kg CO2 équivalent',
                'data_center_storage': '0.5 kg CO2/TB/an',
                'edge_processing_devices': '150-300 kg CO2 équivalent'
            },
            'computation_intensive_processes': {
                'ai_model_training': {
                    'gpt3_equivalent': '552 tonnes CO2',
                    'stable_diffusion_training': '~200 tonnes CO2',
                    'custom_model_fine_tuning': '1-10 tonnes CO2'
                },
                'image_generation': {
                    'per_image_generated': '0.1-1 g CO2',
                    'daily_global_generation': '~1 milliard images',
                    'annual_co2_footprint': '36-365 tonnes CO2'
                }
            },
            'storage_and_transfer': {
                'cloud_photo_storage': {
                    'google_photos_2024': '15 milliards photos uploadées/jour',
                    'storage_footprint': '0.5 g CO2/GB/an',
                    'transfer_footprint': '0.06 g CO2/GB'
                },
                'social_media_sharing': {
                    'instagram_daily_posts': '100 millions photos/jour',
                    'processing_footprint': '0.1 g CO2/photo',
                    'cdn_distribution': '0.05 g CO2/view'
                }
            }
        }
    
    def sustainability_solutions(self):
        """Solutions développement durable"""
        return {
            'green_computing': {
                'efficient_algorithms': [
                    'Compression IA plus efficace',
                    'Quantization modèles neuronaux',
                    'Pruning networks optimisation',
                    'Edge computing réduction transferts'
                ],
                'renewable_energy': [
                    'Data centers alimentés renouvelables',
                    'Carbon-neutral cloud providers',
                    'Local processing solaire',
                    'Grid-aware computing scheduling'
                ]
            },
            'circular_economy': {
                'hardware_longevity': [
                    'Modular camera design',
                    'Upgradeable components',
                    'Right-to-repair legislation',
                    'Refurbishment programs'
                ],
                'data_lifecycle': [
                    'Automatic duplicate detection',
                    'Intelligent archival systems',
                    'Lossy compression aged content',
                    'Carbon-aware deletion policies'
                ]
            },
            'conscious_creation': {
                'purposeful_photography': [
                    'Quality over quantity mindset',
                    'Local storage prioritization',
                    'Compressed format adoption',
                    'Generative AI efficiency optimization'
                ]
            }
        }
\`\`\`

Cette exploration des innovations futures révèle que nous ne sommes qu'au début d'une révolution technologique qui redéfinira complètement notre rapport à l'image, ouvrant des possibilités créatives inimaginables tout en posant de nouveaux défis éthiques et environnementaux.
      `,
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
      imageSource: 'Photo par Samsung Memory sur Unsplash'
    }
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Quelle est la principale différence technique entre un capteur CCD et un capteur CMOS ?',
      options: [
        'Le CCD est plus récent que le CMOS',
        'Le CCD lit les pixels séquentiellement, le CMOS permet un accès aléatoire',
        'Le CMOS produit toujours une meilleure qualité d\'image',
        'Le CCD ne peut pas faire de vidéo'
      ],
      correctAnswer: 1,
      explanation: 'Le CCD transfère les charges pixel par pixel de manière séquentielle, tandis que le CMOS permet d\'adresser individuellement chaque pixel, offrant plus de flexibilité et une consommation réduite.'
    },
    {
      id: 'q2',
      question: 'Qu\'est-ce que le démosaïcage dans le traitement d\'image numérique ?',
      options: [
        'La suppression du bruit de l\'image',
        'La conversion des données Bayer en image RGB complète',
        'La compression de l\'image pour réduire sa taille',
        'La correction de la balance des blancs'
      ],
      correctAnswer: 1,
      explanation: 'Le démosaïcage convertit les données du filtre Bayer (où chaque pixel ne capture qu\'une couleur) en une image RGB complète en interpolant les couleurs manquantes pour chaque pixel.'
    },
    {
      id: 'q3',
      question: 'Quel format d\'image offre le plus de latitude de post-traitement ?',
      options: [
        'JPEG',
        'PNG',
        'RAW',
        'GIF'
      ],
      correctAnswer: 2,
      explanation: 'Le format RAW contient les données brutes du capteur (12-16 bits par canal) sans traitement, offrant une latitude maximale pour les corrections d\'exposition, de couleur et de contraste.'
    },
    {
      id: 'q4',
      question: 'Qu\'est-ce que la photographie computationnelle ?',
      options: [
        'L\'utilisation d\'ordinateurs pour stocker des photos',
        'La retouche d\'images avec des logiciels',
        'L\'utilisation d\'algorithmes pour améliorer ou créer des images au-delà des limites physiques',
        'La conversion d\'images analogiques en numérique'
      ],
      correctAnswer: 2,
      explanation: 'La photographie computationnelle utilise des algorithmes avancés et l\'IA pour dépasser les limitations physiques des capteurs, créant des images impossibles à obtenir en une seule prise (HDR, super-résolution, etc.).'
    },
    {
      id: 'q5',
      question: 'Quel est le principal défi éthique posé par les outils de manipulation d\'image modernes ?',
      options: [
        'Ils sont trop compliqués à utiliser',
        'Ils coûtent trop cher',
        'Ils permettent de créer des images trompeuses difficiles à détecter',
        'Ils consomment trop d\'énergie'
      ],
      correctAnswer: 2,
      explanation: 'La facilité et la qualité des outils de manipulation modernes (IA génératives, retouche avancée) posent des problèmes d\'authenticité et de désinformation, car il devient très difficile de distinguer le vrai du faux.'
    },
    {
      id: 'q6',
      question: 'Que signifie "BSI" dans le contexte des capteurs photographiques ?',
      options: [
        'Basic Sensor Integration',
        'Back-Side Illuminated',
        'Binary Signal Interface',
        'Bright Scene Imaging'
      ],
      correctAnswer: 1,
      explanation: 'BSI (Back-Side Illuminated) désigne une architecture de capteur où la lumière arrive par l\'arrière, évitant l\'obstruction par les circuits et améliorant la sensibilité de 40-50%.'
    },
    {
      id: 'q7',
      question: 'Quel algorithme de compression est utilisé par le format JPEG ?',
      options: [
        'Transformée de Fourier rapide',
        'Transformée en cosinus discrète (DCT)',
        'Compression LZW',
        'Algorithme de Huffman uniquement'
      ],
      correctAnswer: 1,
      explanation: 'JPEG utilise la transformée en cosinus discrète (DCT) pour convertir l\'image dans le domaine fréquentiel, puis quantifie et compresse ces coefficients, permettant une compression avec perte efficace.'
    }
  ],
  sources: [
    'Holst, G.C. (2007). CCD Arrays, Cameras, and Displays. SPIE Press.',
    'Nakamura, J. (2017). Image Sensors and Signal Processing for Digital Still Cameras. CRC Press.',
    'Ramanath, R., Snyder, W.E., Yoo, Y., Drew, M.S. (2005). Color image processing pipeline. IEEE Signal Processing Magazine.',
    'Levoy, M. (2010). Computational photography. Computer, 43(8), 15-41.',
    'Baraniuk, C. (2019). The deepfake detection challenge (DFDC) dataset. arXiv preprint.',
    'Farid, H. (2009). Image forgery detection. IEEE Signal Processing Magazine, 26(2), 16-25.',
    'Goodfellow, I., et al. (2014). Generative adversarial nets. Advances in neural information processing systems.',
    'Mildenhall, B., et al. (2020). NeRF: Representing scenes as neural radiance fields for view synthesis. ECCV.',
    'Adobe Systems. (2019). Content Authenticity Initiative. Technical Whitepaper.',
    'European Commission. (2021). Artificial Intelligence Act. Proposal for a Regulation.',
    'Russell, S., Norvig, P. (2020). Artificial Intelligence: A Modern Approach. 4th Edition, Pearson.',
    'Digital Photography Review. (2024). Camera Sensor Technology Evolution Report.'
  ]
};