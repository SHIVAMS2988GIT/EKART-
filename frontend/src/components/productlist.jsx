// /src/components/ProductList.jsx
import React, { useState, useEffect } from 'react';
import { getProducts, addToCart } from '../services/api';

const ProductList = ({ onUpdateCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products on component mount
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data); // Save products in state
      } catch (error)
        {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []); // Empty array means this runs only once on mount

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId, 1); // Add 1 quantity
      
      // Tell the main App.jsx to refresh the cart
      onUpdateCart(); 
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <div>
      <h2>Products</h2>
      <div className="product-grid"> {/* Style this later with CSS */}
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => handleAddToCart(product.id)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;