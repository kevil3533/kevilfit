import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // Initialize cart from localStorage so it persists on refresh
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Default to 'L' if it comes from a "Quick Add" without a size
      const itemSize = product.size || 'L'; 
      
      // Create a unique ID combining the product ID and its Size
      const uniqueCartId = `${product.id}-${itemSize}`;

      const existingItem = prevItems.find((item) => item.cartItemId === uniqueCartId);

      if (existingItem) {
        // If exact product AND size exists, just increase quantity
        return prevItems.map((item) =>
          item.cartItemId === uniqueCartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Otherwise, add it as a brand new line item
      return [
        ...prevItems, 
        { ...product, cartItemId: uniqueCartId, size: itemSize, quantity: 1 }
      ];
    });
  };

  const updateQuantity = (cartItemId, change) => {
    setCartItems((prevItems) => 
      prevItems.map((item) => {
        if (item.cartItemId === cartItemId) {
          const newQuantity = item.quantity + change;
          // Prevent going below 1 (they should use the trash icon to remove)
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      })
    );
  };

  const removeItem = (cartItemId) => {
    setCartItems((prevItems) => 
      prevItems.filter((item) => item.cartItemId !== cartItemId)
    );
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};