import { useState } from 'react'
import './App.css'
import Products from './Products'
import Customers from './Customers'
import Cart from './Cart'

function App() {
  const [activeTab, setActiveTab] = useState('products')
  const [showDebug, setShowDebug] = useState(true)

  return (
    <div className="app">
      <header className="header">
        <h1>Pizza - Admin Panel</h1>
        <p>API Management System</p>
        <button 
          onClick={() => setShowDebug(!showDebug)} 
          className="btn"
          style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}
        >
          {showDebug ? 'Elrejt' : 'Mutasd'} API hívások
        </button>
      </header>

      <nav className="tabs">
        <button
          className={`tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          🍕 Termékek
        </button>
        <button
          className={`tab ${activeTab === 'customers' ? 'active' : ''}`}
          onClick={() => setActiveTab('customers')}
        >
          👥 Vásárlók
        </button>
        <button
          className={`tab ${activeTab === 'cart' ? 'active' : ''}`}
          onClick={() => setActiveTab('cart')}
        >
          🛒 Kosár
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'products' && <Products showDebug={showDebug} />}
        {activeTab === 'customers' && <Customers showDebug={showDebug} />}
        {activeTab === 'cart' && <Cart showDebug={showDebug} />}
      </main>
    </div>
  )
}

export default App
