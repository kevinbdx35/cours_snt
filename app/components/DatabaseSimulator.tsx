import { useState, useRef, useEffect, useCallback } from 'react';
import { Button, Select, SelectItem, TextInput, TextArea, Table, TableHead, TableRow, TableHeader, TableBody, TableCell, Modal } from '@carbon/react';
import { Play, Reset, Add, TrashCan, Search, DataTable, Edit, Save } from '@carbon/icons-react';

interface DatabaseRecord {
  id: number;
  [key: string]: string | number | boolean | null;
}

interface DatabaseTable {
  name: string;
  columns: Array<{
    name: string;
    type: 'text' | 'number' | 'date' | 'boolean';
    required?: boolean;
  }>;
  records: DatabaseRecord[];
}

interface DatabaseSimulatorProps {
  title?: string;
  description?: string;
  initialTables?: DatabaseTable[];
}

const DEFAULT_TABLES: DatabaseTable[] = [
  {
    name: 'eleves',
    columns: [
      { name: 'id', type: 'number', required: true },
      { name: 'nom', type: 'text', required: true },
      { name: 'prenom', type: 'text', required: true },
      { name: 'age', type: 'number' },
      { name: 'classe', type: 'text' }
    ],
    records: [
      { id: 1, nom: 'Dupont', prenom: 'Marie', age: 16, classe: '1ère G' },
      { id: 2, nom: 'Martin', prenom: 'Paul', age: 15, classe: '2nde A' },
      { id: 3, nom: 'Bernard', prenom: 'Sophie', age: 17, classe: 'Term S' },
      { id: 4, nom: 'Petit', prenom: 'Lucas', age: 16, classe: '1ère ES' }
    ]
  },
  {
    name: 'notes',
    columns: [
      { name: 'id', type: 'number', required: true },
      { name: 'eleve_id', type: 'number', required: true },
      { name: 'matiere', type: 'text', required: true },
      { name: 'note', type: 'number' },
      { name: 'date', type: 'date' }
    ],
    records: [
      { id: 1, eleve_id: 1, matiere: 'Mathématiques', note: 15, date: '2024-01-15' },
      { id: 2, eleve_id: 1, matiere: 'Français', note: 17, date: '2024-01-16' },
      { id: 3, eleve_id: 2, matiere: 'Mathématiques', note: 12, date: '2024-01-15' },
      { id: 4, eleve_id: 3, matiere: 'Physique', note: 18, date: '2024-01-17' }
    ]
  }
];

const SQL_EXAMPLES = [
  {
    name: 'Sélectionner tous les élèves',
    query: 'SELECT * FROM eleves;',
    description: 'Affiche tous les enregistrements de la table élèves'
  },
  {
    name: 'Élèves de 1ère',
    query: "SELECT nom, prenom FROM eleves WHERE classe LIKE '1ère%';",
    description: 'Sélectionne les élèves dont la classe commence par "1ère"'
  },
  {
    name: 'Notes supérieures à 15',
    query: 'SELECT * FROM notes WHERE note > 15;',
    description: 'Affiche toutes les notes supérieures à 15'
  },
  {
    name: 'Jointure élèves-notes',
    query: 'SELECT e.nom, e.prenom, n.matiere, n.note FROM eleves e JOIN notes n ON e.id = n.eleve_id;',
    description: 'Joint les tables élèves et notes pour afficher qui a eu quelle note'
  }
];

