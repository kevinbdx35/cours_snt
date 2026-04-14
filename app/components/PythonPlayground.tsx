import { useEffect, useRef, useState, useMemo } from 'react';
import { EditorView } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { basicSetup } from '@codemirror/basic-setup';
import { Button, Loading, CodeSnippet, Tile } from '@carbon/react';
import { Play, Close, Download } from '@carbon/icons-react';

interface PythonPlaygroundProps {
  initialCode?: string;
  height?: string;
  title?: string;
  description?: string;
}

export function PythonPlayground({ 
  initialCode = '# Écrivez votre code Python ici\nprint("Bonjour le monde !")', 
  height = '400px',
  title = 'Playground Python',
  description
}: PythonPlaygroundProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const editorViewRef = useRef<EditorView | null>(null);
  const [output, setOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [pyodide, setPyodide] = useState<any>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialisation de Pyodide — chargement dynamique du script CDN uniquement ici
  useEffect(() => {
    const initPyodide = async () => {
      try {
        setIsInitializing(true);

        // Injecter le script Pyodide uniquement si ce n'est pas déjà fait
        if (!document.getElementById('pyodide-script')) {
          await new Promise<void>((resolve, reject) => {
            const script = document.createElement('script');
            script.id = 'pyodide-script';
            script.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js';
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Impossible de charger Pyodide'));
            document.head.appendChild(script);
          });
        }

        // @ts-ignore - Pyodide est chargé via CDN
        const pyodideInstance = await window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/',
        });
        
        // Redirection de stdout pour capturer les prints
        pyodideInstance.runPython(`
import sys
from io import StringIO

class StdoutCapture:
    def __init__(self):
        self.contents = []
        
    def write(self, data):
        self.contents.append(data)
        
    def flush(self):
        pass
        
    def get_output(self):
        return ''.join(self.contents)
        
    def clear(self):
        self.contents = []

# Redirection globale de stdout
_stdout_capture = StdoutCapture()
sys.stdout = _stdout_capture
        `);
        
        setPyodide(pyodideInstance);
        setError(null);
      } catch (err) {
        console.error('Erreur lors de l\'initialisation de Pyodide:', err);
        setError('Impossible de charger l\'interpréteur Python. Vérifiez votre connexion internet.');
      } finally {
        setIsInitializing(false);
      }
    };

    initPyodide();
  }, []);

  // Configuration de l'éditeur CodeMirror
  const editorExtensions = useMemo(() => [
    basicSetup,
    python(),
    oneDark,
    EditorView.theme({
      '&': {
        height: height,
      },
      '.cm-editor': {
        fontSize: '14px',
      },
      '.cm-focused': {
        outline: '2px solid #0f62fe',
      }
    })
  ], [height]);

  // Initialisation de l'éditeur
  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      doc: initialCode,
      extensions: editorExtensions
    });

    const view = new EditorView({
      state,
      parent: editorRef.current
    });

    editorViewRef.current = view;

    return () => {
      view.destroy();
    };
  }, [initialCode, editorExtensions]);

  const executeCode = async () => {
    if (!pyodide || !editorViewRef.current) return;

    setIsLoading(true);
    setOutput('');
    setError(null);

    try {
      const code = editorViewRef.current.state.doc.toString();
      
      // Clear previous output
      pyodide.runPython('_stdout_capture.clear()');
      
      // Execute user code
      pyodide.runPython(code);
      
      // Get captured output
      const result = pyodide.runPython('_stdout_capture.get_output()');
      
      setOutput(result || 'Code exécuté avec succès (aucune sortie)');
    } catch (err: any) {
      setError(`Erreur Python: ${err.message}`);
      setOutput('');
    } finally {
      setIsLoading(false);
    }
  };

  const clearOutput = () => {
    setOutput('');
    setError(null);
  };

  const downloadCode = () => {
    if (!editorViewRef.current) return;
    
    const code = editorViewRef.current.state.doc.toString();
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'code.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const resetCode = () => {
    if (!editorViewRef.current) return;
    
    const transaction = editorViewRef.current.state.update({
      changes: {
        from: 0,
        to: editorViewRef.current.state.doc.length,
        insert: initialCode
      }
    });
    
    editorViewRef.current.dispatch(transaction);
    clearOutput();
  };

  if (isInitializing) {
    return (
      <Tile className="python-playground">
        <div className="playground-header">
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '200px' }}>
          <Loading description="Chargement de l'interpréteur Python..." />
        </div>
      </Tile>
    );
  }

  return (
    <div className="python-playground">
      <style jsx>{`
        .python-playground {
          margin: 1rem 0;
          border: 1px solid #393939;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .playground-header {
          background: #262626;
          padding: 1rem;
          border-bottom: 1px solid #393939;
        }
        
        .playground-header h3 {
          margin: 0 0 0.5rem 0;
          color: #f4f4f4;
          font-size: 1.1rem;
        }
        
        .playground-header p {
          margin: 0;
          color: #c6c6c6;
          font-size: 0.875rem;
        }
        
        .playground-controls {
          background: #393939;
          padding: 0.75rem 1rem;
          display: flex;
          gap: 0.5rem;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #525252;
        }
        
        .controls-left {
          display: flex;
          gap: 0.5rem;
        }
        
        .controls-right {
          display: flex;
          gap: 0.5rem;
        }
        
        .editor-container {
          background: #1e1e1e;
        }
        
        .output-container {
          background: #262626;
          border-top: 1px solid #393939;
          max-height: 200px;
          overflow-y: auto;
        }
        
        .output-header {
          background: #393939;
          padding: 0.5rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #525252;
        }
        
        .output-header h4 {
          margin: 0;
          color: #f4f4f4;
          font-size: 0.875rem;
        }
        
        .output-content {
          padding: 1rem;
        }
        
        .output-text {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.875rem;
          color: #f4f4f4;
          white-space: pre-wrap;
          margin: 0;
        }
        
        .error-text {
          color: #ff6b6b;
        }
        
        .no-output {
          color: #8d8d8d;
          font-style: italic;
        }
      `}</style>
      
      <div className="playground-header">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      
      <div className="playground-controls">
        <div className="controls-left">
          <Button
            kind="primary"
            size="sm"
            renderIcon={Play}
            onClick={executeCode}
            disabled={isLoading || !!error}
          >
            {isLoading ? 'Exécution...' : 'Exécuter'}
          </Button>
          
          <Button
            kind="secondary"
            size="sm"
            onClick={resetCode}
            disabled={isLoading}
          >
            Réinitialiser
          </Button>
        </div>
        
        <div className="controls-right">
          <Button
            kind="ghost"
            size="sm"
            renderIcon={Download}
            onClick={downloadCode}
            disabled={isLoading}
          >
            Télécharger
          </Button>
        </div>
      </div>
      
      <div className="editor-container">
        <div ref={editorRef} />
      </div>
      
      <div className="output-container">
        <div className="output-header">
          <h4>Sortie</h4>
          {(output || error) && (
            <Button
              kind="ghost"
              size="sm"
              renderIcon={Close}
              onClick={clearOutput}
            >
              Effacer
            </Button>
          )}
        </div>
        
        <div className="output-content">
          {error ? (
            <pre className="output-text error-text">{error}</pre>
          ) : output ? (
            <pre className="output-text">{output}</pre>
          ) : (
            <p className="output-text no-output">
              Cliquez sur "Exécuter" pour voir la sortie de votre code
            </p>
          )}
        </div>
      </div>
    </div>
  );
}