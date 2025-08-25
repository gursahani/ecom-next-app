"use client"
import { CartContext } from "@/components/CartProvider";
import Header from "@/components/Header";
import { useState } from "react";
import ProductList from "@/components/ProductList"
import Cart from "@/components/Cart";



// Define the type for a Product.
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};


/**
 * The main application component.
 * It manages the page state and provides the cart context to its children.
 */
export default function App() {
  // Use 'home' and 'cart' to navigate between different "pages".
  const [currentPage, setCurrentPage] = useState<string>('home');
  // The cart state, an array of product objects, now explicitly typed.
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

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <ProductList />;
      case 'cart':
        return <Cart />;
      default:
        return <ProductList />;
    }
  };

  const contextValue = { cartItems, addToCart, removeFromCart };

  return (
    <div className="font-sans antialiased min-h-screen bg-gray-50 text-gray-800">
      {/* Provide the cart state and functions to all components wrapped by the provider. */}
      <CartContext.Provider value={contextValue}>
        <Header navigateTo={setCurrentPage} />
        <main className="container mx-auto max-w-7xl py-8">
          {renderContent()}
        </main>
      </CartContext.Provider>
    </div>
  );
}