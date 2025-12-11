import { useState, useEffect } from 'react';
import { customersApi } from './api';

function Customers({ showDebug = false }) {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '' });
  const [debugInfo, setDebugInfo] = useState([]);

  const addDebug = (message, data) => {
    const timestamp = new Date().toLocaleTimeString();
    setDebugInfo(prev => [...prev, { timestamp, message, data }].slice(-5));
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      addDebug('GET /api/Customers', 'Lekérés...');
      const data = await customersApi.getAll();
      addDebug('GET /api/Customers', data);
      setCustomers(data);
      setError(null);
    } catch (err) {
      addDebug('ERROR', err.message);
      setError('Hiba a vásárlók betöltésekor: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await customersApi.update(editingId, { id: editingId, ...formData });
      } else {
        await customersApi.create(formData);
      }
      setFormData({ name: '' });
      setEditingId(null);
      loadCustomers();
    } catch (err) {
      setError('Hiba a művelet során: ' + err.message);
    }
  };

  const handleEdit = (customer) => {
    setEditingId(customer.id);
    setFormData({ name: customer.name });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Biztosan törölni szeretnéd ezt a vásárlót?')) {
      try {
        await customersApi.delete(id);
        loadCustomers();
      } catch (err) {
        setError('Hiba a törlés során: ' + err.message);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '' });
  };

  if (loading) return <div className="loading">Betöltés...</div>;

  return (
    <div className="section">
      <h2>👥 Vásárlók</h2>
      
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Vásárló neve"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              <th>Műveletek</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>
                  <button onClick={() => handleEdit(customer)} className="btn btn-edit">
                    ✏️
                  </button>
                  <button onClick={() => handleDelete(customer.id)} className="btn btn-delete">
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

export default Customers;
