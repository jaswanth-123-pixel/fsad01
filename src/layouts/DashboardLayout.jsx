import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { FiHome, FiUsers, FiPackage, FiShoppingCart, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const adminMenu = [
    { name: 'Dashboard', path: '/admin', icon: FiHome },
    { name: 'Users', path: '/admin/users', icon: FiUsers },
    { name: 'Products', path: '/admin/products', icon: FiPackage },
    { name: 'Orders', path: '/admin/orders', icon: FiShoppingCart },
  ];

  const farmerMenu = [
    { name: 'Dashboard', path: '/farmer', icon: FiHome },
    { name: 'My Products', path: '/farmer/products', icon: FiPackage },
    { name: 'Orders', path: '/farmer/orders', icon: FiShoppingCart },
  ];

  const buyerMenu = [
    { name: 'Dashboard', path: '/buyer', icon: FiHome },
    { name: 'Browse Products', path: '/marketplace', icon: FiPackage },
    { name: 'My Cart', path: '/buyer/cart', icon: FiShoppingCart },
    { name: 'My Orders', path: '/buyer/orders', icon: FiShoppingCart },
  ];

  const menuItems = user?.role === 'admin' 
    ? adminMenu 
    : user?.role === 'farmer' 
      ? farmerMenu 
      : buyerMenu;

  const isActive = (path) => {
    if (path === '/admin' || path === '/buyer' || path === '/farmer') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-sm px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-xl">🌾</span>
          <span className="font-bold text-primary-700">RuralMart</span>
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
          {sidebarOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white shadow-lg transform transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="h-full flex flex-col">
            <div className="p-6 hidden lg:block">
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl">🌾</span>
                <span className="text-xl font-bold text-primary-700">RuralMart</span>
              </Link>
            </div>

            <div className="px-4 py-2">
              <div className="bg-primary-50 rounded-lg p-3">
                <p className="font-medium text-gray-800">{user?.name}</p>
                <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-lg transition ${
                    isActive(item.path)
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t">
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <FiLogOut className="w-5 h-5 mr-3" />
                Logout
              </button>
            </div>
          </div>
        </aside>

        {/* Overlay */}
        {sidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
