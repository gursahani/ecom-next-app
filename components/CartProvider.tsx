"use client"
import React, { createContext, useContext, useState } from 'react';

// Define the type for a Product.
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

// Define the shape of our Cart Context.
interface CartContextType {
  cartItems: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
}

// Create a new context for the shopping cart.
export const CartContext = createContext<CartContextType | undefined>(undefined);

// Define the props for the CartProvider component.
interface CartProviderProps {
  children: React.ReactNode;
}

/**
 * A provider component that manages the cart state and provides it to its children.
 * @param children The React nodes to be wrapped by the provider.
 */
export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  // Function to add a product to the cart.
  const addToCart = (productToAdd: Product) => {
    // Check if the product is already in the cart to avoid duplicates.
    const exists = cartItems.some(item => item.id === productToAdd.id);
    if (!exists) {
      setCartItems((prevItems) => [...prevItems, productToAdd]);
    }
  };

  // Function to remove a product from the cart by its ID.
  const removeFromCart = (productId: number) => {
    setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));
  };

  // The value object to be provided to consumers of this context.
  const value = { cartItems, addToCart, removeFromCart };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

/**
 * A custom hook to consume the cart context.
 * It ensures the hook is used within a CartProvider.
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
