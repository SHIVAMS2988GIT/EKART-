// server.js
const express = require('express');
const cors = require('cors');
// const mongoose = require('mongoose'); // Uncomment if using MongoDB

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON bodies

/*
// --- Uncomment to connect to MongoDB ---
mongoose.connect('mongodb://localhost:27017/vibecart')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));
*/

// --- Mock Database (if not using a real DB) ---
// We'll use this for products and a simple in-memory cart
const mockProducts = [
  { id: '1', name: 'Vibe T-Shirt', price: 25.99 },
  { id: '2', name: 'Vibe Hoodie', price: 45.00 },
  { id: '3', name: 'Vibe Cap', price: 15.50 },
  { id: '4', name: 'Vibe Stickers', price: 5.00 },
  { id: '5', name: 'Vibe Water Bottle', price: 18.00 },
];
let cartItems = []; // Our in-memory cart

// API Routes
// GET /api/products
app.get('/api/products', (req, res) => {
  res.json(mockProducts);
});

// GET /api/cart
app.get('/api/cart', (req, res) => {
  // Calculate total
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  res.json({ items: cartItems, total: total.toFixed(2) });
});

// POST /api/cart
app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  
  // Find product from mock data
  const product = mockProducts.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  // Check if item is already in cart
  const existingItem = cartItems.find(item => item.id === productId);

  if (existingItem) {
    existingItem.qty += qty;
  } else {
    // Add new item to cart
    cartItems.push({ 
      id: product.id, 
      name: product.name, 
      price: product.price, 
      qty: qty 
    });
  }
  
  // Return the full cart state
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  res.status(201).json({ items: cartItems, total: total.toFixed(2) });
});

// DELETE /api/cart/:id
app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  
  // Filter out the item
  cartItems = cartItems.filter(item => item.id !== id);
  
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  res.json({ items: cartItems, total: total.toFixed(2) });
});

//
// --- START OF FIX ---
//

// POST /api/checkout (FIXED)
app.post('/api/checkout', (req, res) => {
  // We rename the variable from the client to avoid a conflict
  const { cartItems: cartFromClient } = req.body; 
  
  if (!cartFromClient || cartFromClient.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  // Calculate total using the cart from the client
  const total = cartFromClient.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // Create mock receipt
  const receipt = {
    receiptId: `receipt-${Date.now()}`,
    timestamp: new Date().toISOString(),
    items: cartFromClient, // Use the client's cart for the receipt
    total: total.toFixed(2)
  };
  
  // Clear the GLOBAL cartItems array (this is the correct way)
  cartItems = []; 
  
  res.status(200).json(receipt);
});

//
// --- END OF FIX ---
//


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});