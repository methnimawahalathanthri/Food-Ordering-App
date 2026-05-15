import { useState, useEffect } from 'react';
import { foodAPI } from '../services/api';
import { FoodItem } from '../types';
import FoodCard from '../components/food/FoodCard';

const Menu = () => {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Pizza', 'Main Course', 'Biryani', 'Fast Food'];

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await foodAPI.getAll();
        setFoods(response.data);
      } catch (error) {
        console.error("Failed to fetch foods", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  const filteredFoods = foods
    .filter(food => 
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === 'All' || food.category === selectedCategory)
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Our Menu</h1>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search food..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-5 py-3 border rounded-xl focus:outline-none focus:border-red-500"
        />
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-5 py-3 border rounded-xl focus:outline-none focus:border-red-500"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-center text-xl">Loading delicious food...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFoods.map(food => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      )}

      {filteredFoods.length === 0 && !loading && (
        <p className="text-center text-xl text-gray-500">No food found 😔</p>
      )}
    </div>
  );
};

export default Menu;