export function DatabaseSimulator({
  title = 'Simulateur de Base de Données',
  description = 'Explorez les bases de données relationnelles avec des requêtes SQL interactives',
  initialTables = DEFAULT_TABLES
}: DatabaseSimulatorProps) {
  const [tables, setTables] = useState<DatabaseTable[]>(initialTables);
  const [selectedTable, setSelectedTable] = useState(initialTables[0]?.name || '');
  const [sqlQuery, setSqlQuery] = useState('SELECT * FROM eleves;');
  const [queryResult, setQueryResult] = useState<Record<string, string | number | boolean | null>[]>([]);
  const [queryError, setQueryError] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<DatabaseRecord>>({});
  const [editingRecord, setEditingRecord] = useState<DatabaseRecord | null>(null);

  const currentTable = tables.find(t => t.name === selectedTable);

  // Simulation d'exécution SQL basique
  const executeSQL = useCallback(async (query: string) => {
    setIsExecuting(true);
    setQueryError('');
    
    try {
      // Simulation d'un délai réseau
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const normalizedQuery = query.toLowerCase().trim();
      
      if (normalizedQuery.startsWith('select')) {
        // Analyse basique de la requête SELECT
        let result: Record<string, string | number | boolean | null>[] = [];
        
        if (normalizedQuery.includes('from eleves')) {
          const elevesTable = tables.find(t => t.name === 'eleves');
          if (elevesTable) {
            result = [...elevesTable.records];
            
            // Filtrage WHERE basique
            if (normalizedQuery.includes('where')) {
              if (normalizedQuery.includes("classe like '1ère%'")) {
                result = result.filter(r => typeof r.classe === 'string' && r.classe.startsWith('1ère'));
              }
            }
            
            // Sélection de colonnes spécifiques
            if (!normalizedQuery.includes('select *')) {
              if (normalizedQuery.includes('select nom, prenom')) {
                result = result.map(r => ({ nom: r.nom, prenom: r.prenom }));
              }
            }
          }
        } else if (normalizedQuery.includes('from notes')) {
          const notesTable = tables.find(t => t.name === 'notes');
          if (notesTable) {
            result = [...notesTable.records];
            
            // Filtrage WHERE basique
            if (normalizedQuery.includes('where note > 15')) {
              result = result.filter(r => typeof r.note === 'number' && r.note > 15);
            }
          }
        } else if (normalizedQuery.includes('join')) {
          // Jointure basique entre élèves et notes
          const elevesTable = tables.find(t => t.name === 'eleves');
          const notesTable = tables.find(t => t.name === 'notes');
          
          if (elevesTable && notesTable) {
            result = notesTable.records.map(note => {
              const eleve = elevesTable.records.find(e => e.id === note.eleve_id);
              return {
                nom: eleve?.nom || '',
                prenom: eleve?.prenom || '',
                matiere: note.matiere,
                note: note.note
              };
            });
          }
        }
        
        setQueryResult(result);
      } else {
        throw new Error('Seules les requêtes SELECT sont supportées dans cette simulation');
      }
    } catch (error) {
      setQueryError(error instanceof Error ? error.message : 'Erreur lors de l\'exécution de la requête');
      setQueryResult([]);
    } finally {
      setIsExecuting(false);
    }
  }, [tables]);

  const addRecord = () => {
    if (!currentTable) return;
    
    const nextId = Math.max(...currentTable.records.map(r => r.id), 0) + 1;
    const record = { id: nextId, ...newRecord };
    
    setTables(prev => prev.map(table => 
      table.name === selectedTable 
        ? { ...table, records: [...table.records, record as DatabaseRecord] }
        : table
    ));
    
    setNewRecord({});
    setShowAddRecord(false);
  };

  const deleteRecord = (id: number) => {
    setTables(prev => prev.map(table => 
      table.name === selectedTable 
        ? { ...table, records: table.records.filter(r => r.id !== id) }
        : table
    ));
  };

  const updateRecord = () => {
    if (!editingRecord || !currentTable) return;
    
    setTables(prev => prev.map(table => 
      table.name === selectedTable 
        ? { ...table, records: table.records.map(r => r.id === editingRecord.id ? editingRecord : r) }
        : table
    ));
    
    setEditingRecord(null);
  };

  const resetDatabase = () => {
    setTables(DEFAULT_TABLES);
    setSelectedTable(DEFAULT_TABLES[0]?.name || '');
    setSqlQuery('SELECT * FROM eleves;');
    setQueryResult([]);
    setQueryError('');
  };

  return (
    <div className="database-simulator">
      <style jsx>{`
        .database-simulator {
          margin: 1rem 0;
          border: 1px solid #393939;
          border-radius: 8px;
          overflow: hidden;
          background: #262626;
        }
        
        .simulator-header {
          background: #393939;
          padding: 1rem;
          border-bottom: 1px solid #525252;
        }
        
        .simulator-header h3 {
          margin: 0 0 0.5rem 0;
          color: #f4f4f4;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .simulator-header p {
          margin: 0;
          color: #c6c6c6;
          font-size: 0.875rem;
        }
        
        .simulator-content {
          background: #1e1e1e;
          padding: 1rem;
        }
        
        .database-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          height: 600px;
        }
        
        .sql-panel {
          background: #262626;
          border-radius: 8px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
        }
        
        .table-panel {
          background: #262626;
          border-radius: 8px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
        }
        
        .sql-editor {
          flex: 1;
          background: #1e1e1e;
          color: #f8f8f2;
          border: 1px solid #525252;
          border-radius: 4px;
          padding: 1rem;
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
          font-size: 14px;
          line-height: 1.5;
          resize: vertical;
          min-height: 100px;
          margin-bottom: 1rem;
        }
        
        .query-results {
          flex: 1;
          background: #1e1e1e;
          border: 1px solid #525252;
          border-radius: 4px;
          padding: 1rem;
          overflow: auto;
          margin-top: 1rem;
        }
        
        .error-message {
          color: #e74c3c;
          background: #2c1810;
          padding: 0.5rem;
          border-radius: 4px;
          border-left: 4px solid #e74c3c;
          font-family: monospace;
          font-size: 0.875rem;
        }
        
        .success-message {
          color: #2ecc71;
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }
        
        .table-content {
          flex: 1;
          overflow: auto;
        }
        
        .controls-section {
          display: flex;
          gap: 0.5rem;
          align-items: center;
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }
        
        .sql-examples {
          margin-bottom: 1rem;
        }
        
        .example-queries {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        
        .example-query {
          background: #393939;
          border: none;
          color: #f4f4f4;
          padding: 0.5rem;
          border-radius: 4px;
          cursor: pointer;
          text-align: left;
          font-size: 0.875rem;
          transition: background 0.2s;
        }
        
        .example-query:hover {
          background: #525252;
        }
        
        .example-query-title {
          font-weight: bold;
          margin-bottom: 0.25rem;
        }
        
        .example-query-desc {
          font-size: 0.75rem;
          color: #c6c6c6;
        }
        
        .record-form {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          margin-bottom: 1rem;
        }
        
        @media (max-width: 768px) {
          .database-layout {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto;
          }
        }
      `}</style>
      
      <div className="simulator-header">
        <h3>
          <DataTable size={20} />
          {title}
        </h3>
        {description && <p>{description}</p>}
      </div>
      
      <div className="simulator-content">
        <div className="database-layout">
          <div className="sql-panel">
            <h4 style={{ color: '#f4f4f4', marginBottom: '1rem' }}>Console SQL</h4>
            
            <div className="sql-examples">
              <label style={{ color: '#f4f4f4', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'block' }}>
                Exemples de requêtes :
              </label>
              <div className="example-queries">
                {SQL_EXAMPLES.map((example, index) => (
                  <button
                    key={index}
                    className="example-query"
                    onClick={() => setSqlQuery(example.query)}
                  >
                    <div className="example-query-title">{example.name}</div>
                    <div className="example-query-desc">{example.description}</div>
                  </button>
                ))}
              </div>
            </div>
            
            <label style={{ color: '#f4f4f4', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'block' }}>
              Requête SQL :
            </label>
            <textarea
              className="sql-editor"
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              placeholder="Écrivez votre requête SQL ici..."
            />
            
            <div className="controls-section">
              <Button
                kind="primary"
                size="sm"
                renderIcon={Play}
                onClick={() => executeSQL(sqlQuery)}
                disabled={isExecuting}
              >
                {isExecuting ? 'Exécution...' : 'Exécuter'}
              </Button>
              
              <Button
                kind="secondary"
                size="sm"
                renderIcon={Reset}
                onClick={resetDatabase}
              >
                Reset BD
              </Button>
            </div>
            
            <div className="query-results">
              {queryError && (
                <div className="error-message">
                  Erreur : {queryError}
                </div>
              )}
              
              {!queryError && queryResult.length > 0 && (
                <>
                  <div className="success-message">
                    Requête exécutée avec succès - {queryResult.length} résultat(s)
                  </div>
                  <Table size="sm">
                    <TableHead>
                      <TableRow>
                        {Object.keys(queryResult[0]).map((column) => (
                          <TableHeader key={column}>{column}</TableHeader>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {queryResult.map((row, index) => (
                        <TableRow key={index}>
                          {Object.values(row).map((value, cellIndex) => (
                            <TableCell key={cellIndex}>
                              {String(value)}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </>
              )}
              
              {!queryError && queryResult.length === 0 && !isExecuting && (
                <div style={{ color: '#c6c6c6', fontStyle: 'italic' }}>
                  Aucun résultat ou requête non exécutée
                </div>
              )}
            </div>
          </div>
          
          <div className="table-panel">
            <div className="controls-section">
              <Select
                id="db-table-select"
                value={selectedTable}
                onChange={(e) => setSelectedTable(e.target.value)}
                labelText=""
                hideLabel
              >
                {tables.map((table) => (
                  <SelectItem key={table.name} value={table.name} text={table.name} />
                ))}
              </Select>
              
              <Button
                kind="tertiary"
                size="sm"
                renderIcon={Add}
                onClick={() => setShowAddRecord(true)}
              >
                Ajouter
              </Button>
            </div>
            
            {currentTable && (
              <div className="table-content">
                <h4 style={{ color: '#f4f4f4', marginBottom: '1rem' }}>
                  Table: {currentTable.name} ({currentTable.records.length} enregistrements)
                </h4>
                
                <Table size="sm">
                  <TableHead>
                    <TableRow>
                      {currentTable.columns.map((column) => (
                        <TableHeader key={column.name}>
                          {column.name} ({column.type})
                        </TableHeader>
                      ))}
                      <TableHeader>Actions</TableHeader>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {currentTable.records.map((record) => (
                      <TableRow key={record.id}>
                        {currentTable.columns.map((column) => (
                          <TableCell key={column.name}>
                            {editingRecord?.id === record.id ? (
                              <TextInput
                                id={`edit-${record.id}-${column.name}`}
                                value={String(editingRecord[column.name] ?? '')}
                                onChange={(e) => setEditingRecord({
                                  ...editingRecord,
                                  [column.name]: column.type === 'number' ? Number(e.target.value) : e.target.value
                                })}
                                size="sm"
                                hideLabel
                                labelText={column.name}
                              />
                            ) : (
                              String(record[column.name] || '')
                            )}
                          </TableCell>
                        ))}
                        <TableCell>
                          {editingRecord?.id === record.id ? (
                            <>
                              <Button
                                kind="primary"
                                size="sm"
                                renderIcon={Save}
                                onClick={updateRecord}
                                style={{ marginRight: '0.5rem' }}
                              >
                                Sauver
                              </Button>
                              <Button
                                kind="secondary"
                                size="sm"
                                onClick={() => setEditingRecord(null)}
                              >
                                Annuler
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                kind="ghost"
                                size="sm"
                                renderIcon={Edit}
                                onClick={() => setEditingRecord({ ...record })}
                                style={{ marginRight: '0.5rem' }}
                              >
                                Éditer
                              </Button>
                              <Button
                                kind="danger--ghost"
                                size="sm"
                                renderIcon={TrashCan}
                                onClick={() => deleteRecord(record.id)}
                              >
                                Supprimer
                              </Button>
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Modal
        open={showAddRecord}
        onRequestClose={() => setShowAddRecord(false)}
        modalHeading="Ajouter un enregistrement"
        primaryButtonText="Ajouter"
        secondaryButtonText="Annuler"
        onRequestSubmit={addRecord}
      >
        {currentTable && (
          <div className="record-form">
            {currentTable.columns.filter(col => col.name !== 'id').map((column) => (
              <TextInput
                key={column.name}
                id={`new-record-${column.name}`}
                labelText={`${column.name} (${column.type})`}
                value={String(newRecord[column.name] ?? '')}
                onChange={(e) => setNewRecord({
                  ...newRecord,
                  [column.name]: column.type === 'number' ? Number(e.target.value) : e.target.value
                })}
                required={column.required}
              />
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}