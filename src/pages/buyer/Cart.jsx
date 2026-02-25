import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { cartApi, getProducts } from '../../services/fakeApi';
import { useAuth } from '../../context/AuthContext';
import { Loader } from '../../components';
import { formatINR } from '../../utils/currency';
import toast from 'react-hot-toast';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';

const Cart = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadCart();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadCart = async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      const cartItems = cartApi.get(user.id) || [];
      const allProducts = await getProducts();
      
      const enrichedCart = (cartItems || []).map(item => {
        const product = (allProducts || []).find(p => p.id === item.productId);
        if (!product) return null;
        return {
          productId: item.productId,
          quantity: item.quantity || 1,
          name: product.name || 'Unknown Product',
          priceINR: product.priceINR || 0,
          imageUrl: product.imageUrl || FALLBACK_IMAGE,
          maxQuantity: product.quantity || 0,
        };
      }).filter(Boolean);
      
      setCart(enrichedCart);
    } catch (error) {
      console.error('Error loading cart:', error);
      toast.error('Failed to load cart');
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, newQty) => {
    if (newQty < 1) return;
    
    const item = cart.find(i => i.productId === productId);
    if (!item) return;
    
    if (newQty > item.maxQuantity) {
      toast.error(`Only ${item.maxQuantity} items available`);
      return;
    }
    
    try {
      await cartApi.update(user.id, productId, newQty);
      setCart(cart.map(cartItem => 
        cartItem.productId === productId 
          ? { ...cartItem, quantity: newQty } 
          : cartItem
      ));
    } catch (error) {
      toast.error(error.message || 'Failed to update quantity');
    }
  };

  const handleRemove = async (productId) => {
    try {
      await cartApi.remove(user.id, productId);
      setCart(cart.filter(item => item.productId !== productId));
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error(error.message || 'Failed to remove item');
    }
  };

  const handleProceedToCheckout = () => {
    if (!cart || cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/buyer/checkout');
  };

  const subtotal = (cart || []).reduce((sum, item) => {
    return sum + ((item?.priceINR || 0) * (item?.quantity || 0));
  }, 0);

  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (loading) return <Loader fullScreen />;

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Please login to view your cart</p>
          <Link
            to="/login"
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
        <p className="text-gray-500">{cart.length} item(s) in your cart</p>
      </div>

      {!cart || cart.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <FiShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
          <Link
            to="/marketplace"
            className="inline-block px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div 
                key={item.productId} 
                className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row items-center gap-4"
              >
                <img
                  src={item.imageUrl || FALLBACK_IMAGE}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                  onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                />
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-primary-600 font-medium">{formatINR(item.priceINR)}</p>
                  {item.maxQuantity > 0 && item.maxQuantity < 10 && (
                    <p className="text-xs text-orange-600">Only {item.maxQuantity} left</p>
                  )}
                </div>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                    className="p-2 hover:bg-gray-100 transition"
                    disabled={(item.quantity || 0) <= 1}
                  >
                    <FiMinus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-medium min-w-[40px] text-center">
                    {item.quantity || 0}
                  </span>
                  <button
                    onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                    className="p-2 hover:bg-gray-100 transition"
                    disabled={(item.quantity || 0) >= item.maxQuantity}
                  >
                    <FiPlus className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-semibold text-gray-800 w-24 text-right">
                  {formatINR((item.priceINR || 0) * (item.quantity || 0))}
                </p>
                <button
                  onClick={() => handleRemove(item.productId)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                  title="Remove item"
                >
                  <FiTrash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                    {shipping === 0 ? 'FREE' : formatINR(shipping)}
                  </span>
                </div>
                {subtotal > 0 && subtotal < 500 && (
                  <p className="text-xs text-green-600 bg-green-50 p-2 rounded">
                    🎉 Add {formatINR(500 - subtotal)} more for FREE shipping!
                  </p>
                )}
                <hr className="my-3" />
                <div className="flex justify-between font-semibold text-lg text-gray-800">
                  <span>Total</span>
                  <span className="text-primary-600">{formatINR(total)}</span>
                </div>
              </div>
              <button
                onClick={handleProceedToCheckout}
                className="w-full mt-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <FiArrowRight className="w-5 h-5" />
              </button>
              <Link
                to="/marketplace"
                className="block text-center mt-3 text-primary-600 hover:underline text-sm"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
