// /src/App.jsx
import React, { useState, useEffect } from 'react';
import { getCart } from './services/api';
import './App.css'; 
import ProductList from './components/ProductList'; 
import Cart from './components/Cart'; 

// 1. IMPORT THE CHECKOUT FORM
import CheckoutForm from './components/CheckoutForm';

function App() {
  const [cartData, setCartData] = useState({ items: [], total: 0 });
  const [showCheckout, setShowCheckout] = useState(false); // This will show/hide the form

  const fetchCart = async () => {
    try {
      const response = await getCart();
      setCartData(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // This function will be passed to the CheckoutForm
  const handleCheckoutSuccess = () => {
    fetchCart(); // Refresh cart (will be empty)
    setShowCheckout(false); // Close the form
  };

  return (
    <div className="App">
      <header>
        <h1>Vibe Commerce</h1>
      </header>
      <main>
        
        <ProductList onUpdateCart={fetchCart} /> 

        <hr />
        
        <Cart cartData={cartData} onUpdateCart={fetchCart} />

        <button 
          onClick={() => setShowCheckout(true)} 
          disabled={cartData.items.length === 0}
        >
          Proceed to Checkout
        </button>
        
        {/* 2. REPLACE THE PLACEHOLDER TEXT */}
        {showCheckout && (
          <CheckoutForm 
            cartItems={cartData.items}
            onCheckoutSuccess={handleCheckoutSuccess}
            onCancel={() => setShowCheckout(false)}
          />
        )}

      </main>
    </div>
  );
}

export default App;