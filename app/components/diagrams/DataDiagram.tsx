import React, { useState } from 'react';

interface DataDiagramProps {
  type: 'database-model' | 'sql-query' | 'data-formats' | 'data-processing' | 'privacy-data';
  title?: string;
}

export function DataDiagram({ type, title }: DataDiagramProps) {
  const [activeQuery, setActiveQuery] = useState('select');
  const [selectedFormat, setSelectedFormat] = useState('json');

  const renderDatabaseModel = () => (
    <div className="data-diagram database-model">
      <div className="db-schema">
        <div className="table utilisateurs">
          <div className="table-header">👤 UTILISATEURS</div>
          <div className="table-fields">
            <div className="field primary-key">
              <span className="field-name">id</span>
              <span className="field-type">INT</span>
              <span className="field-constraint">PK</span>
            </div>
            <div className="field">
              <span className="field-name">nom</span>
              <span className="field-type">VARCHAR(50)</span>
              <span className="field-constraint">NOT NULL</span>
            </div>
            <div className="field">
              <span className="field-name">prenom</span>
              <span className="field-type">VARCHAR(50)</span>
              <span className="field-constraint">NOT NULL</span>
            </div>
            <div className="field">
              <span className="field-name">email</span>
              <span className="field-type">VARCHAR(100)</span>
              <span className="field-constraint">UNIQUE</span>
            </div>
            <div className="field">
              <span className="field-name">date_creation</span>
              <span className="field-type">DATETIME</span>
              <span className="field-constraint">DEFAULT NOW()</span>
            </div>
          </div>
        </div>

        <div className="table articles">
          <div className="table-header">📄 ARTICLES</div>
          <div className="table-fields">
            <div className="field primary-key">
              <span className="field-name">id</span>
              <span className="field-type">INT</span>
              <span className="field-constraint">PK</span>
            </div>
            <div className="field">
              <span className="field-name">titre</span>
              <span className="field-type">VARCHAR(200)</span>
              <span className="field-constraint">NOT NULL</span>
            </div>
            <div className="field">
              <span className="field-name">contenu</span>
              <span className="field-type">TEXT</span>
              <span className="field-constraint"></span>
            </div>
            <div className="field foreign-key">
              <span className="field-name">auteur_id</span>
              <span className="field-type">INT</span>
              <span className="field-constraint">FK</span>
            </div>
            <div className="field">
              <span className="field-name">date_publication</span>
              <span className="field-type">DATETIME</span>
              <span className="field-constraint">DEFAULT NOW()</span>
            </div>
            <div className="field">
              <span className="field-name">nb_vues</span>
              <span className="field-type">INT</span>
              <span className="field-constraint">DEFAULT 0</span>
            </div>
          </div>
        </div>

        <div className="table commentaires">
          <div className="table-header">💬 COMMENTAIRES</div>
          <div className="table-fields">
            <div className="field primary-key">
              <span className="field-name">id</span>
              <span className="field-type">INT</span>
              <span className="field-constraint">PK</span>
            </div>
            <div className="field">
              <span className="field-name">texte</span>
              <span className="field-type">TEXT</span>
              <span className="field-constraint">NOT NULL</span>
            </div>
            <div className="field foreign-key">
              <span className="field-name">article_id</span>
              <span className="field-type">INT</span>
              <span className="field-constraint">FK</span>
            </div>
            <div className="field foreign-key">
              <span className="field-name">utilisateur_id</span>
              <span className="field-type">INT</span>
              <span className="field-constraint">FK</span>
            </div>
            <div className="field">
              <span className="field-name">date_creation</span>
              <span className="field-type">DATETIME</span>
              <span className="field-constraint">DEFAULT NOW()</span>
            </div>
          </div>
        </div>

        {/* Relations */}
        <svg className="relations-svg" width="100%" height="100%">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" 
             refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#0f62fe" />
            </marker>
          </defs>
          
          {/* Utilisateurs -> Articles */}
          <line x1="300" y1="120" x2="500" y2="120" 
                stroke="#0f62fe" strokeWidth="2" markerEnd="url(#arrowhead)" />
          <text x="400" y="110" fill="#0f62fe" fontSize="12" textAnchor="middle">1:N</text>
          
          {/* Articles -> Commentaires */}
          <line x1="650" y1="180" x2="650" y2="280" 
                stroke="#0f62fe" strokeWidth="2" markerEnd="url(#arrowhead)" />
          <text x="670" y="230" fill="#0f62fe" fontSize="12">1:N</text>
          
          {/* Utilisateurs -> Commentaires */}
          <line x1="200" y1="200" x2="500" y2="350" 
                stroke="#0f62fe" strokeWidth="2" markerEnd="url(#arrowhead)" />
          <text x="350" y="275" fill="#0f62fe" fontSize="12" textAnchor="middle">1:N</text>
        </svg>
      </div>

      <div className="model-explanation">
        <h5>🔗 Relations entre tables</h5>
        <div className="relation-items">
          <div className="relation-item">
            <span className="relation-type">1:N</span>
            <span className="relation-desc">Un utilisateur peut écrire plusieurs articles</span>
          </div>
          <div className="relation-item">
            <span className="relation-type">1:N</span>
            <span className="relation-desc">Un article peut avoir plusieurs commentaires</span>
          </div>
          <div className="relation-item">
            <span className="relation-type">1:N</span>
            <span className="relation-desc">Un utilisateur peut écrire plusieurs commentaires</span>
          </div>
        </div>

        <div className="key-legend">
          <h6>Légende des clés</h6>
          <div className="legend-item">
            <span className="key-indicator primary">PK</span>
            <span>Clé primaire (Primary Key)</span>
          </div>
          <div className="legend-item">
            <span className="key-indicator foreign">FK</span>
            <span>Clé étrangère (Foreign Key)</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSQLQuery = () => (
    <div className="data-diagram sql-query">
      <div className="query-builder">
        <div className="query-tabs">
          {[
            { id: 'select', label: 'SELECT', icon: '🔍' },
            { id: 'insert', label: 'INSERT', icon: '➕' },
            { id: 'update', label: 'UPDATE', icon: '✏️' },
            { id: 'delete', label: 'DELETE', icon: '🗑️' }
          ].map(tab => (
            <button
              key={tab.id}
              className={`query-tab ${activeQuery === tab.id ? 'active' : ''}`}
              onClick={() => setActiveQuery(tab.id)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="query-content">
          {activeQuery === 'select' && (
            <div className="query-example">
              <div className="query-title">📊 Requête de sélection avec jointures</div>
              <div className="sql-code">
                <pre>{`SELECT 
    u.nom,
    u.prenom,
    a.titre,
    a.date_publication,
    COUNT(c.id) as nb_commentaires
FROM utilisateurs u
INNER JOIN articles a ON u.id = a.auteur_id
LEFT JOIN commentaires c ON a.id = c.article_id
WHERE a.date_publication >= '2024-01-01'
GROUP BY u.id, a.id
HAVING COUNT(c.id) > 5
ORDER BY a.date_publication DESC
LIMIT 10;`}</pre>
              </div>
              <div className="query-explanation">
                <h6>Explication de la requête :</h6>
                <ul>
                  <li><strong>SELECT</strong> : Colonnes à récupérer</li>
                  <li><strong>FROM</strong> : Table principale (utilisateurs)</li>
                  <li><strong>INNER JOIN</strong> : Articles avec auteur existant</li>
                  <li><strong>LEFT JOIN</strong> : Tous commentaires (même 0)</li>
                  <li><strong>WHERE</strong> : Filtre sur date publication</li>
                  <li><strong>GROUP BY</strong> : Regroupement par utilisateur/article</li>
                  <li><strong>HAVING</strong> : Filtre sur résultat agrégé</li>
                  <li><strong>ORDER BY</strong> : Tri par date décroissante</li>
                  <li><strong>LIMIT</strong> : Limitation à 10 résultats</li>
                </ul>
              </div>
            </div>
          )}

          {activeQuery === 'insert' && (
            <div className="query-example">
              <div className="query-title">➕ Insertion de données</div>
              <div className="sql-code">
                <pre>{`-- Insertion simple
INSERT INTO utilisateurs (nom, prenom, email)
VALUES ('Dupont', 'Marie', 'marie.dupont@email.com');

-- Insertion multiple
INSERT INTO articles (titre, contenu, auteur_id) VALUES
('Introduction aux bases de données', 'Contenu...', 1),
('SQL pour débutants', 'Contenu...', 1),
('NoSQL vs SQL', 'Contenu...', 2);

-- Insertion avec sous-requête
INSERT INTO commentaires (texte, article_id, utilisateur_id)
SELECT 
    'Excellent article !',
    a.id,
    u.id
FROM articles a, utilisateurs u
WHERE a.titre LIKE '%SQL%' AND u.email = 'marie.dupont@email.com';`}</pre>
              </div>
            </div>
          )}

          {activeQuery === 'update' && (
            <div className="query-example">
              <div className="query-title">✏️ Mise à jour de données</div>
              <div className="sql-code">
                <pre>{`-- Mise à jour simple
UPDATE articles 
SET nb_vues = nb_vues + 1 
WHERE id = 5;

-- Mise à jour conditionnelle
UPDATE utilisateurs 
SET email = LOWER(email)
WHERE email LIKE '%@GMAIL.COM';

-- Mise à jour avec jointure
UPDATE articles a
INNER JOIN utilisateurs u ON a.auteur_id = u.id
SET a.titre = CONCAT('[', u.nom, '] ', a.titre)
WHERE u.id = 1;

-- Mise à jour massive
UPDATE articles 
SET date_publication = NOW()
WHERE date_publication IS NULL;`}</pre>
              </div>
            </div>
          )}

          {activeQuery === 'delete' && (
            <div className="query-example">
              <div className="query-title">🗑️ Suppression de données</div>
              <div className="sql-code">
                <pre>{`-- Suppression simple
DELETE FROM commentaires 
WHERE id = 10;

-- Suppression conditionnelle
DELETE FROM articles 
WHERE nb_vues = 0 
  AND date_publication < '2023-01-01';

-- Suppression avec sous-requête
DELETE FROM commentaires 
WHERE article_id IN (
    SELECT id FROM articles 
    WHERE auteur_id = 3
);

-- Suppression en cascade (attention !)
DELETE u, a, c
FROM utilisateurs u
LEFT JOIN articles a ON u.id = a.auteur_id
LEFT JOIN commentaires c ON a.id = c.article_id
WHERE u.email LIKE '%@tempmail.com';`}</pre>
              </div>
              <div className="warning-box">
                ⚠️ <strong>Attention :</strong> Toujours tester les DELETE avec SELECT d'abord !
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderDataFormats = () => (
    <div className="data-diagram data-formats">
      <div className="format-selector">
        <h5>📋 Formats de données courants</h5>
        <div className="format-buttons">
          {[
            { id: 'json', label: 'JSON', icon: '📄' },
            { id: 'xml', label: 'XML', icon: '🏷️' },
            { id: 'csv', label: 'CSV', icon: '📊' },
            { id: 'yaml', label: 'YAML', icon: '📝' }
          ].map(format => (
            <button
              key={format.id}
              className={`format-btn ${selectedFormat === format.id ? 'active' : ''}`}
              onClick={() => setSelectedFormat(format.id)}
            >
              {format.icon} {format.label}
            </button>
          ))}
        </div>
      </div>

      <div className="format-comparison">
        <div className="format-example">
          {selectedFormat === 'json' && (
            <div className="format-content">
              <div className="format-header">
                <h6>📄 JSON (JavaScript Object Notation)</h6>
                <div className="format-features">
                  <span className="feature">✅ Léger</span>
                  <span className="feature">✅ Lisible</span>
                  <span className="feature">✅ Web-friendly</span>
                </div>
              </div>
              <div className="code-block">
                <pre>{`{
  "utilisateurs": [
    {
      "id": 1,
      "nom": "Dupont",
      "prenom": "Marie",
      "email": "marie.dupont@email.com",
      "actif": true,
      "articles": [
        {
          "id": 101,
          "titre": "Introduction aux BDD",
          "date": "2024-01-15T10:30:00Z",
          "tags": ["database", "sql", "tutorial"],
          "vues": 1250
        }
      ]
    }
  ],
  "meta": {
    "total": 1,
    "generated": "2024-01-20T15:45:00Z"
  }
}`}</pre>
              </div>
              <div className="format-usage">
                <strong>Utilisations :</strong> APIs REST, fichiers config, NoSQL, JavaScript
              </div>
            </div>
          )}

          {selectedFormat === 'xml' && (
            <div className="format-content">
              <div className="format-header">
                <h6>🏷️ XML (eXtensible Markup Language)</h6>
                <div className="format-features">
                  <span className="feature">✅ Structuré</span>
                  <span className="feature">✅ Validable</span>
                  <span className="feature">❌ Verbeux</span>
                </div>
              </div>
              <div className="code-block">
                <pre>{`<?xml version="1.0" encoding="UTF-8"?>
<donnees>
  <utilisateurs>
    <utilisateur id="1">
      <nom>Dupont</nom>
      <prenom>Marie</prenom>
      <email>marie.dupont@email.com</email>
      <actif>true</actif>
      <articles>
        <article id="101">
          <titre>Introduction aux BDD</titre>
          <date>2024-01-15T10:30:00Z</date>
          <tags>
            <tag>database</tag>
            <tag>sql</tag>
            <tag>tutorial</tag>
          </tags>
          <vues>1250</vues>
        </article>
      </articles>
    </utilisateur>
  </utilisateurs>
  <meta total="1" generated="2024-01-20T15:45:00Z"/>
</donnees>`}</pre>
              </div>
              <div className="format-usage">
                <strong>Utilisations :</strong> SOAP, configuration, RSS, sitemap
              </div>
            </div>
          )}

          {selectedFormat === 'csv' && (
            <div className="format-content">
              <div className="format-header">
                <h6>📊 CSV (Comma-Separated Values)</h6>
                <div className="format-features">
                  <span className="feature">✅ Simple</span>
                  <span className="feature">✅ Excel</span>
                  <span className="feature">❌ Pas de hiérarchie</span>
                </div>
              </div>
              <div className="code-block">
                <pre>{`# Fichier utilisateurs.csv
id,nom,prenom,email,actif,date_creation
1,"Dupont","Marie","marie.dupont@email.com",true,"2024-01-15"
2,"Martin","Pierre","p.martin@example.com",true,"2024-01-16"
3,"Bernard","Sophie","sophie.b@email.fr",false,"2024-01-17"

# Fichier articles.csv
id,titre,auteur_id,date_publication,vues
101,"Introduction aux BDD",1,"2024-01-15T10:30:00Z",1250
102,"SQL pour débutants",1,"2024-01-16T14:20:00Z",856
103,"NoSQL vs SQL",2,"2024-01-18T09:15:00Z",492`}</pre>
              </div>
              <div className="format-usage">
                <strong>Utilisations :</strong> Export Excel, import/export BDD, analyse données
              </div>
            </div>
          )}

          {selectedFormat === 'yaml' && (
            <div className="format-content">
              <div className="format-header">
                <h6>📝 YAML (YAML Ain't Markup Language)</h6>
                <div className="format-features">
                  <span className="feature">✅ Lisible</span>
                  <span className="feature">✅ Indentation</span>
                  <span className="feature">❌ Sensible espaces</span>
                </div>
              </div>
              <div className="code-block">
                <pre>{`utilisateurs:
  - id: 1
    nom: Dupont
    prenom: Marie
    email: marie.dupont@email.com
    actif: true
    articles:
      - id: 101
        titre: "Introduction aux BDD"
        date: 2024-01-15T10:30:00Z
        tags:
          - database
          - sql
          - tutorial
        vues: 1250

meta:
  total: 1
  generated: 2024-01-20T15:45:00Z
  config:
    debug: false
    version: "1.2.3"`}</pre>
              </div>
              <div className="format-usage">
                <strong>Utilisations :</strong> Configuration (Docker, Kubernetes), CI/CD
              </div>
            </div>
          )}
        </div>

        <div className="format-conversion">
          <h6>🔄 Conversion entre formats</h6>
          <div className="conversion-examples">
            <div className="conversion-tool">
              <div className="tool-name">🐍 Python</div>
              <div className="tool-code">
                <pre>{`import json, csv, yaml
import xml.etree.ElementTree as ET

# JSON → Dict
data = json.loads(json_string)

# Dict → CSV
with open('data.csv', 'w') as f:
    writer = csv.DictWriter(f, fieldnames=keys)
    writer.writerows(data)

# Dict → YAML
yaml.dump(data, open('data.yml', 'w'))`}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDataProcessing = () => (
    <div className="data-diagram data-processing">
      <div className="processing-pipeline">
        <h5>⚙️ Pipeline de traitement des données</h5>
        
        <div className="pipeline-flow">
          <div className="pipeline-step extraction">
            <div className="step-icon">📥</div>
            <div className="step-content">
              <h6>1. EXTRACTION</h6>
              <div className="step-details">
                <div className="data-sources">
                  <div className="source">🗄️ Bases de données</div>
                  <div className="source">📄 Fichiers (CSV, JSON, XML)</div>
                  <div className="source">🌐 APIs REST</div>
                  <div className="source">📊 Feuilles de calcul</div>
                  <div className="source">🔗 Flux temps réel</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pipeline-arrow">→</div>

          <div className="pipeline-step transformation">
            <div className="step-icon">🔄</div>
            <div className="step-content">
              <h6>2. TRANSFORMATION</h6>
              <div className="step-details">
                <div className="transform-operations">
                  <div className="operation">🧹 Nettoyage (doublons, erreurs)</div>
                  <div className="operation">🔀 Normalisation/Standardisation</div>
                  <div className="operation">🔗 Jointures et agrégations</div>
                  <div className="operation">📊 Calculs et dérivations</div>
                  <div className="operation">🎭 Anonymisation</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pipeline-arrow">→</div>

          <div className="pipeline-step loading">
            <div className="step-icon">📤</div>
            <div className="step-content">
              <h6>3. CHARGEMENT</h6>
              <div className="step-details">
                <div className="destinations">
                  <div className="destination">🏢 Data Warehouse</div>
                  <div className="destination">🗄️ Base de données cible</div>
                  <div className="destination">📊 Outils d'analyse</div>
                  <div className="destination">📈 Tableaux de bord</div>
                  <div className="destination">🤖 Modèles ML</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="etl-example">
          <h6>💼 Exemple concret : Analyse des ventes e-commerce</h6>
          <div className="example-steps">
            <div className="example-step">
              <div className="step-title">📥 Extraction</div>
              <div className="step-description">
                • BDD transactionnelle (commandes, clients)<br/>
                • API Google Analytics (trafic web)<br/>
                • Fichier CSV (coûts marketing)<br/>
                • Flux Stripe (paiements temps réel)
              </div>
            </div>
            <div className="example-step">
              <div className="step-title">🔄 Transformation</div>
              <div className="step-description">
                • Déduplication des clients<br/>
                • Calcul du panier moyen<br/>
                • Attribution géographique<br/>
                • Anonymisation données personnelles
              </div>
            </div>
            <div className="example-step">
              <div className="step-title">📤 Chargement</div>
              <div className="step-description">
                • Dashboard commercial (Power BI)<br/>
                • Modèle prédictif (Python/R)<br/>
                • Alerte automatique (Slack)<br/>
                • Rapport mensuel (PDF)
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="tools-ecosystem">
        <h6>🛠️ Écosystème d'outils</h6>
        <div className="tool-categories">
          <div className="tool-category">
            <div className="category-title">🔧 ETL Traditionnels</div>
            <div className="tools">
              <span className="tool">Talend</span>
              <span className="tool">Informatica</span>
              <span className="tool">SSIS</span>
              <span className="tool">Pentaho</span>
            </div>
          </div>
          <div className="tool-category">
            <div className="category-title">☁️ Cloud/Big Data</div>
            <div className="tools">
              <span className="tool">Apache Spark</span>
              <span className="tool">Apache Airflow</span>
              <span className="tool">AWS Glue</span>
              <span className="tool">Google Dataflow</span>
            </div>
          </div>
          <div className="tool-category">
            <div className="category-title">🐍 Programmation</div>
            <div className="tools">
              <span className="tool">pandas (Python)</span>
              <span className="tool">dplyr (R)</span>
              <span className="tool">SQL</span>
              <span className="tool">Apache Beam</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacyData = () => (
    <div className="data-diagram privacy-data">
      <div className="privacy-concepts">
        <h5>🔒 Protection des données personnelles</h5>
        
        <div className="gdpr-principles">
          <div className="principle-card">
            <div className="principle-icon">⚖️</div>
            <div className="principle-content">
              <h6>Licéité</h6>
              <p>Base légale claire : consentement, intérêt légitime, obligation légale, etc.</p>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-icon">🎯</div>
            <div className="principle-content">
              <h6>Finalité</h6>
              <p>Objectifs déterminés, explicites et légitimes dès la collecte</p>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-icon">📏</div>
            <div className="principle-content">
              <h6>Proportionnalité</h6>
              <p>Données adéquates, pertinentes et limitées au nécessaire</p>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-icon">✅</div>
            <div className="principle-content">
              <h6>Exactitude</h6>
              <p>Données exactes et tenues à jour, rectification/effacement si inexactes</p>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-icon">⏱️</div>
            <div className="principle-content">
              <h6>Conservation</h6>
              <p>Durée limitée, uniquement le temps nécessaire aux finalités</p>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-icon">🛡️</div>
            <div className="principle-content">
              <h6>Sécurité</h6>
              <p>Mesures techniques et organisationnelles appropriées</p>
            </div>
          </div>
        </div>

        <div className="data-types">
          <h6>📊 Classification des données</h6>
          <div className="data-classification">
            <div className="data-level critical">
              <div className="level-header">🔴 CRITIQUE</div>
              <div className="level-examples">
                • Données de santé<br/>
                • Opinions politiques<br/>
                • Orientation sexuelle<br/>
                • Données biométriques<br/>
                • Casier judiciaire
              </div>
              <div className="level-protection">Protection renforcée requise</div>
            </div>
            
            <div className="data-level sensitive">
              <div className="level-header">🟡 SENSIBLE</div>
              <div className="level-examples">
                • Données financières<br/>
                • Numéro de sécurité sociale<br/>
                • Géolocalisation précise<br/>
                • Communications privées<br/>
                • Habitudes de consommation
              </div>
              <div className="level-protection">Chiffrement recommandé</div>
            </div>
            
            <div className="data-level standard">
              <div className="level-header">🟢 STANDARD</div>
              <div className="level-examples">
                • Nom, prénom<br/>
                • Adresse e-mail<br/>
                • Numéro de téléphone<br/>
                • Adresse postale<br/>
                • Préférences publiques
              </div>
              <div className="level-protection">Protection de base</div>
            </div>
          </div>
        </div>

        <div className="anonymization-techniques">
          <h6>🎭 Techniques d'anonymisation</h6>
          <div className="technique-examples">
            <div className="technique">
              <div className="technique-name">🔢 Pseudonymisation</div>
              <div className="technique-before">marie.dupont@email.com</div>
              <div className="technique-after">user_7a8b9c2d</div>
              <div className="technique-desc">Remplacement par identifiant technique</div>
            </div>
            
            <div className="technique">
              <div className="technique-name">🌫️ Généralisation</div>
              <div className="technique-before">Né le 15/03/1985 à Paris 15e</div>
              <div className="technique-after">30-40 ans, Île-de-France</div>
              <div className="technique-desc">Réduction de la précision</div>
            </div>
            
            <div className="technique">
              <div className="technique-name">❌ Suppression</div>
              <div className="technique-before">Jean Dupont, 0123456789</div>
              <div className="technique-after">████████, ████████</div>
              <div className="technique-desc">Effacement des données sensibles</div>
            </div>
            
            <div className="technique">
              <div className="technique-name">🎲 Bruitage</div>
              <div className="technique-before">Salaire: 45 000€</div>
              <div className="technique-after">Salaire: 43 000€ - 47 000€</div>
              <div className="technique-desc">Ajout de variation aléatoire</div>
            </div>
          </div>
        </div>

        <div className="user-rights">
          <h6>👤 Droits des utilisateurs (RGPD)</h6>
          <div className="rights-list">
            <div className="right-item">
              <span className="right-icon">ℹ️</span>
              <div className="right-content">
                <strong>Droit à l'information</strong>
                <p>Être informé de la collecte et du traitement</p>
              </div>
            </div>
            
            <div className="right-item">
              <span className="right-icon">👁️</span>
              <div className="right-content">
                <strong>Droit d'accès</strong>
                <p>Connaître ses données traitées</p>
              </div>
            </div>
            
            <div className="right-item">
              <span className="right-icon">✏️</span>
              <div className="right-content">
                <strong>Droit de rectification</strong>
                <p>Corriger les données inexactes</p>
              </div>
            </div>
            
            <div className="right-item">
              <span className="right-icon">🗑️</span>
              <div className="right-content">
                <strong>Droit à l'effacement</strong>
                <p>"Droit à l'oubli" sous conditions</p>
              </div>
            </div>
            
            <div className="right-item">
              <span className="right-icon">⏸️</span>
              <div className="right-content">
                <strong>Droit à la limitation</strong>
                <p>Suspendre le traitement temporairement</p>
              </div>
            </div>
            
            <div className="right-item">
              <span className="right-icon">📦</span>
              <div className="right-content">
                <strong>Droit à la portabilité</strong>
                <p>Récupérer ses données dans un format standard</p>
              </div>
            </div>
            
            <div className="right-item">
              <span className="right-icon">⛔</span>
              <div className="right-content">
                <strong>Droit d'opposition</strong>
                <p>S'opposer au traitement pour raisons personnelles</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDiagram = () => {
    switch (type) {
      case 'database-model':
        return renderDatabaseModel();
      case 'sql-query':
        return renderSQLQuery();
      case 'data-formats':
        return renderDataFormats();
      case 'data-processing':
        return renderDataProcessing();
      case 'privacy-data':
        return renderPrivacyData();
      default:
        return <div>Diagramme de données non disponible</div>;
    }
  };

  return (
    <div className="data-diagram-container">
      {title && <h3 className="diagram-title">{title}</h3>}
      {renderDiagram()}
      
      <style jsx>{`
        .data-diagram-container {
          margin: 2rem 0;
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid #e0e0e0;
        }
        
        .diagram-title {
          text-align: center;
          margin-bottom: 1.5rem;
          color: #333;
          font-size: 1.25rem;
        }

        /* Database Model Styles */
        .database-model {
          display: flex;
          gap: 2rem;
        }

        .db-schema {
          flex: 2;
          position: relative;
          min-height: 500px;
        }

        .table {
          position: absolute;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          border: 2px solid #0f62fe;
          min-width: 250px;
        }

        .table.utilisateurs {
          top: 20px;
          left: 20px;
        }

        .table.articles {
          top: 50px;
          left: 400px;
        }

        .table.commentaires {
          top: 280px;
          left: 450px;
        }

        .table-header {
          background: #0f62fe;
          color: white;
          padding: 0.75rem 1rem;
          font-weight: bold;
          text-align: center;
        }

        .table-fields {
          padding: 1rem;
        }

        .field {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem;
          border-bottom: 1px solid #f0f0f0;
          font-size: 0.875rem;
        }

        .field:last-child {
          border-bottom: none;
        }

        .primary-key {
          background: #fff3cd;
          border-left: 4px solid #f1c21b;
        }

        .foreign-key {
          background: #d1ecf1;
          border-left: 4px solid #0f62fe;
        }

        .field-name {
          font-weight: bold;
          min-width: 80px;
          color: #333;
        }

        .field-type {
          color: #0f62fe;
          min-width: 80px;
        }

        .field-constraint {
          background: #e9ecef;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          color: #666;
          font-weight: bold;
        }

        .relations-svg {
          position: absolute;
          top: 0;
          left: 0;
          pointer-events: none;
        }

        .model-explanation {
          flex: 1;
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .model-explanation h5 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .relation-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.75rem;
        }

        .relation-type {
          background: #0f62fe;
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-weight: bold;
          min-width: 40px;
          text-align: center;
        }

        .relation-desc {
          color: #333;
          font-size: 0.875rem;
        }

        .key-legend {
          margin-top: 2rem;
        }

        .key-legend h6 {
          margin-bottom: 1rem;
          color: #333;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .key-indicator {
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: bold;
          min-width: 30px;
          text-align: center;
        }

        .key-indicator.primary {
          background: #f1c21b;
          color: white;
        }

        .key-indicator.foreign {
          background: #0f62fe;
          color: white;
        }

        /* SQL Query Styles */
        .sql-query {
          background: white;
          border-radius: 8px;
          padding: 2rem;
        }

        .query-builder {
          max-width: 100%;
        }

        .query-tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2rem;
          border-bottom: 2px solid #e0e0e0;
        }

        .query-tab {
          background: none;
          border: none;
          padding: 0.75rem 1.5rem;
          cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: all 0.2s ease;
          font-weight: 500;
        }

        .query-tab:hover {
          background: #f8f9fa;
        }

        .query-tab.active {
          border-bottom-color: #0f62fe;
          color: #0f62fe;
          background: #f0f7ff;
        }

        .query-example {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
        }

        .query-title {
          font-size: 1.1rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .sql-code {
          background: #1e1e1e;
          color: #d4d4d4;
          border-radius: 6px;
          padding: 1.5rem;
          margin-bottom: 1rem;
          font-family: 'Fira Code', monospace;
          overflow-x: auto;
        }

        .sql-code pre {
          margin: 0;
          font-size: 0.875rem;
          line-height: 1.5;
        }

        .query-explanation {
          background: white;
          border-radius: 6px;
          padding: 1rem;
          border-left: 4px solid #0f62fe;
        }

        .query-explanation h6 {
          margin-bottom: 0.75rem;
          color: #0f62fe;
        }

        .query-explanation ul {
          list-style-type: none;
          padding: 0;
        }

        .query-explanation li {
          margin-bottom: 0.5rem;
          padding-left: 1rem;
          position: relative;
        }

        .query-explanation li::before {
          content: '▶';
          position: absolute;
          left: 0;
          color: #0f62fe;
        }

        .warning-box {
          background: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 6px;
          padding: 1rem;
          margin-top: 1rem;
          color: #856404;
        }

        /* Data Formats Styles */
        .data-formats {
          background: white;
          border-radius: 8px;
          padding: 2rem;
        }

        .format-selector h5 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .format-buttons {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .format-btn {
          background: white;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          padding: 0.75rem 1.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .format-btn:hover {
          border-color: #0f62fe;
          transform: translateY(-2px);
        }

        .format-btn.active {
          background: #0f62fe;
          color: white;
          border-color: #0f62fe;
        }

        .format-comparison {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
        }

        .format-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .format-header h6 {
          color: #0f62fe;
          margin: 0;
        }

        .format-features {
          display: flex;
          gap: 0.5rem;
        }

        .feature {
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: bold;
        }

        .feature:contains("✅") {
          background: #e6f7e6;
          color: #198038;
        }

        .code-block {
          background: #1e1e1e;
          color: #d4d4d4;
          border-radius: 6px;
          padding: 1.5rem;
          margin: 1rem 0;
          overflow-x: auto;
        }

        .code-block pre {
          margin: 0;
          font-family: 'Fira Code', monospace;
          font-size: 0.875rem;
          line-height: 1.4;
        }

        .format-usage {
          background: white;
          padding: 1rem;
          border-radius: 6px;
          border-left: 4px solid #0f62fe;
          font-size: 0.875rem;
        }

        .format-conversion {
          margin-top: 2rem;
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
        }

        .format-conversion h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .conversion-tool {
          margin-bottom: 1rem;
        }

        .tool-name {
          background: #0f62fe;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 6px 6px 0 0;
          font-weight: bold;
        }

        .tool-code {
          background: #1e1e1e;
          border-radius: 0 0 6px 6px;
          padding: 1rem;
        }

        .tool-code pre {
          margin: 0;
          color: #d4d4d4;
          font-family: 'Fira Code', monospace;
          font-size: 0.875rem;
        }

        /* Data Processing Styles */
        .data-processing {
          background: white;
          border-radius: 8px;
          padding: 2rem;
        }

        .processing-pipeline h5 {
          margin-bottom: 2rem;
          color: #0f62fe;
          text-align: center;
        }

        .pipeline-flow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .pipeline-step {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          border: 2px solid #e0e0e0;
          flex: 1;
          min-width: 250px;
          transition: transform 0.2s ease;
        }

        .pipeline-step:hover {
          transform: translateY(-4px);
        }

        .pipeline-step.extraction {
          border-color: #198038;
        }

        .pipeline-step.transformation {
          border-color: #f1c21b;
        }

        .pipeline-step.loading {
          border-color: #0f62fe;
        }

        .step-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .step-content h6 {
          margin-bottom: 1rem;
          color: #333;
          font-size: 1.1rem;
        }

        .data-sources, .transform-operations, .destinations {
          text-align: left;
        }

        .source, .operation, .destination {
          background: white;
          margin: 0.5rem 0;
          padding: 0.5rem;
          border-radius: 4px;
          font-size: 0.875rem;
          border-left: 3px solid;
        }

        .source {
          border-left-color: #198038;
        }

        .operation {
          border-left-color: #f1c21b;
        }

        .destination {
          border-left-color: #0f62fe;
        }

        .pipeline-arrow {
          font-size: 2rem;
          color: #0f62fe;
          font-weight: bold;
        }

        .etl-example {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .etl-example h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .example-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
        }

        .example-step {
          background: white;
          border-radius: 6px;
          padding: 1rem;
        }

        .step-title {
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #0f62fe;
        }

        .step-description {
          font-size: 0.875rem;
          color: #333;
          line-height: 1.5;
        }

        .tools-ecosystem {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
        }

        .tools-ecosystem h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .tool-categories {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .tool-category {
          background: white;
          border-radius: 6px;
          padding: 1rem;
        }

        .category-title {
          font-weight: bold;
          margin-bottom: 0.75rem;
          color: #333;
        }

        .tools {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tool {
          background: #e3f2fd;
          color: #0f62fe;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        /* Privacy Data Styles */
        .privacy-data {
          background: white;
          border-radius: 8px;
          padding: 2rem;
        }

        .privacy-concepts h5 {
          margin-bottom: 2rem;
          color: #0f62fe;
          text-align: center;
        }

        .gdpr-principles {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .principle-card {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          border-left: 4px solid #0f62fe;
        }

        .principle-icon {
          font-size: 2rem;
        }

        .principle-content h6 {
          margin-bottom: 0.5rem;
          color: #0f62fe;
        }

        .principle-content p {
          margin: 0;
          font-size: 0.875rem;
          color: #666;
          line-height: 1.4;
        }

        .data-types {
          margin-bottom: 3rem;
        }

        .data-types h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .data-classification {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .data-level {
          border-radius: 8px;
          padding: 1.5rem;
          border-left: 6px solid;
        }

        .data-level.critical {
          background: #ffeaea;
          border-left-color: #da1e28;
        }

        .data-level.sensitive {
          background: #fff8e1;
          border-left-color: #f1c21b;
        }

        .data-level.standard {
          background: #e8f5e8;
          border-left-color: #198038;
        }

        .level-header {
          font-weight: bold;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .level-examples {
          font-size: 0.875rem;
          color: #333;
          line-height: 1.5;
          margin-bottom: 1rem;
        }

        .level-protection {
          background: rgba(255,255,255,0.8);
          padding: 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: bold;
          text-align: center;
        }

        .anonymization-techniques {
          margin-bottom: 3rem;
        }

        .anonymization-techniques h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .technique-examples {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
        }

        .technique {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1rem;
          text-align: center;
        }

        .technique-name {
          font-weight: bold;
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .technique-before, .technique-after {
          background: white;
          padding: 0.75rem;
          border-radius: 4px;
          margin: 0.5rem 0;
          font-family: monospace;
          font-size: 0.875rem;
        }

        .technique-before {
          border-left: 4px solid #da1e28;
        }

        .technique-after {
          border-left: 4px solid #198038;
        }

        .technique-desc {
          font-size: 0.75rem;
          color: #666;
          margin-top: 0.5rem;
        }

        .user-rights h6 {
          margin-bottom: 1rem;
          color: #0f62fe;
        }

        .rights-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
        }

        .right-item {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1rem;
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .right-icon {
          font-size: 1.5rem;
        }

        .right-content strong {
          display: block;
          margin-bottom: 0.5rem;
          color: #0f62fe;
        }

        .right-content p {
          margin: 0;
          font-size: 0.875rem;
          color: #666;
        }

        @media (max-width: 768px) {
          .database-model {
            flex-direction: column;
          }
          
          .db-schema {
            min-height: 600px;
          }
          
          .pipeline-flow {
            flex-direction: column;
          }
          
          .pipeline-arrow {
            transform: rotate(90deg);
          }
          
          .gdpr-principles,
          .data-classification,
          .technique-examples,
          .rights-list {
            grid-template-columns: 1fr;
          }
          
          .format-buttons {
            justify-content: center;
          }
          
          .query-tabs {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}