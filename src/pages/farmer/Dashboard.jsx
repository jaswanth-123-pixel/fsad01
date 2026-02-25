import { useState, useEffect } from 'react';
import { FiPackage, FiShoppingCart, FiDollarSign, FiAlertTriangle } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { dashboardApi } from '../../services/fakeApi';
import { formatINR } from '../../utils/currency';
import { Loader } from '../../components';

const FarmerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, [user]);

  const loadStats = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await dashboardApi.getFarmerStats(user.id);
      setStats(data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  const statCards = [
    {
      title: 'Total Products',
      value: stats?.totalProducts || 0,
      icon: FiPackage,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Orders',
      value: stats?.totalOrders || 0,
      icon: FiShoppingCart,
      color: 'bg-green-500',
    },
    {
      title: 'Total Revenue',
      value: formatINR(stats?.totalRevenue || 0),
      icon: FiDollarSign,
      color: 'bg-yellow-500',
    },
    {
      title: 'Low Stock Items',
      value: stats?.lowStock || 0,
      icon: FiAlertTriangle,
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.name}!</h1>
        <p className="text-gray-500">Here's your farming dashboard overview</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} text-white p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-sm text-gray-500">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            href="/farmer/products"
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition"
          >
            <FiPackage className="w-8 h-8 text-primary-600 mb-2" />
            <h3 className="font-medium text-gray-800">Manage Products</h3>
            <p className="text-sm text-gray-500">Add, edit, or remove your products</p>
          </a>
          <a
            href="/farmer/orders"
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition"
          >
            <FiShoppingCart className="w-8 h-8 text-primary-600 mb-2" />
            <h3 className="font-medium text-gray-800">View Orders</h3>
            <p className="text-sm text-gray-500">Manage incoming orders</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
