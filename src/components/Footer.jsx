import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🌾</span>
              <span className="text-xl font-bold text-white">RuralMart</span>
            </Link>
            <p className="text-sm text-gray-400">
              Connecting rural farmers with urban buyers. Fresh, organic, and authentic.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/marketplace" className="hover:text-white">Marketplace</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white cursor-default">Pickles</span></li>
              <li><span className="hover:text-white cursor-default">Oils</span></li>
              <li><span className="hover:text-white cursor-default">Spices</span></li>
              <li><span className="hover:text-white cursor-default">Honey</span></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>support@ruralmart.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Rural Road, Country</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 RuralMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
