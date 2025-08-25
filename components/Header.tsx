import { useCart } from "./CartProvider";
import { ShoppingCart } from "lucide-react";


// Define the props for the Header component.
interface HeaderProps {
    navigateTo: (page: string) => void;
  }
  
/**
 * The application's header with navigation and cart summary.
 */
const Header: React.FC<HeaderProps> = ({ navigateTo }) => {
    const { cartItems } = useCart();
    const cartCount = cartItems.length;
  
    return (
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1
            onClick={() => navigateTo('home')}
            className="text-2xl font-bold text-gray-800 cursor-pointer transition-colors hover:text-blue-600"
          >
            E-commerce App
          </h1>
          <button
            onClick={() => navigateTo('cart')}
            className="relative bg-gray-100 p-2 rounded-full text-gray-600 hover:bg-gray-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="View shopping cart"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>
    );
};
  

export default Header;