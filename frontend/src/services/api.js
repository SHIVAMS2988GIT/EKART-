// /src/services/api.js
import axios from 'axios';

// Your backend server URL
const API_URL = 'http://localhost:5000/api'; 

export const getProducts = () => {
  return axios.get(`${API_URL}/products`);
};

export const getCart = () => {
  return axios.get(`${API_URL}/cart`);
};

export const addToCart = (productId, qty) => {
  return axios.post(`${API_URL}/cart`, { productId, qty });
};

export const removeFromCart = (itemId) => {
  return axios.delete(`${API_URL}/cart/${itemId}`);
};

export const checkout = (cartItems) => {
  return axios.post(`${API_URL}/checkout`, { cartItems });
};