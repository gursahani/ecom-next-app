import React from 'react';

// Define the type for a Product. This type is also needed here for component props.
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

// Define the props for the ProductCard component.
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

/**
 * A reusable component for a single product card.
 * @param product The product object to display.
 * @param onAddToCart The function to call when the "Add to Cart" button is clicked.
 */
const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md mb-4 border border-gray-200"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = "https://placehold.co/400x300/F0F9FF/0C4A6E?text=Image+Error";
        }}
      />
      <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
      <p className="text-gray-600 mt-1">${product.price.toFixed(2)}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
