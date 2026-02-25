import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiPackage, FiDollarSign } from 'react-icons/fi';
import { dashboardApi } from '../../services/fakeApi';
import { useAuth } from '../../context/AuthContext';
import { Loader } from '../../components';
import { formatINR } from '../../utils/currency';

const BuyerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;
    try {
      const data = await dashboardApi.getBuyerStats(user.id);
      setStats(data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  const statCards = [
    { title: 'Total Orders', value: stats?.totalOrders || 0, icon: FiPackage, color: 'bg-blue-500', link: '/buyer/orders' },
    { title: 'Total Spent', value: formatINR(stats?.totalSpent || 0), icon: FiDollarSign, color: 'bg-green-500', link: '#' },
    { title: 'Cart Items', value: stats?.cartItems || 0, icon: FiShoppingCart, color: 'bg-purple-500', link: '/buyer/cart' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.name}!</h1>
        <p className="text-gray-500">Here's your shopping overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <Link key={index} to={stat.link} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          to="/marketplace"
          className="bg-primary-600 text-white p-6 rounded-xl hover:bg-primary-700 transition"
        >
          <h3 className="font-semibold text-lg">Browse Marketplace</h3>
          <p className="text-primary-100 text-sm mt-1">Discover fresh products from rural farmers</p>
        </Link>
        <Link
          to="/buyer/cart"
          className="bg-white border-2 border-primary-600 text-primary-600 p-6 rounded-xl hover:bg-primary-50 transition"
        >
          <h3 className="font-semibold text-lg">View Cart</h3>
          <p className="text-gray-500 text-sm mt-1">Check out items in your shopping cart</p>
        </Link>
      </div>

      {/* Info Cards */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Getting Started</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <span className="text-2xl mb-2 block">🛒</span>
            <h3 className="font-medium text-gray-800">Browse Products</h3>
            <p className="text-sm text-gray-500">Explore fresh, organic products from rural farmers</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <span className="text-2xl mb-2 block">📦</span>
            <h3 className="font-medium text-gray-800">Place Orders</h3>
            <p className="text-sm text-gray-500">Add items to cart and checkout securely</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <span className="text-2xl mb-2 block">⭐</span>
            <h3 className="font-medium text-gray-800">Leave Reviews</h3>
            <p className="text-sm text-gray-500">Share your experience with other buyers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
