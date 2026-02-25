import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import { formatINR } from '../utils/currency';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';

const ProductCard = ({ product, onAddToCart, showAddToCart = true }) => {
  // Safety check for null/undefined product
  if (!product) {
    return null;
  }

  const isOutOfStock = (product.quantity || 0) <= 0;
  const productName = product.name || 'Unknown Product';
  const productImage = product.imageUrl || FALLBACK_IMAGE;
  const productCategory = product.category || 'Other';
  const productDescription = product.description || '';
  const productPrice = product.priceINR || 0;
  const productQuantity = product.quantity || 0;
  const productId = product.id || '';

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${productId}`}>
        <div className="relative">
          <img
            src={productImage}
            alt={productName}
            className="w-full h-48 object-cover"
            onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
          />
          <span className="absolute top-2 left-2 bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full">
            {productCategory}
          </span>
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/product/${productId}`}>
          <h3 className="font-semibold text-gray-800 hover:text-primary-600 line-clamp-1">
            {productName}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {productDescription || 'No description available'}
        </p>
        
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-primary-600">
            {formatINR(productPrice)}
          </span>
          
          {showAddToCart && onAddToCart && !isOutOfStock && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart(product);
              }}
              className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
            >
              <FiShoppingCart className="w-4 h-4" />
            </button>
          )}
        </div>
        
        {!isOutOfStock && productQuantity > 0 && (
          <p className="text-xs text-gray-400 mt-2">
            {productQuantity} in stock
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
