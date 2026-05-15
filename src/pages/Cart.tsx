import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    alert("🎉 Order placed successfully! (This is a demo)");
    clearCart();
    navigate('/orders');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8">Add some delicious food from the menu!</p>
        <button
          onClick={() => navigate('/menu')}
          className="bg-red-600 text-white px-8 py-3 rounded-xl"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Your Cart</h1>

      <div className="bg-white rounded-2xl shadow p-6">
        {cart.map(item => (
          <div key={item.id} className="flex items-center justify-between py-4 border-b last:border-0">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-red-600 font-medium">₹{item.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-lg">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1">-</button>
                <span className="px-4">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1">+</button>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="mt-8 flex justify-between items-center text-xl font-bold">
          <span>Total:</span>
          <span>₹{getTotalPrice()}</span>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="w-full mt-6 bg-green-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-green-700"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Cart;