import React, { useState } from 'react';
import axios from 'axios';
import { FileText, Search, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

function App() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleExtract = async () => {
    if (!content.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://localhost:3000/api/documents', { content });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.details || "Error al procesar el documento");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Contract AI</h1>
        <p>Extrae datos inteligentes de cualquier documento legal en segundos</p>
      </header>

      <main className="main-grid">
        {/* Panel Izquierdo: Entrada */}
        <section className="card">
          <div className="form-group">
            <label htmlFor="contract-text">Texto del Contrato</label>
            <textarea
              id="contract-text"
              placeholder="Pega aquí el contenido del contrato..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <button 
            onClick={handleExtract} 
            disabled={loading || !content.trim()}
          >
            {loading ? (
              <>
                <Loader2 className="loading-spinner" />
                Procesando con IA...
              </>
            ) : (
              <>
                <Search size={20} />
                Analizar Contrato
              </>
            )}
          </button>
        </section>

        {/* Panel Derecho: Resultados */}
        <section className="card">
          <div className="result-header">
            <h2>Resultados</h2>
            {result && <span className="status-badge">Procesado</span>}
          </div>

          {!result && !loading && !error && (
            <div className="empty-state">
              <FileText size={48} />
              <p>Esperando análisis...</p>
            </div>
          )}

          {error && (
            <div className="empty-state" style={{ color: 'var(--error)' }}>
              <AlertCircle size={48} />
              <p>{error}</p>
            </div>
          )}

          {result && (
            <div className="data-list">
              <div className="data-item">
                <span className="data-label">Proveedor / Empresa</span>
                <span className="data-value">{result.supplier || 'No detectado'}</span>
              </div>
              <div className="data-item">
                <span className="data-label">Monto</span>
                <span className="data-value">
                  {result.amount ? `${result.amount} ${result.currency || ''}` : 'No detectado'}
                </span>
              </div>
              <div className="data-item">
                <span className="data-label">Fecha de Vencimiento</span>
                <span className="data-value">
                  {result.dueDate ? new Date(result.dueDate).toLocaleDateString() : 'No detectada'}
                </span>
              </div>
              <div className="data-item">
                <span className="data-label">ID de Registro</span>
                <span className="data-value" style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                  #{result.id}
                </span>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
