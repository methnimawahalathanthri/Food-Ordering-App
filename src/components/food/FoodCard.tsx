import { useContext } from 'react';
import { CartContext } from '../../contexts/CartContext';
import { FoodItem } from '../../types';

interface Props {
  food: FoodItem;
}

const FoodCard = ({ food }: Props) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">
      <img 
        src={food.image} 
        alt={food.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-lg">{food.name}</h3>
          <span className="text-red-600 font-bold">₹{food.price}</span>
        </div>
        
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{food.description}</p>
        
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-1">
            ⭐ <span>{food.rating}</span>
          </div>
          <button
            onClick={() => addToCart(food)}
            className="bg-red-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-red-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;