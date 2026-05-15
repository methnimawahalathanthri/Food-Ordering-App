import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-6xl font-bold text-gray-800 mb-6">
          Delicious Food,<br />Delivered Fast
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          Order from your favorite restaurants with just a few clicks
        </p>
        <Link 
          to="/menu"
          className="bg-red-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-red-700 transition"
        >
          Browse Menu
        </Link>
      </div>
    </div>
  );
};

export default Home;