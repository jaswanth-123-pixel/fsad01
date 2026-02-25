import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCreditCard, FiSmartphone, FiTruck, FiCheck, FiLoader } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { cartApi, ordersApi } from '../../services/fakeApi';
import { formatINR } from '../../utils/currency';
import { Loader } from '../../components';
import toast from 'react-hot-toast';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';

const Checkout = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: FiSmartphone, description: 'Pay using UPI ID' },
    { id: 'credit', name: 'Credit Card', icon: FiCreditCard, description: 'Visa, Mastercard, etc.' },
    { id: 'debit', name: 'Debit Card', icon: FiCreditCard, description: 'All bank debit cards' },
    { id: 'cod', name: 'Cash on Delivery', icon: FiTruck, description: 'Pay when delivered' },
  ];

  useEffect(() => {
    loadCart();
  }, [user]);

  const loadCart = async () => {
    if (!user?.id) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      const items = await cartApi.getWithProducts(user.id);
      if (!items || items.length === 0) {
        toast.error('Your cart is empty');
        navigate('/buyer/cart');
        return;
      }
      setCartItems(items);
    } catch (error) {
      console.error('Error loading cart:', error);
      toast.error('Failed to load cart');
      navigate('/buyer/cart');
    } finally {
      setLoading(false);
    }
  };

  const subtotal = (cartItems || []).reduce((sum, item) => {
    const price = item?.product?.priceINR || 0;
    const qty = item?.quantity || 0;
    return sum + price * qty;
  }, 0);

  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  const validatePayment = () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return false;
    }

    if (paymentMethod === 'upi') {
      if (!paymentDetails.upiId || !paymentDetails.upiId.includes('@')) {
        toast.error('Please enter a valid UPI ID (e.g., name@upi)');
        return false;
      }
    }

    if (paymentMethod === 'credit' || paymentMethod === 'debit') {
      if (!paymentDetails.cardNumber || paymentDetails.cardNumber.length < 16) {
        toast.error('Please enter a valid card number');
        return false;
      }
      if (!paymentDetails.cardExpiry || !paymentDetails.cardExpiry.includes('/')) {
        toast.error('Please enter a valid expiry date (MM/YY)');
        return false;
      }
      if (!paymentDetails.cardCvv || paymentDetails.cardCvv.length < 3) {
        toast.error('Please enter a valid CVV');
        return false;
      }
    }

    return true;
  };

  const handlePayment = async () => {
    if (!validatePayment()) return;

    setProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      const order = await ordersApi.create(user.id, paymentMethod, {
        ...(paymentMethod === 'upi' && { upiId: paymentDetails.upiId }),
        ...(paymentMethod !== 'upi' && paymentMethod !== 'cod' && {
          cardLastFour: paymentDetails.cardNumber.slice(-4),
        }),
      });

      toast.success('🎉 Payment Successful! Order placed.');
      navigate('/buyer/orders');
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(error.message || 'Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate('/marketplace')}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Payment Methods */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Method Selection */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Select Payment Method</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 border-2 rounded-xl text-left transition ${
                      paymentMethod === method.id
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <method.icon className={`w-6 h-6 ${
                        paymentMethod === method.id ? 'text-primary-600' : 'text-gray-400'
                      }`} />
                      <div>
                        <p className="font-medium text-gray-800">{method.name}</p>
                        <p className="text-sm text-gray-500">{method.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Details */}
            {paymentMethod && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Payment Details</h2>

                {paymentMethod === 'upi' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Enter UPI ID
                    </label>
                    <input
                      type="text"
                      placeholder="yourname@upi"
                      value={paymentDetails.upiId}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <p className="text-xs text-gray-500 mt-2">Example: 9876543210@paytm, name@oksbi</p>
                  </div>
                )}

                {(paymentMethod === 'credit' || paymentMethod === 'debit') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        value={paymentDetails.cardNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
                          setPaymentDetails({ ...paymentDetails, cardNumber: value });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={paymentDetails.cardExpiry}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '');
                            if (value.length >= 2) {
                              value = value.slice(0, 2) + '/' + value.slice(2);
                            }
                            setPaymentDetails({ ...paymentDetails, cardExpiry: value });
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          CVV
                        </label>
                        <input
                          type="password"
                          placeholder="•••"
                          maxLength={4}
                          value={paymentDetails.cardCvv}
                          onChange={(e) => setPaymentDetails({ ...paymentDetails, cardCvv: e.target.value.replace(/\D/g, '') })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <FiTruck className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-yellow-800">Cash on Delivery</p>
                        <p className="text-sm text-yellow-700 mt-1">
                          Pay in cash when your order is delivered. Please keep exact change ready.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right - Order Summary */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>

              {/* Cart Items */}
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {(cartItems || []).map((item) => (
                  <div key={item?.productId || Math.random()} className="flex items-center space-x-3">
                    <img
                      src={item?.product?.imageUrl || FALLBACK_IMAGE}
                      alt={item?.product?.name || 'Product'}
                      className="w-12 h-12 rounded-lg object-cover"
                      onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {item?.product?.name || 'Unknown Product'}
                      </p>
                      <p className="text-xs text-gray-500">
                        Qty: {item?.quantity || 0} × {formatINR(item?.product?.priceINR || 0)}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-gray-800">
                      {formatINR((item?.product?.priceINR || 0) * (item?.quantity || 0))}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-800">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600' : 'text-gray-800'}>
                    {shipping === 0 ? 'FREE' : formatINR(shipping)}
                  </span>
                </div>
                {subtotal < 500 && (
                  <p className="text-xs text-gray-500">
                    Add {formatINR(500 - subtotal)} more for free shipping
                  </p>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary-600">{formatINR(total)}</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={processing || !paymentMethod}
                className="w-full mt-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {processing ? (
                  <>
                    <FiLoader className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <FiCheck className="w-5 h-5" />
                    <span>Pay {formatINR(total)}</span>
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-3">
                🔒 Secure payment powered by RuralMart
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
