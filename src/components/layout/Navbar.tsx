import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-red-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍔</span>
            <Link to="/" className="text-2xl font-bold">FoodExpress</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-red-200">Home</Link>
            <Link to="/menu" className="hover:text-red-200">Menu</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="hover:text-red-200">🛒 Cart</Link>
                <Link to="/orders" className="hover:text-red-200">📦 Orders</Link>
                <span className="text-sm">Hi, {user?.name}</span>
                <button 
                  onClick={handleLogout}
                  className="bg-white text-red-600 px-4 py-1 rounded hover:bg-red-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-red-200">Login</Link>
                <Link to="/signup" className="bg-white text-red-600 px-4 py-1 rounded hover:bg-red-100">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;