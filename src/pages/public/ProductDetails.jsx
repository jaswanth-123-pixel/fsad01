import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiMinus, FiPlus, FiArrowLeft, FiStar, FiUser } from 'react-icons/fi';
import { productsApi, cartApi, reviewsApi } from '../../services/fakeApi';
import { useAuth } from '../../context/AuthContext';
import { Loader } from '../../components';
import { formatINR } from '../../utils/currency';
import toast from 'react-hot-toast';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=300&fit=crop';

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const data = await productsApi.getById(id);
      setProduct(data);
      if (data) {
        const reviewsData = await reviewsApi.getByProduct(id);
        setReviews(reviewsData);
      }
    } catch (error) {
      toast.error('Product not found');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    if (user.role !== 'buyer') {
      toast.error('Only buyers can add items to cart');
      return;
    }
    if (product.quantity < quantity) {
      toast.error('Not enough stock available');
      return;
    }
    try {
      await cartApi.add(user.id, product.id, quantity);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to leave a review');
      return;
    }
    if (user.role !== 'buyer') {
      toast.error('Only buyers can leave reviews');
      return;
    }
    
    setSubmittingReview(true);
    try {
      const newReview = await reviewsApi.add({
        productId: product.id,
        buyerId: user.id,
        rating: reviewForm.rating,
        comment: reviewForm.comment,
      });
      setReviews([{ ...newReview, buyerName: user.name }, ...reviews]);
      setReviewForm({ rating: 5, comment: '' });
      toast.success('Review submitted!');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  if (loading) return <Loader fullScreen />;
  if (!product) return <div className="text-center py-20">Product not found</div>;

  return (
    <div className="py-8 bg-cream-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/marketplace" className="inline-flex items-center text-primary-600 hover:underline mb-6">
          <FiArrowLeft className="mr-2" /> Back to Marketplace
        </Link>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-6 lg:p-8">
            {/* Image */}
            <div>
              <img
                src={product.imageUrl || FALLBACK_IMAGE}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover rounded-xl"
                onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
              />
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <span className="text-sm text-primary-600 font-medium uppercase">{product.category}</span>
                <h1 className="text-3xl font-bold text-gray-800 mt-2">{product.name}</h1>
              </div>

              {reviews.length > 0 && (
                <div className="flex items-center space-x-2">
                  <FiStar className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-gray-600">{averageRating} ({reviews.length} reviews)</span>
                </div>
              )}

              <p className="text-3xl font-bold text-primary-700">{formatINR(product.priceINR)}</p>

              <p className="text-gray-600">{product.description}</p>

              <div className="flex items-center space-x-2">
                {product.quantity > 0 ? (
                  <>
                    <span className="w-3 h-3 bg-green-500 rounded-full" />
                    <span className="text-green-600 font-medium">In Stock ({product.quantity} available)</span>
                  </>
                ) : (
                  <>
                    <span className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-red-600 font-medium">Out of Stock</span>
                  </>
                )}
              </div>

              {product.quantity > 0 && (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100"
                    >
                      <FiMinus />
                    </button>
                    <span className="px-4 font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                      className="p-3 hover:bg-gray-100"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition flex items-center justify-center"
                  >
                    <FiShoppingCart className="mr-2" /> Add to Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm p-6 lg:p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Customer Reviews</h2>

          {/* Review Form */}
          {user && user.role === 'buyer' && (
            <form onSubmit={handleSubmitReview} className="mb-8 pb-8 border-b border-gray-200">
              <h3 className="font-medium text-gray-800 mb-4">Write a Review</h3>
              <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className={`p-2 rounded-lg transition ${
                        reviewForm.rating >= star
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    >
                      <FiStar className={`w-6 h-6 ${reviewForm.rating >= star ? 'fill-current' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-2">Your Review</label>
                <textarea
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  placeholder="Share your experience with this product..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submittingReview}
                className="px-6 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <FiUser className="w-5 h-5 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-800">{review.buyerName}</p>
                        <p className="text-sm text-gray-400">
                          {new Date(review.createdAt).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FiStar
                            key={star}
                            className={`w-4 h-4 ${
                              review.rating >= star
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 mt-2">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
