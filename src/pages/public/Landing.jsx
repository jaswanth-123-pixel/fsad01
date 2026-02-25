import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiArrowRight, FiShoppingBag, FiUsers, FiTruck, FiShield } from 'react-icons/fi';
import { productsApi } from '../../services/fakeApi';
import { ProductCard } from '../../components';

const Landing = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      const products = await productsApi.getAll();
      setFeaturedProducts(products.slice(0, 4));
    };
    loadProducts();
  }, []);

  const features = [
    { icon: FiShoppingBag, title: 'Quality Products', description: 'Handpicked farm-fresh products from rural farmers' },
    { icon: FiUsers, title: 'Support Farmers', description: 'Every purchase supports rural farming communities' },
    { icon: FiTruck, title: 'Fast Delivery', description: 'Quick and reliable delivery to your doorstep' },
    { icon: FiShield, title: '100% Authentic', description: 'Guaranteed authentic and natural products' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Farm Fresh Products,{' '}
                <span className="text-yellow-300">Direct to You</span>
              </h1>
              <p className="mt-6 text-lg text-primary-100">
                Discover authentic value-added agricultural products from rural farmers. 
                From pickles to spices, handmade crafts to organic oils.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/marketplace"
                  className="px-8 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition flex items-center"
                >
                  Shop Now <FiArrowRight className="ml-2" />
                </Link>
                <Link
                  to="/register"
                  className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-700 transition"
                >
                  Get Started
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600"
                alt="Fresh produce"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Why Choose RuralMart?</h2>
            <p className="mt-4 text-gray-600">Experience the best of rural India</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition text-center">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
              <p className="mt-2 text-gray-600">Handpicked just for you</p>
            </div>
            <Link to="/marketplace" className="text-primary-600 font-medium hover:underline flex items-center">
              View All <FiArrowRight className="ml-1" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} showAddToCart={false} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-primary-100 mb-8">
            Join thousands of buyers who shop authentic rural products on RuralMart.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Create Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
