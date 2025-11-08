// /src/components/CheckoutForm.jsx
import React, { useState } from 'react';
import { checkout } from '../services/api';
import ReceiptModal from './ReceiptModal'; // We will create this next

const CheckoutForm = ({ cartItems, onCheckoutSuccess, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop page from refreshing
    setError('');

    if (!name || !email) {
      setError('Please fill out all fields.');
      return;
    }

    try {
      const response = await checkout(cartItems);
      // Show the receipt modal
      setReceipt(response.data); 
      // Tell App.jsx to clear the cart and close the form
      onCheckoutSuccess(); 
    } catch (error) {
      console.error("Error during checkout:", error);
      setError('Checkout failed. Please try again.');
    }
  };

  if (receipt) {
    // If we have a receipt, show the modal
    return <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />;
  }

  return (
    <div className="checkout-form">
      <h3>Checkout</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
        </div>
        <div>
          <label>Email:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>
        
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit">Complete Purchase</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
};

export default CheckoutForm;