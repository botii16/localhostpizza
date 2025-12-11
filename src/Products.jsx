import { useState, useEffect } from 'react';
import { productsApi } from './api';

function Products({ showDebug = false }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: 0 });
  const [debugInfo, setDebugInfo] = useState([]);

  const addDebug = (message, data) => {
    const timestamp = new Date().toLocaleTimeString();
    setDebugInfo(prev => [...prev, { timestamp, message, data }].slice(-5));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      addDebug('GET /api/Products', 'Lekérés...');
      const data = await productsApi.getAll();
      addDebug('GET /api/Products', data);
      setProducts(data);
      setError(null);
    } catch (err) {
      addDebug('ERROR', err.message);
      setError('Hiba a termékek betöltésekor: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await productsApi.update(editingId, { id: editingId, ...formData });
      } else {
        await productsApi.create(formData);
      }
      setFormData({ name: '', price: 0 });
      setEditingId(null);
      loadProducts();
    } catch (err) {
      setError('Hiba a művelet során: ' + err.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({ name: product.name, price: product.price });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Biztosan törölni szeretnéd ezt a terméket?')) {
      try {
        await productsApi.delete(id);
        loadProducts();
      } catch (err) {
        setError('Hiba a törlés során: ' + err.message);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '', price: 0 });
  };

  if (loading) return <div className="loading">Betöltés...</div>;

  return (
    <div className="section">
      <h2>🍕 Termékek</h2>
      
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Termék neve"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Ár"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
          step="0.01"
          required
        />
        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            {editingId ? '✏️ Módosítás' : '➕ Hozzáadás'}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              ❌ Mégse
            </button>
          )}
        </div>
      </form>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Név</th>
              <th>Ár</th>
              <th>Műveletek</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.price.toFixed(2)} Ft</td>
                <td>
                  <button onClick={() => handleEdit(product)} className="btn btn-edit">
                    ✏️
                  </button>
                  <button onClick={() => handleDelete(product.id)} className="btn btn-delete">
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {showDebug && debugInfo.length > 0 && (
        <div className="debug-info">
          <h4>API Hívások (utolsó 5):</h4>
          {debugInfo.map((info, idx) => (
            <div key={idx} style={{ marginBottom: '0.75rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
              <div style={{ color: '#666', fontSize: '0.8rem' }}>{info.timestamp}</div>
              <div style={{ color: '#aaa', fontWeight: 'bold' }}>{info.message}</div>
              <pre style={{ marginTop: '0.25rem' }}>{JSON.stringify(info.data, null, 2)}</pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
