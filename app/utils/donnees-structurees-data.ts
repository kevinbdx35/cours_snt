import type { Module } from '../types/snt';
import { YOUTUBE_URLS } from './youtube-urls';

export const donneesStructureesModule: Module = {
  id: 'donnees-structurees',
  title: 'Données structurées et leurs traitements',
  description: 'Bases de données, formats de données, métadonnées et traitements algorithmiques',
  objectives: [
    'Comprendre les concepts de données, métadonnées et formats',
    'Distinguer les différents types de bases de données',
    'Maîtriser les formats de données (CSV, JSON, XML)',
    'Analyser les enjeux des données ouvertes (open data)',
    'Appréhender les traitements algorithmiques sur les données'
  ],
  sections: [
    {
      id: 'introduction',
      title: 'Qu\'est-ce qu\'une donnée structurée ?',
      type: 'text',
      content: `## De l'information à la donnée numérique : Révolution de la structuration

### Fondements théoriques et historiques

#### Évolution conceptuelle : de l'oral au numérique

**Ère pré-numérique (Antiquité - 1940)**
L'humanité a toujours eu besoin de structurer l'information pour la conserver et la transmettre :
- **3200 av. J.-C.** : Première écriture cunéiforme sumérienne - premiers "enregistrements" de données (transactions commerciales, inventaires)
- **3000 av. J.-C.** : Hiéroglyphes égyptiens - codification systématique de l'information
- **VIe siècle av. J.-C.** : Bibliothèque d'Alexandrie - premier système de classification universelle (Callimachus, 260 av. J.-C.)
- **1440** : Imprimerie de Gutenberg - standardisation et duplication massive de l'information
- **1801** : Cartes perforées de Jacquard - première automatisation de traitement d'information structurée

**Révolution informatique (1940-1970)**
- **1945** : Architecture von Neumann - séparation données/instructions
- **1948** : Claude Shannon théorise l'information comme entité mesurable (bit)
- **1970** : Edgar F. Codd invente le modèle relationnel - fondement des bases de données modernes

#### Information vs Donnée vs Connaissance

**Hiérarchie informationnelle** (modèle DIKW - Data, Information, Knowledge, Wisdom) :

**Donnée brute** : Symboles sans contexte
- Exemple : \`22, "Paris", "2024-01-15"\`

**Information** : Données contextualisées et interprétées
- Exemple : "Il fait 22°C aujourd'hui à Paris"

**Connaissance** : Information assimilée et comprise
- Exemple : "22°C à Paris en janvier est inhabituellement chaud"

**Sagesse** : Connaissance appliquée avec discernement
- Exemple : "Ce réchauffement suggère des changements climatiques nécessitant adaptation"

#### Processus de numérisation de l'information

**Chaîne de traitement complète :**

\`\`\`python
# Étape 1 : Observation du monde réel
observation_physique = "Thermomètre indique 22°C"

# Étape 2 : Acquisition (capteur numérique)
import datetime
donnee_brute = {
    "capteur_id": "TH_001",
    "valeur_analogique": 2.2,  # Tension du capteur (V)
    "timestamp": datetime.datetime.now().isoformat(),
    "calibration": {"offset": 0, "gain": 10}  # 1V = 10°C
}

# Étape 3 : Traitement et conversion
temperature_celsius = (donnee_brute["valeur_analogique"] - 
                      donnee_brute["calibration"]["offset"]) * \
                      donnee_brute["calibration"]["gain"]

# Étape 4 : Structuration sémantique
donnee_structuree = {
    "mesure": {
        "type": "temperature",
        "valeur": temperature_celsius,
        "unite": "celsius",
        "precision": 0.1,
        "incertitude": 0.2
    },
    "contexte": {
        "lieu": {"ville": "Paris", "coordonnees": [48.8566, 2.3522]},
        "timestamp": donnee_brute["timestamp"],
        "conditions": "exterieur"
    },
    "metadonnees": {
        "source": donnee_brute["capteur_id"],
        "methode": "resistance_thermique",
        "certificat_etalonnage": "LNE_2023_456",
        "tracabilite": "ISO_17025"
    }
}

# Étape 5 : Validation et normalisation
import json
from datetime import datetime

# Schéma de validation JSON Schema
schema_temperature = {
    "type": "object",
    "required": ["mesure", "contexte", "metadonnees"],
    "properties": {
        "mesure": {
            "type": "object",
            "properties": {
                "valeur": {"type": "number", "minimum": -273.15, "maximum": 1000},
                "unite": {"enum": ["celsius", "fahrenheit", "kelvin"]}
            }
        }
    }
}

print(json.dumps(donnee_structuree, indent=2, ensure_ascii=False))
\`\`\`

### Typologie des structures de données

#### Données structurées vs semi-structurées vs non-structurées

**Données strictement structurées** (≈20% des données mondiales)
- **Définition** : Format fixe, schéma prédéfini, validation stricte
- **Exemples** : Bases de données relationnelles, fichiers CSV, formats binaires
- **Avantages** : Traitement rapide, requêtes efficaces, intégrité garantie
- **Inconvénients** : Flexibilité limitée, migration coûteuse

**Données semi-structurées** (≈10% des données mondiales)
- **Définition** : Structure flexible avec balises ou attributs
- **Exemples** : JSON, XML, NoSQL documents, emails
- **Avantages** : Flexibilité + structure, évolution du schéma
- **Inconvénients** : Validation complexe, performance variable

**Données non-structurées** (≈70% des données mondiales selon IDC, 2023)
- **Définition** : Pas de structure formelle prédéfinie
- **Exemples** : Textes, images, vidéos, audio, documents PDF
- **Défi** : Extraction d'information par IA/ML, indexation complexe

#### Architecture des données structurées modernes

**Modèle en couches** :

\`\`\`
┌─────────────────────────────────────────┐
│           Couche Application            │ ← APIs REST/GraphQL
├─────────────────────────────────────────┤
│           Couche Logique                │ ← Règles métier, validation
├─────────────────────────────────────────┤
│           Couche Données                │ ← ORM, cache, indexation
├─────────────────────────────────────────┤
│           Couche Stockage               │ ← SGBD, file systems
└─────────────────────────────────────────┘
\`\`\`

**Exemple concret - Système e-commerce :**

\`\`\`python
# Modélisation d'une base de données e-commerce avec Python
import sqlite3
from datetime import datetime
import json

class BaseDonneesEcommerce:
    def __init__(self, nom_db="ecommerce.db"):
        self.conn = sqlite3.connect(nom_db)
        self.creer_tables()
    
    def creer_tables(self):
        """Création des tables avec contraintes"""
        cursor = self.conn.cursor()
        
        # Table produits avec contraintes
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS produits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nom TEXT NOT NULL,
            description TEXT,
            prix DECIMAL(10,2) CHECK (prix > 0),
            stock INTEGER DEFAULT 0,
            categories TEXT,  -- JSON string pour array
            metadonnees TEXT, -- JSON string pour données flexibles
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        ''')
        
        # Index pour performance
        cursor.execute('''
        CREATE INDEX IF NOT EXISTS idx_produit_nom 
        ON produits(nom)
        ''')
        
        cursor.execute('''
        CREATE INDEX IF NOT EXISTS idx_produit_prix 
        ON produits(prix)
        ''')
        
        self.conn.commit()
    
    def ajouter_produit(self, nom, description, prix, stock, categories=None, metadonnees=None):
        """Ajouter un produit avec validation"""
        cursor = self.conn.cursor()
        
        # Validation du prix
        if prix <= 0:
            raise ValueError("Le prix doit être positif")
        
        # Sérialisation JSON pour données complexes
        categories_json = json.dumps(categories) if categories else None
        metadonnees_json = json.dumps(metadonnees) if metadonnees else None
        
        cursor.execute('''
        INSERT INTO produits (nom, description, prix, stock, categories, metadonnees)
        VALUES (?, ?, ?, ?, ?, ?)
        ''', (nom, description, prix, stock, categories_json, metadonnees_json))
        
        self.conn.commit()
        return cursor.lastrowid
    
    def rechercher_produits(self, terme_recherche):
        """Recherche textuelle dans les produits"""
        cursor = self.conn.cursor()
        
        cursor.execute('''
        SELECT * FROM produits 
        WHERE nom LIKE ? OR description LIKE ?
        ORDER BY nom
        ''', (f'%{terme_recherche}%', f'%{terme_recherche}%'))
        
        return cursor.fetchall()
    
    def mettre_a_jour_stock(self, produit_id, nouveau_stock):
        """Mise à jour du stock avec historique"""
        cursor = self.conn.cursor()
        
        cursor.execute('''
        UPDATE produits 
        SET stock = ?, updated_at = CURRENT_TIMESTAMP 
        WHERE id = ?
        ''', (nouveau_stock, produit_id))
        
        self.conn.commit()

# Utilisation de la base de données e-commerce
db = BaseDonneesEcommerce()

# Ajout de produits avec métadonnées complexes
produit_id = db.ajouter_produit(
    nom="Smartphone Galaxy S24",
    description="Téléphone haute performance avec IA",
    prix=899.99,
    stock=50,
    categories=[1, 3, 7],  # Électronique, Smartphones, Samsung
    metadonnees={
        "marque": "Samsung",
        "couleurs": ["noir", "blanc", "violet"],
        "caracteristiques": {
            "ecran": "6.2 pouces Dynamic AMOLED",
            "processeur": "Snapdragon 8 Gen 3",
            "stockage": "256GB",
            "camera": "50MP triple"
        },
        "certifications": ["IP68", "5G", "Qi"],
        "garantie_mois": 24
    }
)

print(f"Produit ajouté avec ID: {produit_id}")

# Recherche de produits
resultats = db.rechercher_produits("smartphone")
print(f"Produits trouvés: {len(resultats)}")
\`\`\`

\`\`\`python
# Couche logique : Modèle de données Python avec validation
from pydantic import BaseModel, validator
from decimal import Decimal
from datetime import datetime
from typing import List, Optional, Dict, Any

class Produit(BaseModel):
    id: Optional[int] = None
    nom: str
    description: Optional[str] = None
    prix: Decimal
    stock: int = 0
    categories: List[int] = []
    metadonnees: Dict[str, Any] = {}
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    
    @validator('prix')
    def prix_positif(cls, v):
        if v <= 0:
            raise ValueError('Le prix doit être positif')
        return v
    
    @validator('nom')
    def nom_non_vide(cls, v):
        if not v or not v.strip():
            raise ValueError('Le nom ne peut être vide')
        return v.strip()
    
    class Config:
        # Validation stricte des types
        validate_assignment = True
        # Sérialisation JSON optimisée
        json_encoders = {
            Decimal: lambda v: float(v),
            datetime: lambda v: v.isoformat()
        }

# Exemple d'utilisation avec validation automatique
try:
    produit = Produit(
        nom="Smartphone XYZ",
        description="Téléphone haute performance",
        prix=Decimal("599.99"),
        stock=50,
        categories=[1, 3, 7],
        metadonnees={
            "marque": "TechCorp",
            "couleurs": ["noir", "blanc", "bleu"],
            "caracteristiques": {
                "ecran": "6.1 pouces OLED",
                "processeur": "Octa-core 3.2GHz",
                "stockage": "128GB",
                "appareil_photo": "48MP triple"
            },
            "certifications": ["CE", "FCC", "RoHS"],
            "garantie_mois": 24
        }
    )
    print(f"Produit valide créé : {produit.json(indent=2)}")
except ValueError as e:
    print(f"Erreur de validation : {e}")
\`\`\`

### Propriétés fondamentales des données structurées

#### Intégrité et cohérence

**Contraintes d'intégrité ACID** (Atomicity, Consistency, Isolation, Durability) :

**Atomicité** : Transaction tout-ou-rien
\`\`\`python
# Exemple : Transfert bancaire atomique
import psycopg2

def transfert_bancaire(conn, compte_source, compte_dest, montant):
    with conn:  # Transaction automatique
        cursor = conn.cursor()
        try:
            # Débit du compte source
            cursor.execute(
                "UPDATE comptes SET solde = solde - %s WHERE id = %s AND solde >= %s",
                (montant, compte_source, montant)
            )
            if cursor.rowcount == 0:
                raise ValueError("Solde insuffisant")
            
            # Crédit du compte destination
            cursor.execute(
                "UPDATE comptes SET solde = solde + %s WHERE id = %s",
                (montant, compte_dest)
            )
            
            # Historique de la transaction
            cursor.execute(
                "INSERT INTO transactions (source, dest, montant, timestamp) VALUES (%s, %s, %s, NOW())",
                (compte_source, compte_dest, montant)
            )
            
            print(f"Transfert de {montant}€ réussi")
        except Exception as e:
            # Rollback automatique en cas d'erreur
            raise e
\`\`\`

**Cohérence** : Respect des règles métier
\`\`\`python
# Système de validation et cohérence des données avec Python
from datetime import datetime
from dataclasses import dataclass
from typing import Optional, List
import sqlite3

@dataclass
class Commande:
    client_id: int
    produit_id: int
    quantite: int
    date_commande: datetime
    date_livraison: Optional[datetime] = None
    
    def __post_init__(self):
        """Validation automatique après création"""
        self.valider_coherence()
    
    def valider_coherence(self):
        """Règles de cohérence métier"""
        # Vérifier que la date de livraison est après la commande
        if self.date_livraison and self.date_livraison < self.date_commande:
            raise ValueError("La date de livraison ne peut être antérieure à la commande")
        
        # Vérifier quantité positive
        if self.quantite <= 0:
            raise ValueError("La quantité doit être positive")

class GestionnaireCommandes:
    def __init__(self, db_connection):
        self.conn = db_connection
        self.creer_tables_si_inexistantes()
    
    def creer_tables_si_inexistantes(self):
        """Création des tables avec contraintes de cohérence"""
        cursor = self.conn.cursor()
        
        # Table clients
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS clients (
            id INTEGER PRIMARY KEY,
            nom TEXT NOT NULL,
            email TEXT UNIQUE,
            actif BOOLEAN DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        ''')
        
        # Table commandes avec contraintes
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS commandes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            client_id INTEGER NOT NULL,
            produit_id INTEGER NOT NULL,
            quantite INTEGER CHECK (quantite > 0),
            date_commande TIMESTAMP NOT NULL,
            date_livraison TIMESTAMP,
            statut TEXT DEFAULT 'en_cours',
            FOREIGN KEY (client_id) REFERENCES clients(id),
            FOREIGN KEY (produit_id) REFERENCES produits(id),
            CHECK (date_livraison IS NULL OR date_livraison >= date_commande)
        )
        ''')
        
        self.conn.commit()
    
    def verifier_client_actif(self, client_id):
        """Vérifier qu'un client existe et est actif"""
        cursor = self.conn.cursor()
        cursor.execute('SELECT actif FROM clients WHERE id = ?', (client_id,))
        result = cursor.fetchone()
        
        if not result:
            raise ValueError(f"Client {client_id} inexistant")
        
        if not result[0]:
            raise ValueError(f"Client {client_id} inactif")
        
        return True
    
    def verifier_stock_suffisant(self, produit_id, quantite_demandee):
        """Vérifier que le stock est suffisant"""
        cursor = self.conn.cursor()
        cursor.execute('SELECT stock FROM produits WHERE id = ?', (produit_id,))
        result = cursor.fetchone()
        
        if not result:
            raise ValueError(f"Produit {produit_id} inexistant")
        
        stock_disponible = result[0]
        if stock_disponible < quantite_demandee:
            raise ValueError(f"Stock insuffisant: {stock_disponible} disponible, {quantite_demandee} demandé")
        
        return True
    
    def creer_commande(self, client_id, produit_id, quantite, date_livraison=None):
        """Créer une commande avec toutes les validations"""
        try:
            # Validation préalable
            self.verifier_client_actif(client_id)
            self.verifier_stock_suffisant(produit_id, quantite)
            
            # Création de l'objet commande (validation automatique)
            commande = Commande(
                client_id=client_id,
                produit_id=produit_id,
                quantite=quantite,
                date_commande=datetime.now(),
                date_livraison=date_livraison
            )
            
            # Transaction atomique
            cursor = self.conn.cursor()
            
            # Insérer la commande
            cursor.execute('''
            INSERT INTO commandes (client_id, produit_id, quantite, date_commande, date_livraison)
            VALUES (?, ?, ?, ?, ?)
            ''', (commande.client_id, commande.produit_id, commande.quantite, 
                  commande.date_commande, commande.date_livraison))
            
            # Mettre à jour le stock
            cursor.execute('''
            UPDATE produits 
            SET stock = stock - ?, updated_at = CURRENT_TIMESTAMP 
            WHERE id = ?
            ''', (quantite, produit_id))
            
            self.conn.commit()
            return cursor.lastrowid
            
        except Exception as e:
            self.conn.rollback()
            raise e

# Exemple d'utilisation avec gestion d'erreurs
try:
    gestionnaire = GestionnaireCommandes(db.conn)
    
    # Tentative de commande (réussira si contraintes respectées)
    commande_id = gestionnaire.creer_commande(
        client_id=1, 
        produit_id=1, 
        quantite=2,
        date_livraison=datetime(2024, 2, 15)
    )
    print(f"Commande créée avec succès: {commande_id}")
    
except ValueError as e:
    print(f"Erreur de cohérence: {e}")
except Exception as e:
    print(f"Erreur système: {e}")
\`\`\`

#### Normalisation et dénormalisation

**Formes normales** pour éliminer redondance :

**1ère Forme Normale (1NF)** : Atomicité des attributs
\`\`\`python
# Exemple de normalisation 1NF avec Python
from dataclasses import dataclass
from typing import List, Optional
import sqlite3

# ❌ Structure non normalisée (violation 1NF)
class ClientDenormalise:
    def __init__(self, id_client, nom, telephones_string):
        self.id = id_client
        self.nom = nom
        # Violation 1NF: plusieurs valeurs dans un champ
        self.telephones = telephones_string  # "0123456789,0987654321,0147258369"
    
    def obtenir_telephones(self):
        """Parsing nécessaire à chaque accès - inefficace"""
        return self.telephones.split(',') if self.telephones else []

# ✅ Structure normalisée 1NF
@dataclass
class Client:
    id: int
    nom: str

@dataclass  
class Telephone:
    id: Optional[int]
    client_id: int
    numero: str
    type: str = 'mobile'  # mobile, fixe, professionnel

class GestionnaireClients1NF:
    def __init__(self, db_connection):
        self.conn = db_connection
        self.creer_tables_normalisees()
    
    def creer_tables_normalisees(self):
        """Création de tables respectant la 1NF"""
        cursor = self.conn.cursor()
        
        # Table clients normalisée
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS clients_1nf (
            id INTEGER PRIMARY KEY,
            nom TEXT NOT NULL
        )
        ''')
        
        # Table téléphones séparée (respect atomicité)
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS telephones_1nf (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            client_id INTEGER NOT NULL,
            numero TEXT NOT NULL,
            type TEXT DEFAULT 'mobile',
            FOREIGN KEY (client_id) REFERENCES clients_1nf(id)
        )
        ''')
        
        self.conn.commit()
    
    def ajouter_client_avec_telephones(self, nom, telephones_list):
        """Ajout client avec multiples téléphones (1NF respectée)"""
        cursor = self.conn.cursor()
        
        try:
            # Insérer le client
            cursor.execute('INSERT INTO clients_1nf (nom) VALUES (?)', (nom,))
            client_id = cursor.lastrowid
            
            # Insérer chaque téléphone séparément (atomicité)
            for tel_info in telephones_list:
                if isinstance(tel_info, str):
                    # Si c'est juste un numéro
                    cursor.execute('''
                    INSERT INTO telephones_1nf (client_id, numero, type) 
                    VALUES (?, ?, ?)
                    ''', (client_id, tel_info, 'mobile'))
                else:
                    # Si c'est un dictionnaire avec type
                    cursor.execute('''
                    INSERT INTO telephones_1nf (client_id, numero, type) 
                    VALUES (?, ?, ?)
                    ''', (client_id, tel_info['numero'], tel_info['type']))
            
            self.conn.commit()
            return client_id
            
        except Exception as e:
            self.conn.rollback()
            raise e
    
    def obtenir_client_complet(self, client_id):
        """Récupération client avec ses téléphones"""
        cursor = self.conn.cursor()
        
        # Client
        cursor.execute('SELECT * FROM clients_1nf WHERE id = ?', (client_id,))
        client_data = cursor.fetchone()
        
        if not client_data:
            return None
        
        # Téléphones associés
        cursor.execute('''
        SELECT numero, type FROM telephones_1nf 
        WHERE client_id = ? 
        ORDER BY type, numero
        ''', (client_id,))
        telephones = cursor.fetchall()
        
        return {
            'client': {'id': client_data[0], 'nom': client_data[1]},
            'telephones': [{'numero': tel[0], 'type': tel[1]} for tel in telephones]
        }

# Démonstration de la différence
gestionnaire = GestionnaireClients1NF(db.conn)

# Ajout d'un client avec plusieurs téléphones (1NF respectée)
client_id = gestionnaire.ajouter_client_avec_telephones(
    nom="Marie Dupont",
    telephones_list=[
        {'numero': '01.23.45.67.89', 'type': 'mobile'},
        {'numero': '01.98.76.54.32', 'type': 'fixe'},
        {'numero': '06.11.22.33.44', 'type': 'professionnel'}
    ]
)

# Récupération efficace (pas de parsing nécessaire)
client_complet = gestionnaire.obtenir_client_complet(client_id)
print(f"Client: {client_complet['client']['nom']}")
print(f"Téléphones: {len(client_complet['telephones'])} numéros")

# Avantages 1NF:
# ✓ Requêtes SQL standard possibles
# ✓ Index efficaces sur les numéros
# ✓ Pas de parsing de chaînes nécessaire
# ✓ Validation au niveau base de données
\`\`\`

**3ème Forme Normale (3NF)** : Élimination dépendances transitives
\`\`\`python
# Exemple de normalisation 3NF avec Python
from dataclasses import dataclass
from typing import Optional, Dict
import sqlite3

# ❌ Structure non normalisée (violation 3NF)
@dataclass
class EmployeDenormalise:
    id: int
    nom: str
    ville: str
    departement: str        # Dépendance transitive: dép. dépend de ville, pas de l'employé
    population_ville: int   # Redondance: même info répétée pour chaque employé

class GestionnaireEmployes3NF:
    def __init__(self, db_connection):
        self.conn = db_connection
        self.creer_tables_3nf()
    
    def creer_tables_3nf(self):
        """Création de tables respectant la 3NF"""
        cursor = self.conn.cursor()
        
        # ✅ Table départements (entité indépendante)
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS departements_3nf (
            code TEXT PRIMARY KEY,
            nom TEXT UNIQUE NOT NULL,
            region TEXT
        )
        ''')
        
        # ✅ Table villes (liée au département, pas à l'employé)
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS villes_3nf (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nom TEXT NOT NULL,
            departement_code TEXT NOT NULL,
            population INTEGER,
            code_postal TEXT,
            FOREIGN KEY (departement_code) REFERENCES departements_3nf(code),
            UNIQUE(nom, departement_code)
        )
        ''')
        
        # ✅ Table employés (référence directe à la ville)
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS employes_3nf (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nom TEXT NOT NULL,
            prenom TEXT,
            ville_id INTEGER NOT NULL,
            poste TEXT,
            salaire DECIMAL(10,2),
            FOREIGN KEY (ville_id) REFERENCES villes_3nf(id)
        )
        ''')
        
        self.conn.commit()
    
    def ajouter_donnees_reference(self):
        """Ajouter des données de référence (départements et villes)"""
        cursor = self.conn.cursor()
        
        # Départements
        departements = [
            ('75', 'Paris', 'Île-de-France'),
            ('69', 'Rhône', 'Auvergne-Rhône-Alpes'),
            ('13', 'Bouches-du-Rhône', 'Provence-Alpes-Côte d\'Azur')
        ]
        
        cursor.executemany('''
        INSERT OR IGNORE INTO departements_3nf (code, nom, region) 
        VALUES (?, ?, ?)
        ''', departements)
        
        # Villes
        villes = [
            ('Paris', '75', 2165423, '75000'),
            ('Lyon', '69', 515695, '69000'),
            ('Marseille', '13', 870731, '13000'),
            ('Villeurbanne', '69', 149019, '69100')
        ]
        
        cursor.executemany('''
        INSERT OR IGNORE INTO villes_3nf (nom, departement_code, population, code_postal) 
        VALUES (?, ?, ?, ?)
        ''', villes)
        
        self.conn.commit()
    
    def ajouter_employe(self, nom, prenom, nom_ville, departement_code, poste, salaire):
        """Ajouter un employé (3NF respectée)"""
        cursor = self.conn.cursor()
        
        # Trouver l'ID de la ville
        cursor.execute('''
        SELECT id FROM villes_3nf 
        WHERE nom = ? AND departement_code = ?
        ''', (nom_ville, departement_code))
        
        ville_result = cursor.fetchone()
        if not ville_result:
            raise ValueError(f"Ville {nom_ville} dans le département {departement_code} non trouvée")
        
        ville_id = ville_result[0]
        
        # Insérer l'employé
        cursor.execute('''
        INSERT INTO employes_3nf (nom, prenom, ville_id, poste, salaire)
        VALUES (?, ?, ?, ?, ?)
        ''', (nom, prenom, ville_id, poste, salaire))
        
        self.conn.commit()
        return cursor.lastrowid
    
    def obtenir_employe_complet(self, employe_id):
        """Récupération employé avec informations complètes (jointures)"""
        cursor = self.conn.cursor()
        
        cursor.execute('''
        SELECT 
            e.id, e.nom, e.prenom, e.poste, e.salaire,
            v.nom as ville_nom, v.population, v.code_postal,
            d.nom as departement_nom, d.region
        FROM employes_3nf e
        JOIN villes_3nf v ON e.ville_id = v.id
        JOIN departements_3nf d ON v.departement_code = d.code
        WHERE e.id = ?
        ''', (employe_id,))
        
        result = cursor.fetchone()
        if not result:
            return None
        
        return {
            'employe': {
                'id': result[0], 'nom': result[1], 'prenom': result[2],
                'poste': result[3], 'salaire': result[4]
            },
            'ville': {
                'nom': result[5], 'population': result[6], 'code_postal': result[7]
            },
            'departement': {
                'nom': result[8], 'region': result[9]
            }
        }
    
    def analyser_avantages_3nf(self):
        """Démonstration des avantages de la 3NF"""
        cursor = self.conn.cursor()
        
        # Pas de redondance: mise à jour population centralisée
        cursor.execute('UPDATE villes_3nf SET population = 2175601 WHERE nom = "Paris"')
        
        # Cohérence garantie: tous les employés parisiens voient la MAJ
        cursor.execute('''
        SELECT COUNT(*) as nb_employes_paris 
        FROM employes_3nf e
        JOIN villes_3nf v ON e.ville_id = v.id
        WHERE v.nom = "Paris"
        ''')
        
        nb_employes = cursor.fetchone()[0]
        print(f"✓ {nb_employes} employés bénéficient automatiquement de la MAJ Paris")
        
        # Économie d'espace: pas de répétition des infos ville/département
        cursor.execute('SELECT COUNT(*) FROM employes_3nf')
        nb_total_employes = cursor.fetchone()[0]
        
        print(f"✓ Économie mémoire: infos ville/dép. stockées 1 fois au lieu de {nb_total_employes}")
        
        return {
            'employes_paris': nb_employes,
            'total_employes': nb_total_employes,
            'economies_espace': True,
            'coherence_garantie': True
        }

# Démonstration pratique 3NF
gestionnaire_3nf = GestionnaireEmployes3NF(db.conn)

# Initialiser les données de référence
gestionnaire_3nf.ajouter_donnees_reference()

# Ajouter des employés
emp1_id = gestionnaire_3nf.ajouter_employe(
    nom="Dupont", prenom="Marie", 
    nom_ville="Paris", departement_code="75",
    poste="Développeuse", salaire=45000
)

emp2_id = gestionnaire_3nf.ajouter_employe(
    nom="Martin", prenom="Paul",
    nom_ville="Lyon", departement_code="69", 
    poste="Chef de projet", salaire=55000
)

# Récupération avec jointures efficaces
employe_complet = gestionnaire_3nf.obtenir_employe_complet(emp1_id)
print(f"Employé: {employe_complet['employe']['prenom']} {employe_complet['employe']['nom']}")
print(f"Ville: {employe_complet['ville']['nom']} ({employe_complet['ville']['population']} hab.)")
print(f"Département: {employe_complet['departement']['nom']}")

# Analyse des avantages 3NF
avantages = gestionnaire_3nf.analyser_avantages_3nf()
print(f"\nAvantages 3NF démontrés: {avantages}")
\`\`\`

#### Métadonnées : Données sur les données

**Taxonomie des métadonnées** :

**Métadonnées descriptives** : Identification et découverte
\`\`\`json
{
  "dublin_core": {
    "title": "Températures Paris 2024",
    "creator": "Station Météo France",
    "subject": ["météorologie", "température", "Paris"],
    "description": "Mesures horaires de température à Paris",
    "publisher": "Météo France",
    "contributor": ["Capteur TH-001", "Technicien Jean Dupont"],
    "date": "2024-01-15",
    "type": "Dataset",
    "format": "application/json",
    "identifier": "doi:10.5194/essd-2024-123",
    "source": "Station automatique Montsouris",
    "language": "fr",
    "relation": "Collection: Observations météo France",
    "coverage": {
      "spatial": "Paris, France (48.8566°N, 2.3522°E)",
      "temporal": "2024-01-01/2024-12-31"
    },
    "rights": "CC BY 4.0"
  }
}
\`\`\`

**Métadonnées structurelles** : Organisation et relations
\`\`\`json
{
  "schema": {
    "version": "1.2.0",
    "namespace": "https://schema.meteo.fr/temperature/v1",
    "tables": {
      "mesures": {
        "primary_key": ["station_id", "timestamp"],
        "foreign_keys": {
          "station_id": "stations.id"
        },
        "indexes": [
          {"columns": ["timestamp"], "type": "btree"},
          {"columns": ["temperature"], "type": "btree", "where": "temperature IS NOT NULL"}
        ]
      }
    },
    "relationships": {
      "stations_mesures": {
        "type": "one_to_many",
        "cardinality": "1:N",
        "referential_integrity": "CASCADE"
      }
    }
  }
}
\`\`\`

**Métadonnées administratives** : Gestion et préservation
\`\`\`json
{
  "provenance": {
    "creation": {
      "date": "2024-01-15T08:00:00Z",
      "agent": "Système acquisition automatique v2.1",
      "method": "Capteur RTD PT100 classe A",
      "software": "MeteoCollect v3.2.1"
    },
    "modifications": [
      {
        "date": "2024-01-15T09:15:00Z", 
        "type": "calibration_correction",
        "agent": "Algorithme correction dérive",
        "description": "Application facteur correction -0.2°C",
        "validation": "Comparaison sonde étalon LNE"
      }
    ],
    "quality_control": {
      "automated_checks": ["range_check", "spike_detection", "consistency_check"],
      "manual_validation": "2024-01-16T14:30:00Z",
      "validator": "Météorologue senior Marie Martin",
      "quality_flag": "validated"
    }
  },
  "preservation": {
    "backup_policy": "3-2-1 rule",
    "retention_period": "25 years",
    "migration_schedule": "Every 5 years or technology change",
    "checksum": "SHA-256: a1b2c3d4e5f6...",
    "replication": ["Paris primary", "Lyon secondary", "Cloud archive"]
  },
  "access_rights": {
    "license": "Open Data Commons ODC-BY",
    "usage_constraints": "Attribution required",
    "access_level": "public",
    "embargo_period": null,
    "contact": "opendata@meteofrance.fr"
  }
}
\`\`\`

#### Donnée structurée
Une **donnée structurée** est organisée selon un format prédefini qui permet son traitement automatique par des programmes informatiques.

**Caractéristiques :**
- **Format standardisé** : Règles précises de représentation
- **Lisible par machine** : Traitement automatique possible
- **Organisée logiquement** : Structure hiérarchique ou tabulaire
- **Recherchable** : Requêtes et filtres possibles

### Types de structures de données

#### 1. Données tabulaires
Organisation en lignes et colonnes, comme un tableau Excel (Codd, 1970 - Modèle relationnel).

\\\`\\\`\\\`python
import pandas as pd

# Créer un DataFrame (tableau de données)
data = {
    'nom': ['Dupont', 'Martin', 'Bernard'],
    'prenom': ['Marie', 'Paul', 'Julie'],
    'age': [25, 30, 28],
    'ville': ['Paris', 'Lyon', 'Marseille']
}

df = pd.DataFrame(data)
print("Données tabulaires:")
print(df)

# Filtrer les données
jeunes = df[df['age'] < 30]
print("\nPersonnes de moins de 30 ans:")
print(jeunes)
\\\`\\\`\\\`

**Exemple - Carnet d'adresses :**
| Nom      | Prénom | Âge | Ville     | Email                 |
|----------|--------|-----|-----------|----------------------|
| Dupont   | Marie  | 25  | Paris     | marie.dupont@email.fr |
| Martin   | Paul   | 30  | Lyon      | paul.martin@email.fr  |
| Bernard  | Julie  | 28  | Marseille | julie.bernard@email.fr |

**Avantages :**
- Structure simple et intuitive
- Compatible avec les tableurs
- Facilite les calculs et statistiques
- Lisible par les humains

**Limites :**
- Rigidité de la structure
- Difficulté pour les relations complexes
- Redondance des données

#### 2. Données hiérarchiques
Organisation en arbre avec des relations parent-enfant.

**Exemple - Structure d'un site web :**
Site web
├── Accueil
├── Produits
│   ├── Ordinateurs
│   │   ├── Portables
│   │   └── Fixes
│   └── Smartphones
│       ├── Android
│       └── iPhone
└── Contact

**Avantages :**
- Représente naturellement les classifications
- Navigation logique
- Héritage des propriétés

**Limites :**
- Complexité croissante avec la profondeur
- Difficile pour les relations multiples

#### 3. Données relationnelles
Données organisées en tables liées entre elles par des relations.

**Exemple - Système de gestion d'une bibliothèque :**

**Table "Livres" :**
| ID | Titre           | Auteur_ID | Genre_ID |
|----|-----------------|-----------|----------|
| 1  | 1984            | 1         | 1        |
| 2  | Le Petit Prince | 2         | 2        |

**Table "Auteurs" :**
| ID | Nom    | Prénom | Nationalité |
|----|--------|--------|-------------|
| 1  | Orwell | George | Britannique |
| 2  | Saint-Exupéry | Antoine | Française |

**Avantages :**
- Évite la redondance
- Intégrité des données
- Flexibilité des requêtes
- Scalabilité

### Métadonnées : les données sur les données

#### Définition
Les **métadonnées** sont des informations qui décrivent d'autres données.

**Analogie :** La fiche bibliographique d'un livre (titre, auteur, éditeur, date) sont les métadonnées du livre lui-même.

#### Types de métadonnées

**Métadonnées descriptives :**
- Titre, auteur, résumé
- Mots-clés, description
- Date de création, langue

**Métadonnées techniques :**
- Format de fichier (PDF, JPG, MP4)
- Taille, résolution, durée
- Logiciel de création

**Métadonnées administratives :**
- Droits d'auteur, licence
- Historique des modifications
- Restrictions d'accès

#### Exemples concrets

**Photo numérique (EXIF) :**
Appareil: Canon EOS R5
Date: 2024-01-15 14:30:22
Localisation: 48.8566° N, 2.3522° E (Paris)
Ouverture: f/2.8
ISO: 800
Focale: 85mm

**Page web (HTML meta) :**
<meta name="description" content="Cours de SNT sur les données">
<meta name="keywords" content="SNT, données, base de données">
<meta name="author" content="Lycée Victor Hugo">
<meta name="date" content="2024-01-15">

**Document PDF :**
- Titre : "Cours de mathématiques - Chapitre 5"
- Auteur : "Professeur Durand"
- Créé avec : "Microsoft Word"
- Pages : 24
- Taille : 2.3 Mo

### Importance des métadonnées

#### Pour l'organisation
- **Classement automatique** : Tri par date, type, auteur
- **Recherche efficace** : Retrouver rapidement l'information
- **Gestion des versions** : Traçabilité des modifications

#### Pour l'interopérabilité
- **Standards communs** : Dublin Core, Schema.org
- **Échange entre systèmes** : APIs, formats standardisés
- **Préservation numérique** : Archivage à long terme

#### Pour la confidentialité
- **Données sensibles** : Les métadonnées peuvent révéler des informations privées
- **Géolocalisation** : Photos avec coordonnées GPS
- **Habitudes** : Historique de navigation, métadonnées de communication

**Exemple de risque :**
Une photo postée sur les réseaux sociaux peut contenir :
- L'emplacement exact où elle a été prise
- L'heure précise
- Le modèle du téléphone
- Parfois même le nom du propriétaire

### Évolution des formats de données

#### Années 1960-1980 : Fichiers séquentiels
- Données stockées ligne par ligne
- Traitement séquentiel obligatoire
- Pas de structure complexe

#### Années 1980-1990 : Bases de données relationnelles
- Tables liées par des relations
- Langage SQL pour les requêtes
- SGBD (MySQL, Oracle, PostgreSQL)

#### Années 1990-2000 : Formats web (XML, HTML)
- Données structurées pour internet
- Métadonnées intégrées
- Lisibles par navigateurs et machines

#### Années 2000-2010 : JSON et données légères
- Format plus simple que XML
- Natif pour JavaScript
- APIs REST et services web

#### Années 2010-aujourd'hui : Big Data et NoSQL
- Données non-relationnelles
- Volumes massifs (téraoctets, pétaoctets)
- Traitement distribué et temps réel
      `,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      imageSource: 'Photo par Tobias Fischer sur Unsplash',
      video: {
        url: YOUTUBE_URLS.DONNEES_STRUCTUREES,
        title: 'Qu\'est-ce qu\'une base de données ?',
        channel: 'Cookie connecté',
        duration: '5:23',
        description: 'Explication simple en français des bases de données : qu\'est-ce que c\'est, à quoi ça sert, comment ça fonctionne. Parfait pour comprendre les données structurées.'
      }
    },
    {
      id: 'formats',
      title: 'Les formats de données',
      type: 'text',
      content: `## Les principaux formats de données structurées

### CSV (Comma-Separated Values)

#### Principe et structure
Le **CSV** est un format de données tabulaires où les valeurs sont séparées par des virgules (ou points-virgules).

**Avantages :**
- Simplicité extrême
- Lisible en mode texte
- Compatible avec tous les tableurs
- Léger (peu d'octets)
- Standard universel

**Inconvénients :**
- Pas de types de données (tout est texte)
- Pas de métadonnées
- Problèmes avec les caractères spéciaux
- Pas de structure hiérarchique

#### Exemple pratique
**Fichier: etudiants.csv**
\`\`\`csv
nom,prenom,age,note_maths,note_francais
Dupont,Marie,16,15.5,13.2
Martin,Paul,17,12.0,16.8
Bernard,Julie,16,18.5,14.1
Moreau,Thomas,17,9.5,11.3
\`\`\`

**Utilisation en Python :**
\`\`\`python
import csv

# Lecture du fichier CSV
with open('etudiants.csv', 'r') as fichier:
    lecteur = csv.DictReader(fichier)
    for ligne in lecteur:
        print(f"{ligne['prenom']} {ligne['nom']} : {ligne['note_maths']}/20 en maths")
\`\`\`

**Cas d'usage typiques :**
- Export de données depuis Excel/Google Sheets
- Données de capteurs IoT
- Résultats d'enquêtes
- Données financières historiques

### JSON (JavaScript Object Notation)

#### Structure et syntaxe
**JSON** utilise une syntaxe basée sur les objets JavaScript mais est indépendant du langage.

**Types de données supportés :**
- **Chaînes** : \`"texte"\`
- **Nombres** : \`42\`, \`3.14\`
- **Booléens** : \`true\`, \`false\`
- **null** : valeur nulle
- **Objets** : \`{"clé": "valeur"}\`
- **Tableaux** : \`[1, 2, 3]\`

#### Exemple détaillé
**Fichier: produit.json**
\`\`\`json
{
  "id": 12345,
  "nom": "Smartphone Galaxy S24",
  "marque": "Samsung",
  "prix": 899.99,
  "disponible": true,
  "specifications": {
    "ecran": "6.1 pouces",
    "stockage": ["128GB", "256GB", "512GB"],
    "couleurs": ["Noir", "Blanc", "Violet"],
    "appareil_photo": {
      "principal": "50MP",
      "ultra_grand_angle": "12MP",
      "telephoto": "10MP"
    }
  },
  "avis_clients": [
    {
      "utilisateur": "Marie123",
      "note": 4.5,
      "commentaire": "Excellent appareil photo !",
      "date": "2024-01-10"
    },
    {
      "utilisateur": "Paul456",
      "note": 4.0,
      "commentaire": "Bonne autonomie",
      "date": "2024-01-12"
    }
  ],
  "metadata": {
    "derniere_modification": "2024-01-15T10:30:00Z",
    "version": "1.2",
    "source": "api_produits"
  }
}
\`\`\`

**Avantages :**
- Structure hiérarchique flexible
- Types de données natifs
- Lisible par les humains
- Parsing rapide
- Standard web (APIs REST)

**Inconvénients :**
- Plus verbeux que CSV
- Pas de commentaires
- Plus lourd que les formats binaires

#### APIs et JSON
**Exemple d'API météo :**
GET https://api.meteo.fr/paris

**Réponse JSON :**
\`\`\`json
{
  "ville": "Paris",
  "coordonnees": {
    "latitude": 48.8566,
    "longitude": 2.3522
  },
  "conditions_actuelles": {
    "temperature": 15,
    "humidite": 68,
    "pression": 1013,
    "description": "Nuageux"
  },
  "previsions": [
    {
      "date": "2024-01-16",
      "temperature_min": 8,
      "temperature_max": 16,
      "precipitation": 20
    },
    {
      "date": "2024-01-17",
      "temperature_min": 10,
      "temperature_max": 18,
      "precipitation": 5
    }
  ]
}
\`\`\`

### XML (eXtensible Markup Language)

#### Structure et philosophie
**XML** est un langage de balisage extensible qui permet de définir ses propres balises.

**Principes :**
- **Auto-descriptif** : Les balises décrivent le contenu
- **Extensible** : Création de nouveaux éléments
- **Validation** : Schémas pour vérifier la structure
- **Namespaces** : Éviter les conflits de noms

#### Exemple détaillé
**Fichier: bibliotheque.xml**
\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<bibliotheque xmlns="http://exemple.fr/bibliotheque" 
              xmlns:auteur="http://exemple.fr/auteur">
  
  <livre id="001" disponible="true">
    <titre lang="fr">Le Petit Prince</titre>
    <auteur:personne>
      <auteur:nom>Saint-Exupéry</auteur:nom>
      <auteur:prenom>Antoine</auteur:prenom>
      <auteur:nationalite>Française</auteur:nationalite>
    </auteur:personne>
    <publication>
      <editeur>Gallimard</editeur>
      <annee>1943</annee>
      <isbn>978-2070612758</isbn>
    </publication>
    <description>
      <resume>L'histoire d'un petit prince qui voyage de planète en planète...</resume>
      <mots_cles>
        <mot>enfance</mot>
        <mot>philosophie</mot>
        <mot>amitié</mot>
      </mots_cles>
    </description>
  </livre>
  
  <livre id="002" disponible="false">
    <titre lang="en">1984</titre>
    <auteur:personne>
      <auteur:nom>Orwell</auteur:nom>
      <auteur:prenom>George</auteur:prenom>
      <auteur:nationalite>Britannique</auteur:nationalite>
    </auteur:personne>
    <publication>
      <editeur>Secker & Warburg</editeur>
      <annee>1949</annee>
      <isbn>978-0452284234</isbn>
    </publication>
  </livre>
  
</bibliotheque>
\`\`\`

**Avantages :**
- Très expressif et précis
- Validation par schémas (XSD, DTD)
- Métadonnées riches (attributs, namespaces)
- Standards matures (XSLT, XPath)

**Inconvénients :**
- Verbeux (beaucoup de balises)
- Plus complexe à parser
- Moins populaire que JSON

#### Cas d'usage XML
- **Formats de documents** : OpenDocument (LibreOffice), DOCX (Word)
- **Configuration** : Fichiers de paramètres logiciels
- **Échange B2B** : EDI (Electronic Data Interchange)
- **Formats spécialisés** : RSS (flux d'actualités), SVG (graphiques vectoriels)

### Formats binaires

#### Définition et intérêt
Les **formats binaires** stockent les données sous forme de nombres binaires, optimisés pour la machine.

**Avantages :**
- **Compacité** : Taille réduite
- **Performance** : Lecture/écriture rapide
- **Préservation des types** : Entiers, flottants natifs

**Inconvénients :**
- **Opacité** : Illisible sans outil spécialisé
- **Dépendance** : Architecture, endianness
- **Évolution** : Difficile de modifier le format

#### Exemples de formats binaires

**Apache Parquet :**
- Format colonnaire pour Big Data
- Compression avancée
- Optimisé pour l'analytique
- Compatible Hadoop, Spark

**Protocol Buffers (protobuf) :**
- Développé par Google
- Sérialisation efficace
- Génération de code automatique
- Versionning du schéma

**MessagePack :**
- Équivalent binaire de JSON
- 2x plus compact que JSON
- Types de données riches
- Parsing très rapide

### Comparaison pratique des formats

#### Exemple : Données de capteur de température

**CSV (56 octets) :**
\`\`\`csv
timestamp,temperature,humidity
2024-01-15T10:00:00,22.5,65
2024-01-15T10:05:00,22.8,63
\`\`\`

**JSON (180 octets) :**
\`\`\`json
{
  "readings": [
    {
      "timestamp": "2024-01-15T10:00:00",
      "temperature": 22.5,
      "humidity": 65
    },
    {
      "timestamp": "2024-01-15T10:05:00", 
      "temperature": 22.8,
      "humidity": 63
    }
  ]
}
\`\`\`

**XML (320 octets) :**
\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<readings>
  <reading timestamp="2024-01-15T10:00:00">
    <temperature>22.5</temperature>
    <humidity>65</humidity>
  </reading>
  <reading timestamp="2024-01-15T10:05:00">
    <temperature>22.8</temperature>
    <humidity>63</humidity>
  </reading>
</readings>
\`\`\`

#### Choix du format selon le contexte

**CSV :** Données tabulaires simples, export tableur
**JSON :** APIs web, configuration, données hiérarchiques légères
**XML :** Formats de documents, validation stricte, métadonnées riches
**Binaire :** Big Data, performance critique, stockage optimisé

### Transformation entre formats

#### Outils de conversion
**En ligne de commande :**
- \`csvkit\` : CSV ↔ JSON/SQL
- \`jq\` : Manipulation JSON
- \`xmlstarlet\` : Traitement XML

**Logiciels graphiques :**
- OpenRefine : Nettoyage et transformation
- Tableau Prep : Préparation de données
- Power Query (Excel) : Transformation visuelle

**Langages de programmation :**
- Python : pandas, json, xml
- R : jsonlite, XML, readr
- JavaScript : JSON natif, xml2js

#### Défis de la conversion
**Perte d'information :**
- CSV → JSON : Pas de types de données
- JSON → XML : Pas d'attributs natifs
- Binaire → Texte : Métadonnées techniques

**Problèmes d'encodage :**
- Caractères spéciaux (é, à, ç)
- Encodages différents (UTF-8, ISO-8859-1)
- Séparateurs variables (virgule vs point-virgule)`,
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',
      imageSource: 'Photo par Markus Spiske sur Unsplash'
    },
    {
      id: 'bases-donnees',
      title: 'Les bases de données',
      type: 'text',
      content: `## Bases de données relationnelles (SQL)

### Principes fondamentaux

#### Le modèle relationnel
Créé par Edgar F. Codd (IBM) en 1970, le **modèle relationnel** organise les données en tables (relations) liées entre elles.

**Concepts clés :**
- **Table (relation)** : Collection d'enregistrements de même type
- **Ligne (tuple)** : Un enregistrement individuel
- **Colonne (attribut)** : Une propriété des enregistrements
- **Clé primaire** : Identifiant unique d'un enregistrement
- **Clé étrangère** : Référence vers un enregistrement d'une autre table

#### Exemple concret : Système de bibliothèque

**Table "Auteurs" :**
| id_auteur | nom           | prenom  | date_naissance | nationalite |
|-----------|---------------|---------|----------------|-------------|
| 1         | Orwell        | George  | 1903-06-25     | Britannique |
| 2         | Saint-Exupéry | Antoine | 1900-06-29     | Française   |
| 3         | Camus         | Albert  | 1913-11-07     | Française   |

**Table "Livres" :**
| id_livre | titre           | id_auteur | annee_publication | isbn          |
|----------|-----------------|-----------|-------------------|---------------|
| 101      | 1984            | 1         | 1949              | 978-0452284234|
| 102      | Le Petit Prince | 2         | 1943              | 978-2070612758|
| 103      | L'Étranger      | 3         | 1942              | 978-2070360024|

**Table "Emprunts" :**
| id_emprunt | id_livre | nom_emprunteur | date_emprunt | date_retour |
|------------|----------|----------------|--------------|-------------|
| 1001       | 101      | Marie Dubois   | 2024-01-10   | 2024-01-24  |
| 1002       | 102      | Paul Martin    | 2024-01-15   | NULL        |

### Langage SQL (Structured Query Language)

#### Types de requêtes SQL

**DDL (Data Definition Language) - Définition :**
\`\`\`sql
-- Créer une table
CREATE TABLE Auteurs (
    id_auteur INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    prenom VARCHAR(50),
    date_naissance DATE,
    nationalite VARCHAR(30)
);

-- Modifier une table
ALTER TABLE Auteurs ADD COLUMN email VARCHAR(100);

-- Supprimer une table
DROP TABLE Auteurs;
\`\`\`

**DML (Data Manipulation Language) - Manipulation :**
\`\`\`sql
-- Insérer des données
INSERT INTO Auteurs (nom, prenom, date_naissance, nationalite) 
VALUES ('Orwell', 'George', '1903-06-25', 'Britannique');

-- Modifier des données
UPDATE Auteurs 
SET email = 'george.orwell@example.com' 
WHERE id_auteur = 1;

-- Supprimer des données
DELETE FROM Auteurs WHERE id_auteur = 3;
\`\`\`

**DQL (Data Query Language) - Interrogation :**
\`\`\`sql
-- Sélection simple
SELECT nom, prenom FROM Auteurs;

-- Sélection avec condition
SELECT * FROM Livres WHERE annee_publication > 1940;

-- Jointure entre tables
SELECT l.titre, a.nom, a.prenom 
FROM Livres l 
JOIN Auteurs a ON l.id_auteur = a.id_auteur;

-- Agrégation
SELECT nationalite, COUNT(*) as nombre_auteurs 
FROM Auteurs 
GROUP BY nationalite;
\`\`\`

#### Requêtes complexes

**Sous-requêtes :**
\`\`\`sql
-- Livres des auteurs français
SELECT titre FROM Livres 
WHERE id_auteur IN (
    SELECT id_auteur FROM Auteurs 
    WHERE nationalite = 'Française'
);
\`\`\`

**Jointures multiples :**
\`\`\`sql
-- Livres actuellement empruntés avec info complète
SELECT 
    l.titre,
    a.nom as auteur_nom,
    e.nom_emprunteur,
    e.date_emprunt
FROM Livres l
JOIN Auteurs a ON l.id_auteur = a.id_auteur
JOIN Emprunts e ON l.id_livre = e.id_livre
WHERE e.date_retour IS NULL;
\`\`\`

### Systèmes de Gestion de Base de Données (SGBD)

#### SGBD populaires

**MySQL :**
- **Points forts** : Populaire, rapide, open source
- **Usage** : Sites web, applications web
- **Exemples** : WordPress, Facebook (historiquement)

**PostgreSQL :**
- **Points forts** : Avancé, conforme SQL, extensible
- **Usage** : Applications complexes, GIS
- **Exemples** : Instagram, Spotify

**SQLite :**
- **Points forts** : Léger, sans serveur, embarqué
- **Usage** : Applications mobiles, tests
- **Exemples** : Android, iOS, navigateurs web

**Oracle Database :**
- **Points forts** : Très performant, fonctionnalités avancées
- **Usage** : Grandes entreprises, systèmes critiques
- **Exemples** : Banques, assurances

#### Propriétés ACID

Les bases de données relationnelles respectent les propriétés **ACID** :

**Atomicité :**
- Une transaction est "tout ou rien"
- Si une partie échoue, tout est annulé

**Cohérence :**
- Les données respectent toujours les contraintes
- Pas d'état intermédiaire invalide

**Isolation :**
- Les transactions parallèles n'interfèrent pas
- Résultats identiques en séquentiel ou parallèle

**Durabilité :**
- Une fois validée, une transaction est permanente
- Résiste aux pannes système

**Exemple pratique - Virement bancaire :**
\`\`\`sql
BEGIN TRANSACTION;
    UPDATE Comptes SET solde = solde - 100 WHERE numero = '12345';
    UPDATE Comptes SET solde = solde + 100 WHERE numero = '67890';
COMMIT;
\`\`\`
Si l'une des opérations échoue, l'autre est automatiquement annulée.

## Bases de données NoSQL

### Pourquoi NoSQL ?

#### Limites du relationnel pour le web moderne

**Scalabilité horizontale :**
- SQL : Difficile à distribuer sur plusieurs serveurs
- NoSQL : Conçu pour la distribution

**Flexibilité du schéma :**
- SQL : Structure fixe, modifications coûteuses
- NoSQL : Schéma dynamique, évolution facile

**Performance sur gros volumes :**
- SQL : Jointures coûteuses sur téraoctets
- NoSQL : Optimisé pour lecture/écriture massive

**Types de données complexes :**
- SQL : Tables plates uniquement
- NoSQL : Documents, graphes, colonnes

### Types de bases NoSQL

#### 1. Bases documentaires

**Principe :** Stockage de documents JSON/BSON avec requêtes flexibles.

**MongoDB - Exemple :**
\`\`\`javascript
// Document utilisateur
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "nom": "Dupont",
  "prenom": "Marie",
  "age": 25,
  "adresse": {
    "rue": "123 rue de la Paix",
    "ville": "Paris",
    "code_postal": "75001"
  },
  "competences": ["JavaScript", "Python", "MongoDB"],
  "projets": [
    {
      "nom": "Site e-commerce",
      "technologies": ["Node.js", "React"],
      "statut": "terminé"
    },
    {
      "nom": "App mobile",
      "technologies": ["React Native"],
      "statut": "en cours"
    }
  ]
}

// Requête MongoDB
db.utilisateurs.find({
  "competences": "Python",
  "age": { $gte: 20, $lte: 30 }
});
\`\`\`

**Avantages :**
- Schéma flexible
- Requêtes riches
- Indexation avancée
- Réplication facile

**Cas d'usage :**
- Applications web avec données variées
- CMS (Content Management System)
- Catalogues produits e-commerce

#### 2. Bases clé-valeur

**Principe :** Stockage simple \`clé → valeur\` avec accès ultra-rapide.

**Redis - Exemple :**
\`\`\`redis
# Stockage simple
SET user:123:name "Marie Dupont"
SET user:123:email "marie@example.com"

# Structures de données
LPUSH user:123:notifications "Nouveau message"
LPUSH user:123:notifications "Mise à jour profil"

# Expiration automatique
SETEX session:abc123 3600 "user_data"

# Compteurs
INCR page:accueil:vues
\`\`\`

**Avantages :**
- Performance exceptionnelle
- Simplicité d'usage
- Scalabilité linéaire
- Structures de données riches

**Cas d'usage :**
- Cache haute performance
- Sessions utilisateur
- Compteurs en temps réel
- Files d'attente

#### 3. Bases graphes

**Principe :** Données modélisées comme un graphe de nœuds et relations.

**Neo4j - Exemple réseau social :**
\`\`\`cypher
// Créer des nœuds
CREATE (marie:Personne {nom: "Marie", age: 25})
CREATE (paul:Personne {nom: "Paul", age: 30})
CREATE (julie:Personne {nom: "Julie", age: 28})

// Créer des relations
CREATE (marie)-[:AMIE_AVEC {depuis: "2020"}]->(paul)
CREATE (paul)-[:COLLEGUE_DE]->(julie)
CREATE (marie)-[:SUIT]->(julie)

// Requête : Amis des amis
MATCH (moi:Personne {nom: "Marie"})-[:AMIE_AVEC]->(ami)-[:AMIE_AVEC]->(ami_de_ami)
WHERE ami_de_ami <> moi
RETURN ami_de_ami.nom
\`\`\`

**Avantages :**
- Requêtes relationnelles naturelles
- Traversée de graphe efficace
- Analyse de réseaux
- Recommandations personnalisées

**Cas d'usage :**
- Réseaux sociaux
- Systèmes de recommandation
- Détection de fraude
- Analyse de dépendances logicielles

#### 4. Bases colonnaires

**Principe :** Stockage par colonnes pour l'analyse de gros volumes.

**Cassandra - Exemple IoT :**
\`\`\`sql
-- Table pour capteurs IoT
CREATE TABLE mesures_capteurs (
    capteur_id text,
    timestamp timestamp,
    temperature double,
    humidite double,
    pression double,
    PRIMARY KEY (capteur_id, timestamp)
);

-- Insertion de données
INSERT INTO mesures_capteurs (capteur_id, timestamp, temperature, humidite, pression)
VALUES ('capteur_001', '2024-01-15 10:00:00', 22.5, 65.2, 1013.2);

-- Requête sur période
SELECT AVG(temperature), AVG(humidite) 
FROM mesures_capteurs 
WHERE capteur_id = 'capteur_001' 
AND timestamp >= '2024-01-01' 
AND timestamp < '2024-02-01';
\`\`\`

**Avantages :**
- Compression excellente
- Requêtes analytiques rapides
- Scalabilité massive
- Tolérance aux pannes

**Cas d'usage :**
- Internet des Objets (IoT)
- Analytics en temps réel
- Logs d'applications
- Données de télémétrie

### Comparaison SQL vs NoSQL

| Aspect | SQL | NoSQL |
|--------|-----|-------|
| **Schéma** | Fixe, défini à l'avance | Flexible, évolutif |
| **ACID** | Oui, complet | Partiel ou différent |
| **Scalabilité** | Verticale (plus puissant serveur) | Horizontale (plus de serveurs) |
| **Requêtes** | SQL standard, complexes | APIs spécifiques, simples |
| **Consistance** | Forte | Éventuelle |
| **Cas d'usage** | Applications transactionnelles | Web scale, Big Data |

### Théorème CAP

Le **théorème CAP** (Consistency, Availability, Partition tolerance) énonce qu'un système distribué ne peut garantir simultanément que 2 des 3 propriétés :

**Consistency (Cohérence) :**
- Tous les nœuds voient les mêmes données simultanément

**Availability (Disponibilité) :**
- Le système reste opérationnel même en cas de panne

**Partition tolerance (Tolérance au partitionnement) :**
- Le système continue à fonctionner même si des nœuds sont isolés

**Choix des bases de données :**
- **CP (Consistency + Partition)** : MongoDB, Redis Cluster
- **AP (Availability + Partition)** : Cassandra, DynamoDB  
- **CA (Consistency + Availability)** : SGBD relationnels traditionnels`,
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800',
      imageSource: 'Photo par Adi Goldstein sur Unsplash'
    },
    {
      id: 'open-data',
      title: 'Open Data et données publiques',
      type: 'text',
      content: `## Qu'est-ce que l'Open Data ?

### Définition et principes

#### Open Data (Données ouvertes)
L'**Open Data** désigne des données numériques dont l'accès et l'usage sont laissés libres aux usagers.

**Caractéristiques essentielles :**
- **Accessibilité** : Disponibles sur internet sans restriction
- **Gratuité** : Aucun coût d'accès ou de licence
- **Réutilisabilité** : Licences permissives (Creative Commons, Licence Ouverte)
- **Format ouvert** : Standards non propriétaires (CSV, JSON, XML)
- **Métadonnées** : Description claire des données et de leur provenance

#### Les 5 étoiles de l'Open Data (Tim Berners-Lee)

⭐ **1 étoile** : Données disponibles en ligne avec licence ouverte
- Exemple : PDF de rapport statistique

⭐⭐ **2 étoiles** : Données structurées
- Exemple : Tableau Excel au lieu d'un PDF scanné

⭐⭐⭐ **3 étoiles** : Format non-propriétaire
- Exemple : CSV au lieu d'Excel

⭐⭐⭐⭐ **4 étoiles** : Standards du web sémantique (URI, RDF)
- Exemple : Données avec identifiants uniques

⭐⭐⭐⭐⭐ **5 étoiles** : Données liées (Linked Data)
- Exemple : Liens vers d'autres jeux de données

### Écosystème français de l'Open Data

#### data.gouv.fr - Plateforme nationale

**Lancement :** 2011 sous l'impulsion d'Etalab (service du Premier ministre)

**Chiffres clés (2024) :**
- Plus de 40 000 jeux de données
- 500+ organisations contributrices
- 2M+ téléchargements par mois
- 15 000+ réutilisations référencées

**Exemples de données disponibles :**

**Base Sirene (INSEE) :**
\`\`\`json
{
  "siren": "123456789",
  "denominationUsuelle": "ENTREPRISE EXEMPLE",
  "activitePrincipale": "6201Z",
  "adresse": {
    "numeroVoie": "123",
    "typeVoie": "RUE",
    "libelleVoie": "DE LA REPUBLIQUE",
    "codePostal": "75001",
    "commune": "PARIS"
  },
  "dateCreation": "2020-01-15",
  "effectifSalarie": "03"
}
\`\`\`

**Données de transport GTFS :**
- Horaires de trains, bus, métros
- Géolocalisation des arrêts
- Tarifs et zones de transport
- Perturbations en temps réel

#### Initiatives locales

**Collectivités territoriales :**
- **Paris** : opendata.paris.fr (vélos, parkings, événements)  
- **Toulouse** : data.toulouse-metropole.fr (transport, urbanisme)
- **Rennes** : data.rennesmetropole.fr (déchets, énergie)

**Secteurs spécialisés :**
- **Santé** : data.drees.solidarites-sante.gouv.fr
- **Éducation** : data.education.gouv.fr  
- **Justice** : data.justice.gouv.fr
- **Culture** : data.culture.gouv.fr

### Impact économique et social

#### Création de valeur économique

**Étude McKinsey (2013) :** L'Open Data pourrait générer 3 000 milliards de dollars de valeur annuelle mondiale.

**Secteurs impactés :**
- **Éducation** : 900-1300 Md$ (personnalisation, efficacité)
- **Transport** : 200-700 Md$ (optimisation, nouvelles mobilités)
- **Consommation** : 200-1000 Md$ (comparaisons, transparence)
- **Santé** : 300-450 Md$ (recherche, prévention)

#### Startups et innovation

**Exemples français :**

**Citymapper :**
- Utilise les données GTFS pour optimiser les trajets
- Présent dans 80+ villes mondiales
- Valorisation : 500M€ (2021)

**KelQuartier :**
- Analyse des données immobilières publiques
- Aide à la décision d'achat/location
- Plus de 2M d'utilisateurs

**Captain Train (racheté par Trainline) :**
- Données SNCF pour comparaison et réservation
- Vente à Trainline pour 240M€ (2016)

### Cas d'usage concrets

#### Transparence démocratique

**Transparence de l'action publique :**
\`\`\`csv
collectivite,budget_2023,depenses_fonctionnement,investissements
"Mairie de Paris",9800000000,7200000000,2600000000
"Conseil Régional IDF",5200000000,3800000000,1400000000
\`\`\`

**Suivi des politiques publiques :**
- Indicateurs de performance (temps d'attente hôpitaux)
- Attribution des marchés publics
- Subventions et aides publiques

#### Innovation urbaine et smart cities

**Optimisation du trafic :**
\`\`\`json
{
  "capteur_id": "traffic_001",
  "localisation": {
    "rue": "Avenue des Champs-Élysées",
    "coordonnees": [48.8738, 2.2950]
  },
  "mesures": {
    "timestamp": "2024-01-15T08:30:00Z",
    "vehicules_par_heure": 2400,
    "vitesse_moyenne": 25,
    "taux_occupation": 0.8
  }
}
\`\`\`

**Applications concrètes :**
- **Waze** : Évitement des embouteillages
- **Citymapper** : Multimodalité optimale
- **Apps parking** : Disponibilité en temps réel

#### Recherche scientifique

**Climatologie :**
- Données météorologiques historiques (Météo-France)
- Qualité de l'air (ATMO France)
- Consommation énergétique (RTE, GRDF)

**Sociologie urbaine :**
- Démographie (INSEE)
- Mobilité (enquêtes transport)
- Habitat et logement

**Santé publique :**
- Épidémiologie (Santé Publique France)
- Qualité alimentaire (ANSES)
- Géolocalisation des services de santé

### Défis et limites de l'Open Data

#### Qualité des données

**Problèmes fréquents :**
- **Données incomplètes** : Champs manquants, périodes lacunaires
- **Erreurs de saisie** : Fautes de frappe, valeurs aberrantes
- **Formats hétérogènes** : Même donnée dans différents formats
- **Métadonnées insuffisantes** : Documentation manquante

**Exemple problématique :**
\`\`\`csv
commune,population
"Paris",2175601
"Lyon",515695
"Marseille",N/A
"Toulouse","470000"
"Nice",342295
"","125000"
\`\`\`

#### Enjeux de confidentialité

**Risque de réidentification :**
Même anonymisées, les données peuvent permettre d'identifier des personnes en les croisant.

**Cas Netflix (2007) :**
- Concours avec 100M de notes de films anonymisées
- Chercheurs du MIT réidentifient des utilisateurs
- Croissement avec données IMDB publiques

**Techniques de protection :**
- **K-anonymat** : Chaque individu indistinguable de k-1 autres
- **Differential privacy** : Ajout de bruit statistique
- **Généralisation** : Âge → tranche d'âge, code postal → département

#### Fracture numérique et accessibilité

**Barrières techniques :**
- Formats complexes (JSON, XML)
- APIs nécessitant des compétences de développement
- Absence d'interfaces grand public

**Inégalités d'usage :**
- Grandes entreprises tech vs PME
- Zones urbaines vs rurales
- Populations éduquées vs précaires

### Réglementation et gouvernance

#### Cadre juridique européen

**Directive PSI (Public Sector Information) - 2003, révisée 2019 :**
- Obligation de réutilisabilité des données publiques
- Tarification au coût marginal
- Formats ouverts et standards

**Directive Open Data - 2019 :**
- Données de "haute valeur" gratuites obligatoirement
- APIs en temps réel
- Catégories : géospatial, environnement, météo, statistiques, entreprises, mobilité

#### Loi française pour une République numérique (2016)

**Principe d'ouverture par défaut :**
- Administrations > 50 agents : publication obligatoire
- Collectivités > 3500 habitants : publication obligatoire
- Exceptions : sécurité, vie privée, secrets d'affaires

**Données d'intérêt général :**
- Service public délégué : obligation d'ouverture
- Exemples : transports publics, énergie, télécoms

#### RGPD et Open Data

**Tension entre ouverture et protection :**
- Données personnelles : consentement explicite requis
- Intérêt légitime vs vie privée
- Droit à l'effacement vs pérennité des données

**Solutions techniques :**
- Anonymisation irréversible
- Pseudonymisation avec clés séparées
- Privacy by design dans les systèmes

### Perspectives d'avenir

#### Intelligence artificielle et Open Data

**IA d'intérêt général :**
- Modèles entraînés sur données ouvertes
- Algorithmes publics transparents
- Lutte contre les biais algorithmiques

**Exemples émergents :**
- **Prédiction de la demande énergétique** (RTE + météo)
- **Optimisation des parcours scolaires** (Éducation Nationale)
- **Détection précoce d'épidémies** (Santé Publique France)

#### Données collaboratives et citoyennes

**Science participative :**
- **OpenStreetMap** : Cartographie collaborative mondiale
- **Safecast** : Mesures de radioactivité post-Fukushima
- **eBird** : Observations ornithologiques (Cornell Lab)

**Civic tech et démocratie participative :**
- **Decidim** : Plateforme de participation citoyenne
- **Mon Avis Citoyen** : Consultations publiques digitales
- **Budget participatif** : Allocation démocratique des fonds publics`,
      image: 'https://images.unsplash.com/photo-1551808525-51a94da548ce?w=800',
      imageSource: 'Photo par Luke Chesser sur Unsplash'
    },
    {
      id: 'traitements-algorithmiques',
      title: 'Traitements algorithmiques sur les données',
      type: 'text',
      content: `## Introduction aux algorithmes de traitement de données

### Qu'est-ce qu'un algorithme de traitement de données ?

#### Définition
Un **algorithme de traitement de données** est une séquence d'instructions qui transforme des données d'entrée en informations utiles en sortie.

**Structure générale :**
\`\`\`
Données brutes → [Algorithme] → Informations exploitables
\`\`\`

#### Types de traitements

**Transformation :**
- Conversion de formats (CSV → JSON)
- Calculs mathématiques (moyennes, totaux)
- Normalisation (unités, encodage)

**Filtrage :**
- Sélection selon critères
- Suppression de doublons
- Nettoyage d'erreurs

**Agrégation :**
- Regroupements par catégories
- Statistiques descriptives
- Résumés synthétiques

**Analyse :**
- Détection de patterns
- Classification automatique
- Prédictions

### Algorithmes de tri et recherche

#### Algorithmes de tri

**Tri à bulles (Bubble Sort) :**
\`\`\`python
def tri_bulles(liste):
    n = len(liste)
    for i in range(n):
        for j in range(0, n-i-1):
            if liste[j] > liste[j+1]:
                liste[j], liste[j+1] = liste[j+1], liste[j]
    return liste

# Exemple avec données d'étudiants
notes = [12.5, 15.2, 8.7, 18.5, 11.0, 16.8]
notes_triees = tri_bulles(notes.copy())
print(notes_triees)  # [8.7, 11.0, 12.5, 15.2, 16.8, 18.5]
\`\`\`

**Complexité :** O(n²) - Inefficace sur gros volumes

**Tri fusion (Merge Sort) :**
\`\`\`python
def tri_fusion(liste):
    if len(liste) <= 1:
        return liste
    
    milieu = len(liste) // 2
    gauche = tri_fusion(liste[:milieu])
    droite = tri_fusion(liste[milieu:])
    
    return fusionner(gauche, droite)

def fusionner(gauche, droite):
    resultat = []
    i = j = 0
    
    while i < len(gauche) and j < len(droite):
        if gauche[i] <= droite[j]:
            resultat.append(gauche[i])
            i += 1
        else:
            resultat.append(droite[j])
            j += 1
    
    resultat.extend(gauche[i:])
    resultat.extend(droite[j:])
    return resultat
\`\`\`

**Complexité :** O(n log n) - Efficace sur gros volumes

#### Algorithmes de recherche

**Recherche linéaire :**
\`\`\`python
def recherche_lineaire(liste, element):
    for i, valeur in enumerate(liste):
        if valeur == element:
            return i
    return -1

# Recherche d'un étudiant par nom
etudiants = ["Alice", "Bob", "Charlie", "David", "Eve"]
position = recherche_lineaire(etudiants, "Charlie")
print(f"Position de Charlie: {position}")  # Position de Charlie: 2
\`\`\`

**Recherche binaire (sur liste triée) :**
\`\`\`python
def recherche_binaire(liste_triee, element):
    gauche, droite = 0, len(liste_triee) - 1
    
    while gauche <= droite:
        milieu = (gauche + droite) // 2
        if liste_triee[milieu] == element:
            return milieu
        elif liste_triee[milieu] < element:
            gauche = milieu + 1
        else:
            droite = milieu - 1
    
    return -1

# Recherche dans notes triées
notes_triees = [8.7, 11.0, 12.5, 15.2, 16.8, 18.5]
position = recherche_binaire(notes_triees, 15.2)
print(f"Position de 15.2: {position}")  # Position de 15.2: 3
\`\`\`

### Statistiques descriptives

#### Mesures de tendance centrale

**Moyenne arithmétique :**
\`\`\`python
def moyenne(donnees):
    return sum(donnees) / len(donnees)

# Exemple avec notes d'une classe
notes_classe = [12, 15, 8, 18, 11, 16, 14, 9, 17, 13]
moy = moyenne(notes_classe)
print(f"Moyenne: {moy:.2f}")  # Moyenne: 13.30
\`\`\`

**Médiane :**
\`\`\`python
def mediane(donnees):
    donnees_triees = sorted(donnees)
    n = len(donnees_triees)
    
    if n % 2 == 0:
        # Nombre pair d'éléments
        return (donnees_triees[n//2 - 1] + donnees_triees[n//2]) / 2
    else:
        # Nombre impair d'éléments
        return donnees_triees[n//2]

med = mediane(notes_classe)
print(f"Médiane: {med}")  # Médiane: 13.5
\`\`\`

**Mode :**
\`\`\`python
from collections import Counter

def mode(donnees):
    compteur = Counter(donnees)
    max_freq = max(compteur.values())
    return [val for val, freq in compteur.items() if freq == max_freq]

# Exemple avec données catégorielles
couleurs_preferees = ["bleu", "rouge", "vert", "bleu", "rouge", "bleu"]
mode_couleur = mode(couleurs_preferees)
print(f"Mode: {mode_couleur}")  # Mode: ['bleu']
\`\`\`

#### Mesures de dispersion

**Étendue :**
\`\`\`python
def etendue(donnees):
    return max(donnees) - min(donnees)

et = etendue(notes_classe)
print(f"Étendue: {et}")  # Étendue: 10
\`\`\`

**Variance et écart-type :**
\`\`\`python
import math

def variance(donnees):
    moy = moyenne(donnees)
    return sum((x - moy)**2 for x in donnees) / len(donnees)

def ecart_type(donnees):
    return math.sqrt(variance(donnees))

var = variance(notes_classe)
et = ecart_type(notes_classe)
print(f"Variance: {var:.2f}")      # Variance: 9.81
print(f"Écart-type: {et:.2f}")     # Écart-type: 3.13
\`\`\`

### Analyse de données réelles

#### Exemple : Analyse des données de vente

\`\`\`python
import csv
from datetime import datetime

# Lecture d'un fichier CSV de ventes
def lire_donnees_ventes(fichier):
    ventes = []
    with open(fichier, 'r', encoding='utf-8') as f:
        lecteur = csv.DictReader(f)
        for ligne in lecteur:
            vente = {
                'date': datetime.strptime(ligne['date'], '%Y-%m-%d'),
                'produit': ligne['produit'],
                'quantite': int(ligne['quantite']),
                'prix_unitaire': float(ligne['prix_unitaire']),
                'vendeur': ligne['vendeur']
            }
            vente['total'] = vente['quantite'] * vente['prix_unitaire']
            ventes.append(vente)
    return ventes

# Analyse des performances par vendeur
def analyser_vendeurs(ventes):
    vendeurs = {}
    
    for vente in ventes:
        vendeur = vente['vendeur']
        if vendeur not in vendeurs:
            vendeurs[vendeur] = {
                'ventes_totales': 0,
                'nombre_ventes': 0,
                'produits_vendus': set()
            }
        
        vendeurs[vendeur]['ventes_totales'] += vente['total']
        vendeurs[vendeur]['nombre_ventes'] += 1
        vendeurs[vendeur]['produits_vendus'].add(vente['produit'])
    
    # Calcul des moyennes
    for vendeur, stats in vendeurs.items():
        stats['vente_moyenne'] = stats['ventes_totales'] / stats['nombre_ventes']
        stats['diversite_produits'] = len(stats['produits_vendus'])
    
    return vendeurs

# Détection des tendances saisonnières
def analyser_saisonnalite(ventes):
    ventes_par_mois = {}
    
    for vente in ventes:
        mois = vente['date'].strftime('%Y-%m')
        if mois not in ventes_par_mois:
            ventes_par_mois[mois] = 0
        ventes_par_mois[mois] += vente['total']
    
    return dict(sorted(ventes_par_mois.items()))
\`\`\`

### Algorithmes de regroupement (clustering)

#### K-means simple

\`\`\`python
import random
import math

def distance_euclidienne(point1, point2):
    return math.sqrt(sum((a - b)**2 for a, b in zip(point1, point2)))

def k_means(donnees, k, max_iterations=100):
    # Initialisation aléatoire des centres
    centres = random.sample(donnees, k)
    
    for iteration in range(max_iterations):
        # Assignation des points aux clusters
        clusters = [[] for _ in range(k)]
        
        for point in donnees:
            distances = [distance_euclidienne(point, centre) for centre in centres]
            cluster_le_plus_proche = distances.index(min(distances))
            clusters[cluster_le_plus_proche].append(point)
        
        # Mise à jour des centres
        nouveaux_centres = []
        for cluster in clusters:
            if cluster:  # Si le cluster n'est pas vide
                centre = [sum(coord) / len(cluster) for coord in zip(*cluster)]
                nouveaux_centres.append(centre)
            else:
                nouveaux_centres.append(centres[len(nouveaux_centres)])
        
        # Vérification de la convergence
        if centres == nouveaux_centres:
            break
        
        centres = nouveaux_centres
    
    return centres, clusters

# Exemple d'utilisation avec données de clients
clients = [
    [25, 30000],  # [âge, salaire]
    [35, 45000],
    [45, 60000],
    [28, 32000],
    [52, 75000],
    [30, 38000],
    [40, 55000],
    [26, 28000]
]

centres, groupes = k_means(clients, 3)
print("Centres des clusters:", centres)
print("Groupes:", groupes)
\`\`\`

### Filtrage et nettoyage de données

#### Détection des valeurs aberrantes

\`\`\`python
def detecter_aberrations_iqr(donnees):
    """Détection par méthode des quartiles (IQR)"""
    donnees_triees = sorted(donnees)
    n = len(donnees_triees)
    
    # Calcul des quartiles
    q1 = donnees_triees[n // 4]
    q3 = donnees_triees[3 * n // 4]
    iqr = q3 - q1
    
    # Limites pour détecter les aberrations
    limite_basse = q1 - 1.5 * iqr
    limite_haute = q3 + 1.5 * iqr
    
    aberrations = []
    donnees_nettoyees = []
    
    for valeur in donnees:
        if valeur < limite_basse or valeur > limite_haute:
            aberrations.append(valeur)
        else:
            donnees_nettoyees.append(valeur)
    
    return donnees_nettoyees, aberrations

# Exemple avec notes incluant des erreurs de saisie
notes_avec_erreurs = [12, 15, 8, 18, 99, 11, 16, 14, -5, 17, 13]
notes_propres, aberrations = detecter_aberrations_iqr(notes_avec_erreurs)

print("Notes nettoyées:", notes_propres)
print("Valeurs aberrantes détectées:", aberrations)
\`\`\`

#### Normalisation des données

\`\`\`python
def normaliser_min_max(donnees):
    """Normalisation entre 0 et 1"""
    min_val = min(donnees)
    max_val = max(donnees)
    etendue = max_val - min_val
    
    return [(x - min_val) / etendue for x in donnees]

def normaliser_z_score(donnees):
    """Normalisation par z-score (moyenne=0, écart-type=1)"""
    moy = moyenne(donnees)
    et = ecart_type(donnees)
    
    return [(x - moy) / et for x in donnees]

# Exemple avec salaires de différentes échelles
salaires = [25000, 45000, 35000, 60000, 80000, 30000]

salaires_min_max = normaliser_min_max(salaires)
salaires_z_score = normaliser_z_score(salaires)

print("Salaires originaux:", salaires)
print("Normalisés min-max:", [round(x, 3) for x in salaires_min_max])
print("Normalisés z-score:", [round(x, 3) for x in salaires_z_score])
\`\`\`

### Applications pratiques

#### Analyse de logs web

\`\`\`python
import re
from collections import defaultdict, Counter
from datetime import datetime

def analyser_logs_apache(fichier_log):
    """Analyse des logs d'un serveur web Apache"""
    
    # Expression régulière pour parser les logs Apache Common Log Format
    pattern = r'(\S+) \S+ \S+ \[(.*?)\] "(\S+) (\S+) \S+" (\d+) (\d+|-)'
    
    statistiques = {
        'ips': Counter(),
        'pages': Counter(),
        'codes_statut': Counter(),
        'heures': defaultdict(int),
        'taille_totale': 0,
        'requetes_totales': 0
    }
    
    with open(fichier_log, 'r') as f:
        for ligne in f:
            match = re.match(pattern, ligne)
            if match:
                ip, timestamp, methode, url, statut, taille = match.groups()
                
                # Comptage par IP
                statistiques['ips'][ip] += 1
                
                # Comptage par page
                statistiques['pages'][url] += 1
                
                # Comptage par code de statut
                statistiques['codes_statut'][statut] += 1
                
                # Analyse temporelle
                dt = datetime.strptime(timestamp, '%d/%b/%Y:%H:%M:%S %z')
                heure = dt.hour
                statistiques['heures'][heure] += 1
                
                # Taille des réponses
                if taille != '-':
                    statistiques['taille_totale'] += int(taille)
                
                statistiques['requetes_totales'] += 1
    
    return statistiques

def detecter_attaques(statistiques):
    """Détection simple d'attaques basée sur les patterns"""
    
    alertes = []
    
    # Détection de force brute (trop de requêtes d'une IP)
    for ip, count in statistiques['ips'].most_common(10):
        if count > 1000:  # Seuil arbitraire
            alertes.append(f"Force brute potentielle depuis {ip}: {count} requêtes")
    
    # Détection de scan de vulnérabilités
    pages_suspectes = [url for url in statistiques['pages'] 
                      if any(suspect in url.lower() for suspect in 
                            ['admin', 'wp-admin', 'phpmyadmin', '.php', 'config'])]
    
    if pages_suspectes:
        alertes.append(f"Scan de vulnérabilités détecté: {len(pages_suspectes)} pages suspectes")
    
    # Détection d'erreurs massives
    erreurs_4xx = sum(count for code, count in statistiques['codes_statut'].items() 
                     if code.startswith('4'))
    
    if erreurs_4xx > statistiques['requetes_totales'] * 0.1:  # Plus de 10% d'erreurs
        alertes.append(f"Taux d'erreur élevé: {erreurs_4xx} erreurs 4xx")
    
    return alertes
\`\`\`

### Enjeux éthiques et biais algorithmiques

#### Types de biais dans les algorithmes

**Biais de sélection :**
- Données d'entraînement non représentatives
- Exemple : IA de recrutement entraînée sur CVs d'hommes uniquement

**Biais de confirmation :**
- Algorithme renforce les préjugés existants
- Exemple : Recommandations créant des bulles informationnelles

**Biais de mesure :**
- Métriques inadéquates ou incomplètes
- Exemple : Noter seulement la vitesse sans considérer la qualité

#### Techniques de mitigation

**Audit algorithmique :**
\`\`\`python
def auditer_equite_algorithme(predictions, donnees_sensibles):
    """Audit simple de l'équité d'un algorithme"""
    
    groupes = set(donnees_sensibles)
    resultats_audit = {}
    
    for groupe in groupes:
        indices = [i for i, val in enumerate(donnees_sensibles) if val == groupe]
        predictions_groupe = [predictions[i] for i in indices]
        
        resultats_audit[groupe] = {
            'taille': len(predictions_groupe),
            'taux_positif': sum(predictions_groupe) / len(predictions_groupe),
            'moyenne': moyenne(predictions_groupe)
        }
    
    # Calcul des disparités
    taux_positifs = [stats['taux_positif'] for stats in resultats_audit.values()]
    disparite_max = max(taux_positifs) - min(taux_positifs)
    
    return resultats_audit, disparite_max

# Exemple d'utilisation
predictions_embauche = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1]
genres = ['H', 'F', 'H', 'H', 'F', 'F', 'H', 'F', 'H', 'H']

audit, disparite = auditer_equite_algorithme(predictions_embauche, genres)
print("Résultats de l'audit:", audit)
print("Disparité maximale:", disparite)
\`\`\`

Cette analyse complète des traitements algorithmiques montre l'importance de maîtriser non seulement les aspects techniques, mais aussi les enjeux éthiques et sociétaux des algorithmes qui traitent nos données quotidiennement.`,
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800',
      imageSource: 'Photo par Chris Liverani sur Unsplash'
    },
    {
      id: 'visualisation-donnees',
      title: 'Visualisation : Structures de données interactives',
      type: 'simulator',
      content: `## Explorer les structures de données visuellement

Cette section vous permet d'explorer différentes façons de représenter et visualiser des données structurées.

### Types de visualisations disponibles :

**1. Arbre hiérarchique** : Visualisation d'une structure de données arborescente comme un système de fichiers ou une organisation.

**2. Graphe de réseau** : Représentation de relations entre entités, comme un réseau social ou des connexions entre bases de données.

**3. Diagramme en cercles emboîtés** : Visualisation de hiérarchies complexes avec des proportions, idéale pour représenter des taxonomies ou des architectures système.

Ces visualisations interactives vous aideront à comprendre comment organiser, structurer et interpréter des données complexes, compétence essentielle dans le traitement moderne de l'information.`,
      simulator: {
        type: 'data-visualization',
        title: 'Visualisateur de Structures de Données',
        description: 'Explorez différentes représentations visuelles de données structurées',
        initialConfig: { 
          type: 'tree',
          interactive: true
        }
      }
    },
    {
      id: 'simulateur-base-donnees',
      title: 'Simulateur : Base de données relationnelle',
      type: 'simulator',
      content: `## Explorez les bases de données avec SQL interactif

Cette simulation vous permet de découvrir le fonctionnement des bases de données relationnelles et d'apprendre les requêtes SQL de base.

### Fonctionnalités du simulateur :

**1. Tables pré-configurées** : Base de données d'exemple avec des élèves et leurs notes pour comprendre les relations entre tables.

**2. Console SQL interactive** : Écrivez et exécutez des requêtes SQL en temps réel avec des exemples guidés.

**3. Gestion des données** : Ajoutez, modifiez et supprimez des enregistrements pour voir l'impact sur vos requêtes.

**4. Jointures simplifiées** : Découvrez comment relier plusieurs tables avec des jointures SQL.

### Objectifs pédagogiques :

- Comprendre la structure des bases de données relationnelles
- Apprendre la syntaxe de base du langage SQL
- Maîtriser les opérations CRUD (Create, Read, Update, Delete)
- Découvrir les jointures entre tables
- Analyser l'impact des modifications sur les résultats de requêtes

Ce simulateur vous donnera les bases pour comprendre comment sont stockées et interrogées les données dans la plupart des applications modernes.`,
      simulator: {
        type: 'database',
        title: 'Simulateur de Base de Données SQL',
        description: 'Apprenez SQL avec des tables interactives et des requêtes en temps réel'
      }
    }
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Quelle est la principale différence entre une donnée et une information ?',
      options: [
        'Une donnée est plus complexe qu\'une information',
        'Une information est la représentation numérique d\'une donnée',
        'Une donnée est la représentation numérique d\'une information',
        'Il n\'y a aucune différence entre les deux'
      ],
      correctAnswer: 2,
      explanation: 'Une donnée est la représentation numérique/formalisée d\'une information. Par exemple, "Il fait 22°C" est une information, tandis que {"temperature": 22} est une donnée structurée.'
    },
    {
      id: 'q2',
      question: 'Quel format de données est le plus approprié pour des échanges d\'APIs web modernes ?',
      options: [
        'CSV',
        'XML',
        'JSON',
        'PDF'
      ],
      correctAnswer: 2,
      explanation: 'JSON est devenu le standard pour les APIs web modernes car il est léger, facilement lisible, et natif en JavaScript tout en étant supporté par tous les langages.'
    },
    {
      id: 'q3',
      question: 'Que signifie l\'acronyme ACID dans le contexte des bases de données ?',
      options: [
        'Automatic, Consistent, Isolated, Durable',
        'Atomicity, Consistency, Isolation, Durability',
        'Accessible, Clear, Integrated, Distributed',
        'Advanced, Complete, Indexed, Dynamic'
      ],
      correctAnswer: 1,
      explanation: 'ACID signifie Atomicity (Atomicité), Consistency (Cohérence), Isolation (Isolation), Durability (Durabilité) - les quatre propriétés fondamentales des transactions dans les bases de données relationnelles.'
    },
    {
      id: 'q4',
      question: 'Quel est l\'avantage principal des bases de données NoSQL par rapport aux bases relationnelles ?',
      options: [
        'Elles sont toujours plus rapides',
        'Elles supportent mieux la scalabilité horizontale',
        'Elles sont plus sécurisées',
        'Elles consomment moins de mémoire'
      ],
      correctAnswer: 1,
      explanation: 'Le principal avantage des bases NoSQL est leur capacité à évoluer horizontalement (ajout de serveurs) plutôt que verticalement (amélioration d\'un serveur unique), ce qui permet de gérer de très gros volumes de données.'
    },
    {
      id: 'q5',
      question: 'Qu\'est-ce qui caractérise des données "5 étoiles" selon Tim Berners-Lee ?',
      options: [
        'Données disponibles gratuitement en ligne',
        'Données dans un format structuré',
        'Données liées à d\'autres jeux de données avec des standards du web sémantique',
        'Données validées par 5 experts'
      ],
      correctAnswer: 2,
      explanation: 'Les données "5 étoiles" sont des données ouvertes qui utilisent les standards du web sémantique (URI, RDF) et sont liées à d\'autres jeux de données, permettant une interopérabilité maximale.'
    },
    {
      id: 'q6',
      question: 'Quel est l\'objectif principal des métadonnées ?',
      options: [
        'Augmenter la taille des fichiers',
        'Décrire et contextualiser les données principales',
        'Chiffrer les données sensibles',
        'Compresser les données pour économiser l\'espace'
      ],
      correctAnswer: 1,
      explanation: 'Les métadonnées sont des "données sur les données" qui servent à décrire, contextualiser et faciliter la gestion, la recherche et l\'utilisation des données principales.'
    },
    {
      id: 'q7',
      question: 'Quelle complexité algorithmique a l\'algorithme de tri fusion (merge sort) ?',
      options: [
        'O(n)',
        'O(n²)',
        'O(n log n)',
        'O(log n)'
      ],
      correctAnswer: 2,
      explanation: 'Le tri fusion a une complexité de O(n log n) car il divise récursivement les données en deux (log n niveaux) et fusionne chaque niveau en temps linéaire (n opérations par niveau).'
    }
  ],
  sources: [
    'Shannon, C. E. (1948). A Mathematical Theory of Communication. Bell System Technical Journal, 27(3), 379-423.',
    'Codd, E.F. (1970). A Relational Model of Data for Large Shared Data Banks. Communications of the ACM, 13(6), 377-387.',
    'Chamberlin, D. D., & Boyce, R. F. (1974). SEQUEL: A structured English query language. Proceedings of the 1974 ACM SIGFIDET workshop.',
    'Date, C. J. (2003). An Introduction to Database Systems. 8th Edition. Addison-Wesley.',
    'Fielding, R. T. (2000). Architectural Styles and the Design of Network-based Software Architectures. PhD thesis, UC Irvine.',
    'Crockford, D. (2006). The application/json Media Type for JavaScript Object Notation (JSON). RFC 4627.',
    'Berners-Lee, T. (2006). Linked Data - Design Issues. W3C. https://www.w3.org/DesignIssues/LinkedData.html',
    'Dean, J., & Ghemawat, S. (2008). MapReduce: Simplified Data Processing on Large Clusters. Communications of the ACM, 51(1), 107-113.',
    'Brewer, E. (2000). Towards robust distributed systems. PODC keynote. https://people.eecs.berkeley.edu/~brewer/cs262b-2004/PODC-keynote.pdf',
    'Stonebraker, M. (2010). SQL databases v. NoSQL databases. Communications of the ACM, 53(4), 10-11.',
    'Han, J., Kamber, M., Pei, J. (2011). Data Mining: Concepts and Techniques. 3rd Edition. Morgan Kaufmann.',
    'Zuboff, S. (2019). The Age of Surveillance Capitalism: The Fight for a Human Future at the New Frontier of Power. PublicAffairs.',
    'Loi pour une République numérique. (2016). Loi n° 2016-1321. Journal officiel de la République française.',
    'Règlement général sur la protection des données (RGPD). (2018). Règlement UE 2016/679. Journal officiel de l\'Union européenne.',
    'McKinsey Global Institute. (2013). Open data: Unlocking innovation and performance with liquid information. https://www.mckinsey.com/business-functions/digital-mckinsey/our-insights/open-data-unlocking-innovation-and-performance-with-liquid-information',
    'Knuth, D.E. (1998). The Art of Computer Programming, Volume 3: Sorting and Searching. 2nd Edition. Addison-Wesley Professional.',
    'ISO/IEC 8859-1:1998. Information technology - 8-bit single-byte coded graphic character sets. International Organization for Standardization.'
  ]
};