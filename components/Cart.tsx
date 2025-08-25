import { ShoppingCart, X } from "lucide-react";
import { useCart } from "./CartProvider";

/**
 * The component that displays the items in the shopping cart.
 */
const Cart: React.FC = () => {
    const { cartItems, removeFromCart } = useCart();
    const total = cartItems.reduce((acc, item) => acc + item.price, 0);
  
    if (cartItems.length === 0) {
      return (
        <div className="p-6 md:p-10 flex flex-col items-center justify-center h-full">
          <ShoppingCart size={64} className="text-gray-400 mb-4" />
          <p className="text-xl text-gray-600 font-medium">Your cart is empty.</p>
        </div>
      );
    }
  
    return (
      <div className="p-6 md:p-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Shopping Cart</h2>
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {cartItems.map((item) => (
              <li key={item.id} className="flex items-center justify-between p-4 sm:p-6">
                <div className="flex items-center">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4 border border-gray-200" />
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">{item.name}</h3>
                    <p className="text-gray-600 mt-1">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-full p-1"
                  aria-label="Remove item"
                >
                  <X size={24} />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex justify-end items-center">
          <h3 className="text-2xl font-bold text-gray-800">Total: ${total.toFixed(2)}</h3>
          <button
            className="ml-4 bg-green-600 text-white py-2 px-6 rounded-lg font-medium transition-colors duration-200 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Checkout
          </button>
        </div>
      </div>
    );
  };

export default Cart;