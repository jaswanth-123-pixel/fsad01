import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { getCart } from '../services/fakeApi';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateCartCount = () => {
      if (user?.id && user?.role === 'buyer') {
        const cart = getCart(user.id);
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        setCartCount(count);
      } else {
        setCartCount(0);
      }
    };
    
    updateCartCount();
    const interval = setInterval(updateCartCount, 500);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin';
    if (user?.role === 'farmer') return '/farmer';
    if (user?.role === 'buyer') return '/buyer';
    return '/';
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">🌾</span>
              <span className="text-xl font-bold text-primary-700">RuralMart</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-primary-600">Home</Link>
            <Link to="/marketplace" className="text-gray-600 hover:text-primary-600">Marketplace</Link>
            
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="text-gray-600 hover:text-primary-600">
                  Dashboard
                </Link>
                {user?.role === 'buyer' && (
                  <Link to="/buyer/cart" className="relative text-gray-600 hover:text-primary-600">
                    <FiShoppingCart className="w-5 h-5" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                )}
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-500">{user?.name}</span>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-600 hover:text-red-600"
                  >
                    <FiLogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-gray-600 hover:text-primary-600">Login</Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
              {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link to="/" className="block text-gray-600 hover:text-primary-600">Home</Link>
            <Link to="/marketplace" className="block text-gray-600 hover:text-primary-600">Marketplace</Link>
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="block text-gray-600 hover:text-primary-600">Dashboard</Link>
                <button onClick={handleLogout} className="block text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-gray-600 hover:text-primary-600">Login</Link>
                <Link to="/register" className="block text-primary-600">Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
