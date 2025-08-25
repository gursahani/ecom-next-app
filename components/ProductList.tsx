"use client"
import React, { useEffect, useState } from 'react';
import { useCart } from './CartProvider';
import ProductCard from './ProductCard';


// Define the type for a Product.
type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
  };

const ProductList: React.FC = () => {
    const { addToCart } = useCart();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
  
    useEffect(() => {
      // Define the async function to fetch products.
      const fetchProducts = async () => {
        try {
          const response = await fetch('https://fakestoreapi.com/products');
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          const data = await response.json();
          // The API returns a different shape, so we'll map it to our Product type.
          const formattedProducts: Product[] = data.map((item: any) => ({
            id: item.id,
            name: item.title,
            price: item.price,
            image: item.image,
          }));
          setProducts(formattedProducts);
        } catch (err: any) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      fetchProducts();
    }, []); // Empty dependency array ensures this runs only once on mount.
  
    if (loading) {
      return (
        <div className="flex items-center justify-center p-6 md:p-10 text-gray-500">
          {/* <Loader className="animate-spin mr-2" /> */}
          <p>Loading products...</p>
        </div>
      );
    }
  
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center p-6 md:p-10 text-red-500">
          {/* <Frown size={48} className="mb-2" /> */}
          <p>Error: {error}</p>
          <p className="mt-2 text-sm text-gray-500">Could not fetch products. Please try again later.</p>
        </div>
      );
    }
  
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6 md:p-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    );
  };

export default ProductList