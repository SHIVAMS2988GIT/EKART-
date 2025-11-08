// /src/components/Cart.jsx
import React from 'react';
import { removeFromCart } from '../services/api';

const Cart = ({ cartData, onUpdateCart }) => {
  
  const handleRemove = async (itemId) => {
    try {
      await removeFromCart(itemId);
      // Tell the main App.jsx to refresh the cart
      onUpdateCart();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  // Check if cart is empty
  if (!cartData || !cartData.items || cartData.items.length === 0) {
    return (
      <div>
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  // If cart has items, display them
  return (
    <div>
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cartData.items.map(item => (
          <div key={item.id} className="cart-item">
            <span>{item.name} (Qty: {item.qty})</span>
            <span>${(item.price * item.qty).toFixed(2)}</span>
            <button onClick={() => handleRemove(item.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <h3>Total: ${cartData.total}</h3>
    </div>
  );
};

export default Cart;