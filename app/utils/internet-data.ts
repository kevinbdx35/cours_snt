import type { Module } from '../types/snt';
import { YOUTUBE_URLS } from './youtube-urls';

export const internetModule: Module = {
  id: 'internet',
  title: 'Internet',
  description: 'Histoire, fonctionnement et protocoles d\'Internet',
  objectives: [
    'Comprendre l\'histoire et l\'évolution d\'Internet',
    'Maîtriser les concepts de base du réseau Internet',
    'Connaître les principaux protocoles de communication',
    'Comprendre l\'architecture client-serveur',
    'Analyser les enjeux de la neutralité du net'
  ],
  sections: [
    {
      id: 'histoire',
      title: 'Histoire d\'Internet',
      type: 'text',
      content: `## Les origines d'Internet (1962-1990)

### ARPANET : Les prémices (1962-1969)
En pleine Guerre froide, le département américain de la Défense (DARPA) lance le projet ARPANET en 1962. L'objectif : créer un réseau de communication décentralisé capable de résister à une attaque nucléaire (Leiner et al., 1997).

**Événements clés :**
- **1962** : J.C.R. Licklider propose le concept de "Réseau galactique" dans ses mémorandums (Licklider, 1963)
- **1965** : Première connexion longue distance entre deux ordinateurs (MIT Lincoln Lab et System Development Corporation)
- **1969** : Premier message ARPANET entre UCLA et Stanford - "LO" était supposé être "LOGIN" mais le système a planté (Kleinrock, 2010)
- **1971** : Ray Tomlinson invente l'email avec le symbole @ (Tomlinson, 1971)

### L'expansion (1970-1990)
- **1973** : Première connexion internationale via satellite (Norvège et Londres) - University College London devient le premier nœud international (Kirstein, 2009)
- **1974** : Vint Cerf et Bob Kahn inventent le terme "Internet" dans leur article fondateur sur TCP (Cerf & Kahn, 1974)
- **1983** : Adoption du protocole TCP/IP comme standard - "Flag Day" où tous les hôtes ARPANET migrent simultanément (Postel, 1981)
- **1989** : Tim Berners-Lee invente le World Wide Web au CERN avec les concepts d'URL, HTTP et HTML (Berners-Lee, 1989)

### La démocratisation (1990-2000)
- **1991** : Première page web publique info.cern.ch expliquant le projet WWW (Berners-Lee, 1991)
- **1993** : Le navigateur Mosaic développé au NCSA rend le web accessible au grand public avec support des images (Andreessen & Bina, 1994)
- **1995** : Commercialisation d'Internet - levée des restrictions d'usage commercial par la NSF (National Science Foundation, 1995)
- **1998** : Création de Google par Larry Page et Sergey Brin avec l'algorithme PageRank (Page et al., 1999)

{{DIAGRAM:InternetTimeline}}

### Impact sociétal et adoption massive

L'évolution d'Internet suit une courbe d'adoption technologique fascinante, passant d'un réseau expérimental militaire à l'infrastructure critique de notre société numérique. Cette transformation s'accompagne de défis majeurs en termes de gouvernance, sécurité et durabilité.`,
      image: 'https://images.unsplash.com/photo-1551808525-51a94da548ce?w=800',
      imageSource: 'Photo par Jorge Ramirez sur Unsplash',
      video: {
        url: YOUTUBE_URLS.INTERNET_FONCTIONNEMENT,
        title: 'C\'est quoi Internet ?',
        channel: '1 jour, 1 question',
        duration: '1:42',
        description: 'Vidéo pédagogique française qui explique simplement ce qu\'est Internet et comment il fonctionne. Parfaite pour comprendre les bases d\'Internet.'
      }
    },
    {
      id: 'architecture',
      title: 'Architecture d\'Internet',
      type: 'text',
      content: `## Comment Internet fonctionne-t-il ?

### Fondements théoriques : Le modèle en couches

Internet repose sur une architecture révolutionnaire basée sur le principe de **stratification fonctionnelle**. Cette approche modulaire permet l'interopérabilité entre systèmes hétérogènes et garantit la scalabilité du réseau mondial.

#### Comparaison des modèles OSI et TCP/IP

**Modèle OSI (Open Systems Interconnection)** - ISO 7498
Le modèle théorique de référence propose 7 couches :
- **Couche 7 - Application** : Interface utilisateur
- **Couche 6 - Présentation** : Codage, chiffrement, compression
- **Couche 5 - Session** : Gestion des sessions de communication
- **Couche 4 - Transport** : Fiabilité de bout en bout
- **Couche 3 - Réseau** : Routage et adressage logique
- **Couche 2 - Liaison** : Accès au média et détection d'erreurs
- **Couche 1 - Physique** : Transmission des bits

**Modèle TCP/IP (Internet Protocol Suite)** - RFC 1122
Le modèle pratique d'Internet comprend 4 couches :
- **Application** (équivalent OSI 5-7)
- **Transport** (équivalent OSI 4)
- **Internet** (équivalent OSI 3)
- **Accès réseau** (équivalent OSI 1-2)

### Architecture détaillée des couches Internet

#### 1. Couche Physique - La réalité matérielle

**Technologies de transmission :**

**Fibres optiques** (Backbone Internet)
- **Principe** : Transmission par impulsions lumineuses dans guides d'onde diélectriques
- **Avantages** : Immunité électromagnétique, faible atténuation, bande passante élevée
- **Types** : Monomode (9/125μm, longue distance), multimode (50/125μm ou 62.5/125μm, courte distance)
- **Débits** : Jusqu'à 400 Gbps par longueur d'onde (DWDM permet 80+ canaux)
- **Atténuation** : 0.2 dB/km à 1550nm, permettant 100km sans amplification

**Câbles cuivre** (Accès local)
- **Paires torsadées** : Cat5e (1 Gbps), Cat6 (10 Gbps), Cat6A (10 Gbps sur 100m)
- **Câbles coaxiaux** : RG-6 pour DOCSIS 3.1 (jusqu'à 10 Gbps downstream)
- **Problèmes** : Diaphonie, atténuation proportionnelle à la fréquence
- **Blindage** : STP (Shielded), UTP (Unshielded), FTP (Foiled)

**Transmissions radio** (Sans fil)
- **Wi-Fi** : IEEE 802.11 (a/b/g/n/ac/ax) - OFDM, MIMO, beamforming
- **Cellulaire** : 3G/4G/5G avec modulation OFDMA, antennes massives MIMO
- **Satellites** : GEO (35,786 km, latence 240ms), LEO (500-2000 km, latence <20ms)
- **Micro-ondes** : Liaisons point-à-point, bandes 18-40 GHz

#### 2. Couche Liaison de Données - Contrôle d'accès local

**Ethernet (IEEE 802.3)** - Réseau local dominant
- **Mécanisme d'accès** : CSMA/CD (Carrier Sense Multiple Access with Collision Detection)
- **Trame Ethernet** : 
  \`\`\`
  Préambule(8) | Destination(6) | Source(6) | Type/Longueur(2) | Données(46-1500) | FCS(4)
  \`\`\`
- **Évolution des débits** : 10 Mbps (1983) → 100 Mbps (1995) → 1 Gbps (1999) → 10 Gbps (2002) → 100 Gbps (2010) → 400 Gbps (2017)
- **Commutation** : Remplacement des hubs par switches (domaines de collision séparés)

**Wi-Fi (IEEE 802.11)** - Réseau sans fil
- **Mécanisme d'accès** : CSMA/CA (Collision Avoidance) + ACK explicites
- **Évolution** : 802.11n (MIMO 4×4, 600 Mbps) → 802.11ac (MU-MIMO, 6.77 Gbps) → 802.11ax (OFDMA, 9.6 Gbps)
- **Sécurité** : WEP (obsolète) → WPA2 (AES-CCMP) → WPA3 (SAE, Perfect Forward Secrecy)
- **Gestion de la mobilité** : Handoff, roaming, power management

#### 3. Couche Réseau (IP) - Le cœur logique d'Internet

**Internet Protocol version 4 (IPv4)** - RFC 791
- **Format d'en-tête** (20 octets minimum) :
  \`\`\`
  Version(4) | IHL(4) | ToS(8) | Longueur totale(16)
  Identification(16) | Flags(3) | Fragment Offset(13)  
  TTL(8) | Protocole(8) | Checksum(16)
  Adresse source(32)
  Adresse destination(32)
  Options(variable)
  \`\`\`

- **Adressage hiérarchique** :
  - **Classes** : A (0.0.0.0/8), B (128.0.0.0/16), C (192.0.0.0/24)
  - **CIDR** : Classless Inter-Domain Routing (RFC 1519)
  - **Adresses privées** : RFC 1918 (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)
  - **Épuisement** : Derniers blocs /8 alloués en 2011

**Internet Protocol version 6 (IPv6)** - RFC 8200
- **Motivations** : Épuisement IPv4, simplification en-tête, auto-configuration
- **Adressage 128 bits** : 2^128 = 3.4×10^38 adresses (340 undécillions)
- **Format hexadécimal** : 2001:0db8:85a3:0000:0000:8a2e:0370:7334
- **Types d'adresses** :
  - **Unicast** : Globale (2000::/3), Link-local (fe80::/10), Unique local (fc00::/7)
  - **Multicast** : ff00::/8 (remplace broadcast IPv4)
  - **Anycast** : Même adresse sur plusieurs nœuds

**Routage Internet** - Algorithmes et protocoles
- **Distance Vector** : RIP (Routing Information Protocol) - algorithme Bellman-Ford
- **Link State** : OSPF (Open Shortest Path First) - algorithme Dijkstra
- **Path Vector** : BGP (Border Gateway Protocol) - routage inter-domaines
- **Tables de routage** : Préfixe/masque → interface de sortie
- **Métriques** : Nombre de sauts, bande passante, délai, fiabilité

#### 4. Couche Transport - Fiabilité de bout en bout

**Transmission Control Protocol (TCP)** - RFC 793
- **Caractéristiques** : Orienté connexion, fiable, contrôle de flux, ordre garanti
- **En-tête TCP** (20 octets minimum) :
  \`\`\`
  Port source(16) | Port destination(16)
  Numéro de séquence(32)
  Numéro d'accusé de réception(32)  
  Offset(4) | Réservé(3) | Flags(9) | Fenêtre(16)
  Checksum(16) | Pointeur urgent(16)
  \`\`\`

- **Établissement de connexion** : Three-way handshake (SYN → SYN-ACK → ACK)
- **Contrôle de flux** : Fenêtre glissante (sliding window)
- **Contrôle de congestion** : Slow start, congestion avoidance, fast retransmit
- **Algorithmes** : Tahoe, Reno, NewReno, CUBIC, BBR

{{DIAGRAM:NetworkDiagram:tcp-handshake}}

**User Datagram Protocol (UDP)** - RFC 768
- **Caractéristiques** : Sans connexion, non fiable, faible overhead
- **En-tête UDP** (8 octets) :
  \`\`\`
  Port source(16) | Port destination(16)
  Longueur(16) | Checksum(16)
  \`\`\`
- **Utilisations** : DNS, DHCP, streaming vidéo, jeux en ligne, IoT

#### 5. Couche Application - Services utilisateur

**Modèles architecturaux** :
- **Client-Serveur** : Centralisation des ressources, scalabilité verticale
- **Peer-to-Peer** : Décentralisation, scalabilité horizontale, résilience
- **Hybride** : BitTorrent (tracker centralisé + P2P), Skype (supernodes)

**Protocoles applicatifs majeurs** :
- **HTTP/HTTPS** : Web (RFC 7230-7237)
- **SMTP/POP3/IMAP** : Messagerie (RFC 5321, 1939, 3501)  
- **FTP/SFTP** : Transfert de fichiers (RFC 959, SSH File Transfer Protocol)
- **DNS** : Résolution de noms (RFC 1035)
- **DHCP** : Configuration automatique (RFC 2131)

### Mécanismes transversaux

**Sécurité réseau** :
- **IPSec** : Chiffrement au niveau IP (ESP, AH)
- **TLS/SSL** : Chiffrement au niveau transport/application
- **Firewalls** : Filtrage de paquets, inspection applicative
- **VPN** : Tunnels sécurisés (IPSec, OpenVPN, WireGuard)

**Qualité de Service (QoS)** :
- **DiffServ** : Classification de trafic par marquage DSCP
- **IntServ** : Réservation de ressources avec RSVP
- **Traffic shaping** : Lissage du trafic, contrôle de débit

**Gestion d'erreurs et monitoring** :
- **ICMP** : Messages de contrôle (ping, traceroute)
- **SNMP** : Supervision réseau (RFC 1157)
- **Syslog** : Centralisation des logs (RFC 3164)

{{DIAGRAM:NetworkDiagram:osi-tcpip}}

### Topologies réseau et interconnexions

L'architecture Internet repose sur une hiérarchie de réseaux interconnectés, depuis le réseau domestique jusqu'aux dorsales nationales et internationales.

{{DIAGRAM:NetworkDiagram:network-topology}}`,
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800',
      imageSource: 'Photo par imgix sur Unsplash'
    },
    {
      id: 'protocoles',
      title: 'Les protocoles essentiels',
      type: 'text',
      content: `## Les protocoles qui font fonctionner Internet

### TCP/IP : L'épine dorsale théorique d'Internet

La suite de protocoles TCP/IP constitue le fondement technique d'Internet. Développée dans les années 1970 par Vint Cerf et Bob Kahn, elle implémente une philosophie de réseau décentralisé et résilient.

**Transmission Control Protocol (TCP)** - RFC 793, 1122, 5681

**Mécanismes de fiabilité** :
- **Numérotation de séquence** : Chaque octet de données reçoit un numéro unique permettant la reconstruction ordonnée
- **Accusés de réception cumulatifs** : ACK confirme la réception de tous les octets jusqu'à un numéro donné
- **Fenêtre glissante** : Contrôle de flux adaptatif basé sur la capacité du récepteur
- **Timeout et retransmission** : RTO (Retransmission TimeOut) calculé dynamiquement selon RTT

**Algorithmes de contrôle de congestion** :
- **Slow Start** : Croissance exponentielle de la fenêtre jusqu'au seuil
- **Congestion Avoidance** : Croissance linéaire après le seuil
- **Fast Retransmit/Recovery** : Détection rapide de perte par ACK dupliqués
- **Algorithmes modernes** : CUBIC (Linux), Compound TCP (Windows), BBR (Google)

**États de connexion TCP** :
\`\`\`
CLOSED → LISTEN → SYN-RCVD → ESTABLISHED → FIN-WAIT-1 → FIN-WAIT-2 → TIME-WAIT → CLOSED
\`\`\`

**Internet Protocol (IP)** - Couche réseau universelle

**IPv4 - Architecture et limitations** :
- **Fragmentation** : MTU (Maximum Transmission Unit) nécessite découpage des paquets
- **Checksum d'en-tête** : Détection d'erreurs de transmission (calculé à chaque saut)
- **Time To Live (TTL)** : Prévention des boucles infinies (décrémenté à chaque routeur)
- **Type of Service** : Priorité et QoS (redéfini en DSCP par RFC 2474)

**IPv6 - Évolution nécessaire** :
- **Simplification d'en-tête** : Suppression checksum, fragmentation, options intégrées
- **Extension headers** : Modularité pour nouvelles fonctionnalités
- **Flow labeling** : Identification de flux pour QoS
- **Auto-configuration** : SLAAC (StateLess Address AutoConfiguration)
- **Mobilité native** : Mobile IPv6 intégré au protocole

### HTTP : Le protocole du World Wide Web

**HyperText Transfer Protocol** - Évolution sémantique

**HTTP/1.0** (RFC 1945) :
- **Connexions courtes** : Une requête/réponse par connexion TCP
- **Méthodes** : GET, POST, HEAD
- **En-têtes** : Content-Type, Content-Length, Date
- **Problème** : Overhead de connexion pour chaque ressource

**HTTP/1.1** (RFC 2616, 7230-7237) :
- **Connexions persistantes** : Keep-Alive par défaut
- **Pipeline** : Requêtes multiples sans attendre réponses
- **Chunked encoding** : Transfert sans connaître la taille
- **Cache control** : ETags, Last-Modified, Cache-Control
- **Virtual hosting** : Header Host permet plusieurs sites/IP

**HTTP/2** (RFC 7540) :
- **Multiplexing** : Streams multiples sur une connexion
- **Server Push** : Envoi proactif de ressources
- **Header compression** : HPACK réduit la redondance
- **Priorisation** : Gestion de priorité entre streams
- **Binaire** : Protocole binaire (vs texte HTTP/1.x)

**HTTP/3** (RFC 9114) :
- **QUIC transport** : UDP + fiabilité + sécurité intégrée
- **0-RTT** : Connexion instantanée pour clients connus
- **Migration de connexion** : Survit aux changements d'IP
- **Congestion control** : Algorithmes de nouvelle génération

### HTTPS : Sécurisation du Web

**Transport Layer Security (TLS)** - RFC 8446 (TLS 1.3)

**Handshake TLS 1.3** (simplifié) :
\`\`\`
Client → Server: ClientHello + KeyShare + SupportedGroups
Server → Client: ServerHello + KeyShare + Certificate + CertificateVerify + Finished
Client → Server: Finished
[Application Data échangé avec chiffrement symétrique]
\`\`\`

**Cryptographie moderne** :
- **Chiffrement symétrique** : AES-256-GCM, ChaCha20-Poly1305
- **Échange de clés** : X25519, P-256 (courbes elliptiques)
- **Signature** : RSA-PSS, Ed25519, ECDSA
- **Hachage** : SHA-256, SHA-384, BLAKE2

**Perfect Forward Secrecy** : Compromission clé privée ne révèle pas sessions passées

### DNS : Le système de noms distribué

**Domain Name System** - Architecture hiérarchique mondiale

**Hiérarchie DNS** :
\`\`\`
. (racine)
├── .com (gTLD)
│   ├── google.com (domaine)
│   │   ├── www.google.com (sous-domaine)
│   │   └── mail.google.com
│   └── facebook.com
├── .fr (ccTLD)
│   ├── gouv.fr
│   └── univ-paris.fr
└── .org
    ├── wikipedia.org
    └── mozilla.org
\`\`\`

**Types d'enregistrements DNS** :
- **A** : IPv4 (32 bits) - www.example.com → 192.0.2.1
- **AAAA** : IPv6 (128 bits) - www.example.com → 2001:db8::1
- **CNAME** : Alias - www → example.com
- **MX** : Mail eXchange + priorité - example.com → mail.example.com (10)
- **NS** : Name Server - example.com → ns1.example.com
- **TXT** : Texte libre - SPF, DKIM, DMARC pour email
- **SRV** : Services - _sip._tcp.example.com → sipserver.example.com:5060

**Résolution DNS récursive** :
1. **Cache local** : Vérification cache resolver
2. **Serveurs racine** : Requête vers l'un des 13 serveurs racine
3. **Serveurs TLD** : Redirection vers serveurs .com/.fr/etc
4. **Serveurs autoritaires** : Réponse finale du domaine
5. **Cache et TTL** : Stockage temporaire selon Time To Live

{{DIAGRAM:NetworkDiagram:dns-resolution}}

**DNS Security Extensions (DNSSEC)** - RFC 4033-4035 :
- **Signature cryptographique** : Validation authenticité réponses
- **Chaîne de confiance** : De racine au domaine final
- **Protection** : Contre empoisonnement cache, man-in-the-middle

### Protocoles de messagerie électronique

**Simple Mail Transfer Protocol (SMTP)** - RFC 5321

**Architecture email** :
\`\`\`
MUA (Mail User Agent) → MSA (Mail Submission Agent) → MTA (Mail Transfer Agent) → MDA (Mail Delivery Agent) → MUA
\`\`\`

**Session SMTP** :
\`\`\`
220 smtp.example.com ESMTP ready
EHLO client.example.com
250-smtp.example.com Hello client.example.com
250 STARTTLS
STARTTLS
220 Ready to start TLS
[Négociation TLS]
MAIL FROM:<sender@example.com>
250 OK
RCPT TO:<recipient@destination.com>
250 OK
DATA
354 Start mail input
Subject: Test message
Content...
.
250 Message accepted
QUIT
221 Bye
\`\`\`

**Extensions modernes** :
- **ESMTP** : Extended SMTP avec authentification
- **STARTTLS** : Chiffrement opportuniste
- **DKIM** : Signature cryptographique des messages
- **SPF** : Validation serveurs autorisés
- **DMARC** : Politique d'authentification

### Protocoles de transfert de fichiers

**File Transfer Protocol (FTP)** - RFC 959
- **Canal de contrôle** : Port 21, commandes texte
- **Canal de données** : Mode actif (serveur se connecte) vs passif (client se connecte)
- **Problèmes** : Mots de passe en clair, complexité NAT/firewall

**SSH File Transfer Protocol (SFTP)** :
- **Chiffrement** : Intégré SSH, authentification par clés
- **Intégrité** : Checksum automatique des transferts
- **Permissions** : Gestion fine des droits Unix

### Protocoles de configuration réseau

**Dynamic Host Configuration Protocol (DHCP)** - RFC 2131

**Processus DORA** :
1. **Discover** : Client broadcast recherche serveur DHCP
2. **Offer** : Serveur propose configuration IP
3. **Request** : Client accepte l'offre
4. **Acknowledge** : Serveur confirme attribution

**Options DHCP** : Passerelle par défaut, DNS, domaine de recherche, serveur de temps

### Mécanismes de qualité de service

**Differentiated Services (DiffServ)** - RFC 2474
- **DSCP markings** : 6 bits dans en-tête IP pour classification
- **Per-Hop Behaviors** : AF (Assured Forwarding), EF (Expedited Forwarding)
- **Traffic engineering** : Ingénierie de trafic par classe de service`,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
      imageSource: 'Photo par Adi Goldstein sur Unsplash',
      video: {
        url: YOUTUBE_URLS.INTERNET_SECURITE,
        title: 'Comment fonctionne Internet - Réseau',
        channel: 'Développement Facile',
        duration: '8:12',
        description: 'Cours en français qui explique le fonctionnement d\'Internet : protocoles TCP/IP, serveurs, routage. Explications techniques claires et accessibles.'
      }
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure mondiale',
      type: 'text',
      content: `## L'infrastructure physique d'Internet

### Câbles sous-marins : L'épine dorsale des communications mondiales

**Géographie et statistiques globales**

L'infrastructure sous-marine d'Internet représente l'un des systèmes techniques les plus critiques et méconnus de notre époque numérique. Selon TeleGeography (2023), plus de **450 câbles sous-marins actifs** relient tous les continents, formant un réseau de **1.3+ million de kilomètres** de fibres optiques sous les océans.

**Architecture technique des câbles modernes** :

Un câble sous-marin moderne est un chef-d'œuvre d'ingénierie comprenant :
- **Cœur optique** : 6-16 paires de fibres optiques monomodes
- **Conducteur en cuivre** : Alimentation des répéteurs (tension constante 1-10 kV)
- **Gaine d'étanchéité** : Aluminium ou alliage cuivre pour isolation
- **Armature d'acier** : Protection mécanique contre ancres, requins, courants
- **Gaine externe** : Polyéthylène résistant à la corrosion marine

**Technologie de transmission** :
- **DWDM (Dense Wavelength Division Multiplexing)** : 80-160 longueurs d'onde par fibre
- **Amplification optique** : EDFA (Erbium-Doped Fiber Amplifiers) tous les 50-100 km
- **Correction d'erreur** : FEC (Forward Error Correction) pour fiabilité 99.9%
- **Débits** : Évolution de 2.5 Gbps (1988) à 26+ Tbps (2024)

**Exemples de câbles stratégiques** :

**MAREA (2018)** - Microsoft/Meta/Telxius
- **Trajet** : Virginia Beach (USA) ↔ Bilbao (Espagne)
- **Spécifications** : 6 600 km, 8 paires de fibres, 200 Tbps de capacité
- **Innovation** : Premier câble "Open Cable" avec interopérabilité équipementiers
- **Latence** : 65ms New York-Londres (proche limite physique)

**Grace Hopper (2022)** - Google
- **Architecture triangulaire** : New York ↔ Cornwall ↔ Santander
- **Redondance** : Multiples points d'atterrissement, résilience aux pannes
- **Capacité** : 340 Tbps, extension programmée à 1 Pbps

**2Africa (2024)** - Consortium Meta/MTN/Orange/Telecom Egypt
- **Longueur record** : 45 000 km (circonférence terrestre = 40 075 km)
- **Couverture** : 33 pays, 46 points d'atterrissement
- **Impact géopolitique** : Réduction dépendance aux câbles européens/asiatiques

**Défis techniques et opérationnels** :

**Installation** :
- **Navires câbliers** : 60 navires actifs mondialement (Alcatel Submarine Networks, SubCom)
- **Profondeur** : Jusqu'à 8 000m (fosse des Mariannes traversée par câbles trans-Pacifique)
- **Vitesse de pose** : 5-10 km/h selon topographie fond marin
- **Coût** : 0.3-1 million $/km selon distance côte et profondeur

**Vulnérabilités** :
- **Ancres de navires** : 70% des pannes (pêcheurs, cargo)
- **Séismes sous-marins** : Tsunami 2006 Taiwan (7 câbles coupés)
- **Requins** : Attraction pour champs électromagnétiques
- **Sabotage** : Enjeu géopolitique croissant (Nord Stream, Shetland)

### Points d'échange Internet (IXP) : Nœuds critiques du réseau mondial

**Architecture et fonctionnement technique**

Les IXP représentent les centres névralgiques d'Internet où les **Autonomous Systems (AS)** s'interconnectent physiquement. Ils implémentent une architecture **Layer 2 switching** permettant l'échange de trafic sans routage intermédiaire.

**Infrastructure technique IXP** :
- **Switch fabric** : Commutateurs Ethernet haute densité (Juniper QFX, Cisco Nexus)
- **Redondance** : Multiples switches, alimentations, connexions physiques
- **Débits** : Ports 1GE à 400GE, évolution vers 800GE/1.6TE
- **Participants** : FAI, CDN, hébergeurs, entreprises

**Mécanismes d'échange** :

**BGP (Border Gateway Protocol)** - RFC 4271 :
- **Route servers** : Simplification du full-mesh BGP entre participants
- **Communities BGP** : Marquage de routes pour politiques de routage
- **Filtrage** : IRR (Internet Routing Registry) validation, ROA (Route Origin Authorization)

**Politique de peering** :
- **Open peering** : Connexion libre entre membres
- **Selective peering** : Accords bilatéraux requis
- **Paid peering** : Monétisation de l'interconnexion

**IXP majeurs et leurs spécificités** :

**DE-CIX Frankfurt** (Allemagne)
- **Trafic peak** : 30+ Tbps (record européen)
- **Participants** : 1000+ réseaux connectés
- **Innovation** : Premier IXP avec 400GE, IPv6 natif
- **Couverture** : 50+ sites en Allemagne, expansion internationale

**AMS-IX Amsterdam** (Pays-Bas)
- **Historique** : Premier IXP commercial (1994)
- **Débit** : 25+ Tbps peak
- **Écosystème** : 900+ membres, hub européen du peering
- **Services** : Route servers, looking glass, statistiques publiques

**France-IX Paris** (France)
- **Sites** : Telehouse, Interxion, Equinix
- **Débit** : 6+ Tbps, croissance 30%/an
- **Participants** : Orange, Free, OVH, Cloudflare, Google
- **Gouvernance** : Association loi 1901, gestion communautaire

**Impact économique des IXP** :

**Réduction des coûts** :
- **Transit cost** : Évitement de 60-80% du trafic via FAI Tier-1
- **Latence** : Réduction 20-50ms par contournement routage international
- **Bande passante locale** : Optimisation du trafic national/régional

**Développement économique numérique** :
- **Écosystème local** : Attraction data centers, hébergeurs, CDN
- **Innovation** : Incubation startups, services cloud régionaux
- **Souveraineté numérique** : Réduction dépendance infrastructures étrangères

### Data Centers : Les usines du numérique

**Typologie et classification**

**Tier Classification** (Uptime Institute) :
- **Tier I** : Infrastructure basique (99.671% uptime, 28.8h panne/an)
- **Tier II** : Composants redondants (99.741% uptime, 22h panne/an)
- **Tier III** : Maintenance simultanée (99.982% uptime, 1.6h panne/an)
- **Tier IV** : Tolérance aux pannes (99.995% uptime, 26min panne/an)

**Architecture technique moderne** :

**Alimentation électrique** :
- **UPS (Uninterruptible Power Supply)** : Double conversion online, autonomie 10-15min
- **Générateurs de secours** : Diesel/gaz naturel, démarrage <10 secondes
- **Distribution** : 2N+1 redondance, UPS modulaires scalables
- **PUE (Power Usage Effectiveness)** : Objectif <1.3 (Google atteint 1.11)

**Systèmes de refroidissement** :
- **CRAC (Computer Room Air Conditioning)** : Air conditionné traditionnel
- **Refroidissement liquide** : Direct chip cooling, immersion cooling
- **Free cooling** : Exploitation air extérieur (<15°C), économies 40-60%
- **Containment** : Confinement allées chaudes/froides, optimisation flux

**Infrastructure réseau** :
- **Spine-Leaf architecture** : Fabric Ethernet non-blocking
- **SDN (Software-Defined Networking)** : Orchestration automatisée
- **Débits** : 100GE standard, migration vers 400GE/800GE
- **Latence** : <1μs switch-to-switch, optimisation trading algorithmique

**Hyperscale data centers** :

**Google (2023)** :
- **Centres** : 34+ sites mondiaux, investissement 13 milliards $/an
- **Efficacité** : PUE moyen 1.11 (vs industrie 1.58)
- **Énergie** : 100% renouvelable depuis 2017, objectif zéro carbone 2030
- **Innovation** : TPU (Tensor Processing Units) pour IA, refroidissement mer

**Amazon AWS** :
- **Régions** : 99 zones disponibilité, 31 régions géographiques
- **Capacité** : 1.3 million serveurs estimés
- **Services** : 200+ services cloud, revenus 80 milliards $ (2022)
- **Edge** : CloudFront 450+ points présence, latence <10ms

**Impact environnemental et durabilité** :

**Consommation énergétique globale** :
- **Part mondiale** : 1-1.5% électricité globale (2023)
- **Croissance** : +20-30% annuel (IA, crypto, streaming)
- **Efficacité** : Amélioration 20% par décennie, mais usage ×10

**Initiatives durables** :
- **Énergies renouvelables** : Microsoft 100% d'ici 2025, Apple depuis 2014
- **Circularité** : Réutilisation composants, refurbishment serveurs
- **Localisation** : Edge computing, réduction transferts données

### Hiérarchie des fournisseurs d'accès Internet

**Taxonomie Tier des opérateurs**

**Tier 1 - Transit-free providers** :
Opérateurs avec réseau mondial sans achat de transit IP

**Principaux acteurs** :
- **AT&T (AS7018)** : 190+ pays, backbone 3.7 million km fibre
- **Verizon (AS701)** : Réseau terrestre/sous-marin, 150+ pays
- **Orange (AS5511)** : Leader européen, 30 pays, réseau 450 000 km
- **NTT Communications (AS2914)** : Tier-1 asiatique, backbone pacifique
- **Cogent (AS174)** : Stratégie low-cost, disputes peering récurrentes

**Caractéristiques Tier 1** :
- **Settlement-free peering** : Échanges de trafic sans paiement
- **Full routing table** : 900 000+ préfixes BGP (2024)
- **Global reach** : Présence tous continents
- **AS Path** : Apparition début chemins BGP Internet

**Tier 2 - Opérateurs régionaux/nationaux** :

**Exemples significatifs** :
- **Free/Iliad (AS12322)** : Innovation technique France (IPv6, FTTH)
- **Hurricane Electric (AS6939)** : Plus grand réseau IPv6 mondial
- **GTT (AS3257)** : Spécialiste entreprises européennes
- **Telecom Italia (AS3269)** : Infrastructure méditerranéenne

**Modèle économique** :
- **Transit partiel** : Achat bande passante Tier-1 pour couverture globale
- **Peering sélectif** : Accords directs avec réseaux équivalents
- **Clients** : Entreprises, Tier-3, hébergeurs régionaux

**Tier 3 - FAI d'accès locaux** :

**Stratégies d'interconnexion** :
- **Transit providers** : Achat connectivité via Tier-1/2
- **IXP participation** : Peering local réduction coûts
- **CDN partnerships** : Caches locaux (Netflix Open Connect, Google Global Cache)

**Innovation accès dernier kilomètre** :
- **FTTH (Fiber to the Home)** : Déploiement PON (Passive Optical Network)
- **5G Fixed Wireless** : Alternative fibre zones rurales
- **Satellite LEO** : Starlink, OneWeb disruption marchés isolés

**Métriques et performance réseau** :

**Latence et géographie** :
- **Physique** : Vitesse lumière 200 000 km/s (fibre), 300 000 km/s (vide)
- **Paris-New York** : 5 800 km, latence théorique 29ms, réelle 80-90ms
- **Facteurs** : Routage, file d'attente, processing delays

**Débit et congestion** :
- **Utilisation liens** : Seuil alerte 70%, saturation 85%
- **Traffic engineering** : MPLS-TE, Segment Routing optimisation chemins
- **Peering disputes** : Impact performances (ex: Cogent vs Hurricane Electric)`,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800',
      imageSource: 'Photo par imgix sur Unsplash'
    },
    {
      id: 'enjeux',
      title: 'Enjeux contemporains',
      type: 'text',
      content: `## Les défis d'Internet aujourd'hui

### Neutralité du net : Bataille pour l'accès équitable

**Fondements théoriques et juridiques**

La neutralité du net (Network Neutrality) constitue un principe fondamental établi par Tim Wu (2003) stipulant que les fournisseurs d'accès Internet doivent traiter tout le trafic de données de manière équitable, sans discrimination, restriction ou interférence.

**Principes cardinaux** :
- **Non-blocage** : Interdiction de bloquer l'accès à contenu légal
- **Non-ralentissement** : Interdiction de dégrader intentionnellement les performances
- **Non-priorisation payante** : Interdiction de voies rapides payantes (fast lanes)
- **Transparence** : Obligation d'information sur les pratiques de gestion réseau

**Mécanismes techniques de violation** :

**Deep Packet Inspection (DPI)** :
- **Analyse applicative** : Inspection contenu paquets jusqu'à couche 7 OSI
- **Classification trafic** : Identification protocoles (BitTorrent, Netflix, YouTube)
- **Mise en forme** : Traffic shaping sélectif selon applications
- **Équipements** : Sandvine, Procera, Allot déployés par FAI

**Quality of Service (QoS) discriminatoire** :
- **DSCP marking** : Marquage différentiel selon source/destination
- **Bandwidth throttling** : Limitation débit applications spécifiques
- **Latency manipulation** : Injection délais artificiels
- **Zero rating** : Exemption data cap services partenaires

**Paysage réglementaire mondial** :

**États-Unis - Volatilité réglementaire** :
- **2015** : Règles strictes (FCC sous Obama) - reclassification Titre II
- **2017** : Abrogation (FCC sous Trump) - "Restoring Internet Freedom"
- **2021** : Restauration partielle (FCC sous Biden) - en cours de finalisation
- **États fédérés** : Californie (SB-822), New York adoptent réglementations propres

**Union Européenne - Approche nuancée** :
- **Règlement 2015/2120** : Principe général avec exceptions "services spécialisés"
- **BEREC Guidelines** : Clarifications techniques, tolérance "gestion réseau raisonnable"
- **Controverse** : Autorise zero-rating conditionnel, QoS différenciée

**Impact économique et concurrentiel** :

**Modèles économiques perturbés** :
- **Réseaux de distribution de contenu** : Remise en cause avantages géographiques
- **Startups vs GAFAM** : Égalisation conditions d'accès aux utilisateurs finaux
- **Innovation edge** : Protection innovation périphérie vs cœur réseau

**Estimations économiques** :
- **Coût investissements réseau** : 40-50 milliards $/an États-Unis (Broadband Now, 2023)
- **Revenus fast lanes** : 10-15 milliards $ potentiels FAI américains
- **Impact innovation** : Études contradictoires (-20% à +30% investissement R&D)

### Gouvernance d'Internet : Écosystème multi-parties prenantes

**Architecture institutionnelle mondiale**

**Internet Corporation for Assigned Names and Numbers (ICANN)**

**Rôle technique critique** :
- **Gestion racine DNS** : Authorité sur 13 serveurs racine mondiaux
- **Attribution TLD** : Création nouveaux domaines (.com, .org, .paris, .tech)
- **Blocs d'adresses IP** : Coordination IANA avec RIR régionaux
- **Algorithmes DNSSEC** : Signature cryptographique racine DNS

**Évolution gouvernance** :
- **1998-2016** : Contrôle gouvernement américain (NTIA)
- **2016** : Transition vers modèle multi-parties prenantes
- **Gouvernance actuelle** : Board 16 membres, communautés techniques/commerciales/civiles

**Internet Engineering Task Force (IETF)**

**Processus de standardisation** :
- **RFC (Request for Comments)** : 9000+ documents depuis 1969
- **Internet-Drafts** : Propositions en développement (6 mois validité)
- **Working Groups** : Groupes thématiques (Transport, Routing, Security)
- **Consensus rough** : Décision par consensus technique, pas vote formel

**Standards récents critiques** :
- **HTTP/3 (RFC 9114)** : Protocole web nouvelle génération
- **QUIC (RFC 9000)** : Transport fiable sur UDP
- **TLS 1.3 (RFC 8446)** : Sécurité cryptographique renforcée

**World Wide Web Consortium (W3C)**

**Mission et réalisations** :
- **Standards web** : HTML5, CSS3, WebAssembly, Web APIs
- **Accessibilité** : WCAG guidelines, semantic web
- **Vie privée** : Tracking Protection, Privacy Sandbox
- **Processus** : Recommandations par consensus, implémentation multiple requise

### Fragmentation et souveraineté numérique

**Phénomène "Splinternet"**

**Définition technique** :
Fragmentation d'Internet en réseaux nationaux/régionaux avec interopérabilité limitée, contrôle gouvernemental accru, standards techniques divergents.

**Mécanismes de fragmentation** :

**Niveau infrastructure** :
- **Great Firewall (Chine)** : DPI national, blocage IP/domaines, censure keywords
- **Sovereign Internet (Russie)** : Infrastructure nationale, contrôle trafic international
- **National routing** : BGP policies favorisant chemins nationaux

**Niveau applicatif** :
- **Plateformes nationales** : Weibo vs Twitter, Baidu vs Google, VKontakte vs Facebook
- **Réglementations données** : RGPD européen, lois localisation Russie/Chine
- **Standards divergents** : Algorithmes cryptographiques nationaux (SM4 Chine vs AES)

**Souveraineté numérique européenne** :

**Initiatives stratégiques** :
- **GAIA-X** : Infrastructure cloud européenne souveraine
- **European Digital Identity** : Portefeuille numérique interopérable
- **Chips Act** : Autonomie semiconducteurs (43 milliards € investissement)
- **5G** : Exclusion équipementiers chinois réseaux critiques

**Enjeux géopolitiques** :

**Contrôle informationnel** :
- **Guerre informationnelle** : Manipulation algorithmique, deepfakes, bots
- **Extraterritorialité juridique** : Cloud Act américain, RGPD européen
- **Dépendance technologique** : 90% serveurs DNS racine en Occident

### Cybersécurité : Menaces et résilience à l'ère numérique

**Taxonomie des cybermenaces contemporaines**

**Attaques par déni de service distribué (DDoS)**

**Évolution technique** :
- **Amplification DNS** : Facteur 50-100x (requête 64 bytes → réponse 3000+ bytes)
- **Réflexion NTP** : Exploitation serveurs Network Time Protocol
- **IoT botnets** : Mirai (2016) 600k appareils compromis, 1 Tbps peak
- **Application layer** : HTTP floods, Slowloris (épuisement connexions)

**Contre-mesures modernes** :
- **Anycast BGP** : Distribution géographique attaque
- **Rate limiting** : Limitation connexions par IP/session
- **Machine learning** : Détection patterns anormaux temps réel
- **CDN protection** : Cloudflare, Akamai absorption massive DDoS

**Ingénierie sociale et hameçonnage (Phishing)**

**Sophistication croissante** :
- **Spear phishing** : Attaques ciblées avec reconnaissance OSINT
- **Business Email Compromise** : 43 milliards $ pertes 2019-2021 (FBI IC3)
- **Vishing/Smishing** : Extension voix/SMS, deep fake audio
- **Watering hole** : Compromission sites fréquentés par cibles

**Détection et prévention** :
- **DMARC/SPF/DKIM** : Authentification email cryptographique
- **Zero Trust** : Vérification continue identité/appareil
- **Security Awareness** : Formation utilisateurs, simulation phishing
- **AI detection** : Analyse linguistique, patterns comportementaux

**Logiciels malveillants (Malwares) et rançongiciels**

**Évolution architecturale** :
- **Ransomware-as-a-Service** : Modèle économique franchisé
- **Double extortion** : Chiffrement + menace publication données
- **Supply chain attacks** : SolarWinds (18k organisations), Kaseya (1500 MSP)
- **Living off the land** : Exploitation outils légitimes (PowerShell, WMI)

**Économie cybercriminelle** :
- **Revenus ransomware** : 400 millions $ 2020 → 692 millions $ 2021 (Chainalysis)
- **Prix dark web** : Accès RDP 2-10$, cartes crédit 1-5$, identités complètes 20-50$
- **Crypto-monnaies** : Bitcoin 74% paiements ransomware, migration Monero

**Surveillance et espionnage étatique**

**Programmes gouvernementaux** :
- **NSA PRISM** : Collecte données géants tech (révélations Snowden 2013)
- **Great Cannon (Chine)** : Injection malware trafic international
- **APT groups** : Fancy Bear (Russie), Lazarus (Corée Nord), APT1 (Chine)

**Technologies de surveillance** :
- **IMSI catchers** : Interception communications mobiles
- **Pegasus** : Spyware gouvernemental iOS/Android (NSO Group)
- **Quantum computing** : Menace future cryptographie RSA/ECC

### Durabilité environnementale : Le coût écologique de la révolution numérique

**Bilan carbone du numérique mondial**

**Émissions directes et indirectes** :
- **Émissions totales** : 1.8-2.8 Gt CO₂eq/an (4-5.9% émissions mondiales)
- **Répartition** : 45% terminaux utilisateur, 28% data centers, 27% réseaux
- **Croissance** : +8.5% annuel vs +1.8% économie mondiale (Shift Project, 2021)
- **Objectif climatique** : Compatible 1.5°C nécessite -4% annuel secteur numérique

**Data centers : Optimisation énergétique**

**Innovations techniques** :
- **Processeurs basse consommation** : ARM vs x86, efficacité 3-5x supérieure
- **Refroidissement liquide immersif** : Submer, LiquidStack réduction 95% énergie cooling
- **IA optimisation** : Google DeepMind -30% consommation refroidissement
- **Edge computing** : Traitement local réduction 75% transferts données

**Hyperscalers engagements carbone** :
- **Microsoft** : Carbone négatif 2030, suppression historique d'ici 2050
- **Google** : 100% renouvelable depuis 2017, zéro émission 2030
- **Amazon** : Net Zero 2040, 100% renouvelable 2025
- **Apple** : Carbone neutre chaîne complète 2030

**Réseaux et télécommunications**

**Efficacité énergétique** :
- **5G** : 90% moins énergie/bit vs 4G, mais multiplication usages
- **Fibres optiques** : 1000x moins énergie vs cuivre pour même débit
- **Software-Defined Networks** : Optimisation routage temps réel, -20% consommation

**Impact streaming vidéo** :

**Consommation par heure** :
- **Définition standard** : 36g CO₂eq/h (Netflix)
- **HD 1080p** : 90g CO₂eq/h
- **4K UHD** : 440g CO₂eq/h (équivalent 2.5km voiture thermique)
- **Codecs modernes** : AV1 -50% débit vs H.264, VP9 -30%

**Économie circulaire numérique**

**Réduction impact matériel** :
- **Durée vie étendue** : Smartphone 1→5 ans réduit impact 73%
- **Reconditionnement** : Marché 55 milliards $ 2024, croissance 11% annuel
- **Métaux critiques** : Extraction terres rares, recyclage <1% actuellement
- **Eco-conception** : Design for disassembly, modularité composants

**Sensibilisation et comportements** :
- **Sobriété numérique** : Limitation usages non-essentiels
- **Optimisation développement** : Green coding, algorithmes efficaces
- **Transparence impact** : Carbon footprint APIs, labels environnementaux
- **Régulation** : Indice réparabilité France, Right to Repair UE

{{DIAGRAM:CyberSecurityChart}}

### Perspectives d'avenir : Internet de demain

L'Internet de demain devra relever des défis majeurs : passage à l'IPv6, intégration de l'IoT, développement de l'edge computing, et adoption d'architectures résilientes face aux menaces croissantes. La transition vers un Internet plus durable, sécurisé et inclusif nécessite une coopération internationale renforcée.`,
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
      imageSource: 'Photo par Markus Spiske sur Unsplash'
    },
    {
      id: 'simulateur-reseau',
      title: 'Simulateur : Comprendre les réseaux en pratique',
      type: 'simulator',
      content: `## Explorez le fonctionnement des réseaux

### Simulation interactive en temps réel
Ce simulateur vous permet de visualiser comment les données circulent dans différents types de réseaux informatiques.

**Ce que vous pouvez faire :**
- **Changer de topologie** : Réseau simple, domestique ou d'entreprise
- **Envoyer des paquets** : PING, HTTP, DNS pour voir le routage
- **Observer le trafic** : Visualisation en temps réel des communications
- **Ajuster la vitesse** : Contrôler la vitesse de simulation

**Concepts illustrés :**
- **Routage** : Comment les paquets trouvent leur chemin
- **Protocoles** : Différence entre PING, HTTP et DNS
- **Topologies** : Structure des réseaux domestiques et d'entreprise
- **Latence** : Temps de transit des paquets selon la distance

### Instructions
1. Sélectionnez une topologie de réseau
2. Cliquez sur "Démarrer" pour activer la simulation
3. Utilisez les boutons PING, HTTP, DNS pour envoyer des paquets
4. Observez le chemin que prennent les données
5. Ajustez la vitesse pour mieux comprendre le processus`,
      simulator: {
        type: 'network',
        title: 'Simulateur de Réseau Interactif',
        description: 'Visualisez le fonctionnement des réseaux et le routage des paquets',
        initialConfig: {
          topology: 'home'
        }
      }
    }
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Quel était l\'objectif principal du projet ARPANET ?',
      options: [
        'Créer un réseau commercial pour les entreprises',
        'Développer un réseau de communication décentralisé résistant aux attaques',
        'Connecter les universités américaines',
        'Remplacer le système téléphonique'
      ],
      correctAnswer: 1,
      explanation: 'ARPANET avait pour objectif de créer un réseau décentralisé capable de résister à une attaque nucléaire, dans le contexte de la Guerre froide.'
    },
    {
      id: 'q2',
      question: 'Qui a inventé le World Wide Web ?',
      options: [
        'Vint Cerf et Bob Kahn',
        'Tim Berners-Lee',
        'Ray Tomlinson',
        'Larry Page et Sergey Brin'
      ],
      correctAnswer: 1,
      explanation: 'Tim Berners-Lee a inventé le World Wide Web en 1989 au CERN, révolutionnant la façon dont nous accédons à l\'information sur Internet.'
    },
    {
      id: 'q3',
      question: 'Que signifie TCP dans le protocole TCP/IP ?',
      options: [
        'Total Communication Protocol',
        'Transmission Control Protocol',
        'Transfer Connection Protocol',
        'Technical Computer Protocol'
      ],
      correctAnswer: 1,
      explanation: 'TCP signifie Transmission Control Protocol. C\'est le protocole responsable de la transmission fiable des données sur Internet.'
    },
    {
      id: 'q4',
      question: 'Quel pourcentage du trafic Internet intercontinental passe par les câbles sous-marins ?',
      options: [
        '75%',
        '85%',
        '95%',
        '99%'
      ],
      correctAnswer: 3,
      explanation: '99% du trafic Internet intercontinental passe par les câbles sous-marins, ce qui fait d\'eux une infrastructure critique pour les communications mondiales.'
    },
    {
      id: 'q5',
      question: 'Qu\'est-ce que la neutralité du net ?',
      options: [
        'L\'interdiction de la publicité sur Internet',
        'Le traitement équitable de tous les contenus par les FAI',
        'La gratuité d\'accès à Internet',
        'La protection des données personnelles'
      ],
      correctAnswer: 1,
      explanation: 'La neutralité du net est le principe selon lequel tous les contenus Internet doivent être traités de manière équitable par les fournisseurs d\'accès, sans discrimination.'
    }
  ],
  sources: [
    'Leiner, B. M., et al. (1997). Brief History of the Internet. Internet Society. https://www.internetsociety.org/internet/history-internet/brief-history-internet/',
    'Licklider, J. C. R. (1963). Memorandum for Members and Affiliates of the Intergalactic Computer Network. Advanced Research Projects Agency.',
    'Cerf, V., & Kahn, R. (1974). A Protocol for Packet Network Intercommunication. IEEE Transactions on Communications, 22(5), 637-648.',
    'Berners-Lee, T. (1989). Information Management: A Proposal. CERN-DD-89-001-OC. https://cds.cern.ch/record/369245/files/dd-89-001.pdf',
    'Postel, J. (1981). RFC 791 - Internet Protocol. Internet Engineering Task Force. https://tools.ietf.org/html/rfc791',
    'Postel, J. (1981). RFC 793 - Transmission Control Protocol. Internet Engineering Task Force. https://tools.ietf.org/html/rfc793',
    'Mockapetris, P. (1987). RFC 1035 - Domain Names Implementation and Specification. IETF. https://tools.ietf.org/html/rfc1035',
    'Deering, S., & Hinden, R. (2017). RFC 8200 - Internet Protocol, Version 6 Specification. IETF. https://tools.ietf.org/html/rfc8200',
    'TeleGeography. (2023). Submarine Cable Map. https://www.submarinecablemap.com/',
    'Carter, L., et al. (2009). Submarine cables and the oceans: connecting the world. UNEP-WCMC Biodiversity Series No. 31.',
    'IANA. (2021). Root Servers Technical Operations. Internet Assigned Numbers Authority. https://www.iana.org/domains/root-servers',
    'Shift Project. (2021). Climate crisis: The unsustainable use of online video. https://theshiftproject.org/en/article/unsustainable-use-online-video/',
    'International Energy Agency. (2022). Data Centres and Data Transmission Networks. IEA. https://www.iea.org/reports/data-centres-and-data-transmission-networks',
    'Freitag, C., et al. (2021). The real climate and transformative impact of ICT: A critique of estimates, trends, and regulations. Patterns, 2(9), 100340.',
    'Kleinrock, L. (2010). An early history of the Internet. IEEE Communications Magazine, 48(8), 26-36.',
    'Page, L., et al. (1999). The PageRank Citation Ranking: Bringing Order to the Web. Stanford InfoLab Technical Report 1999-66.'
  ]
};