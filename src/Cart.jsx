import { useState, useEffect } from 'react';
import { cartApi } from './api';

function Cart({ showDebug = false }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [debugInfo, setDebugInfo] = useState([]);

  const addDebug = (message, data) => {
    const timestamp = new Date().toLocaleTimeString();
    setDebugInfo(prev => [...prev, { timestamp, message, data }].slice(-5));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      addDebug('GET /api/Cart', 'Lekérés...');
      const data = await cartApi.getAll();
      addDebug('GET /api/Cart', data);
      setCartItems(data);
      setError(null);
    } catch (err) {
      addDebug('ERROR', err.message);
      setError('Hiba a kosár betöltésekor: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const getTotalAmount = () => {
    return cartItems.reduce((sum, item) => sum + item.total, 0);
  };

  if (loading) return <div className="loading">Betöltés...</div>;

  return (
    <div className="section">
      <h2>🛒 Kosár</h2>
      
      {error && <div className="error">{error}</div>}
      
      <button onClick={loadCart} className="btn btn-primary" style={{ marginBottom: '1rem' }}>
        🔄 Frissítés
      </button>
      
      {cartItems.length === 0 ? (
        <p className="empty-message">A kosár üres</p>
      ) : (
        <>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Kosár ID</th>
                  <th>Vásárló</th>
                  <th>Termék</th>
                  <th>Ár</th>
                  <th>Mennyiség</th>
                  <th>Összesen</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.cartItemId}>
                    <td>{item.cartItemId}</td>
                    <td>{item.customerName}</td>
                    <td>{item.productName}</td>
                    <td>{item.price.toFixed(2)} Ft</td>
                    <td>{item.quantity}</td>
                    <td><strong>{item.total.toFixed(2)} Ft</strong></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="total-row">
                  <td colSpan="5" style={{ textAlign: 'right' }}><strong>Végösszeg:</strong></td>
                  <td><strong>{getTotalAmount().toFixed(2)} Ft</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </>
      )}
      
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

export default Cart;
