import { createContext, useContext, useState, useCallback } from 'react';
import {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  placeOrder,
  getOrders,
  updateOrderStatus,
  getReviews,
  addReview,
  productsApi,
} from '../services/fakeApi';

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const categories = productsApi.getCategories();

  // ==================== PRODUCT ACTIONS ====================
  const loadProducts = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      const data = await getProducts(filters);
      setProducts(data);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadProductById = useCallback(async (productId) => {
    return await getProductById(productId);
  }, []);

  const createProduct = useCallback(async (productData) => {
    const newProduct = await addProduct(productData);
    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  }, []);

  const editProduct = useCallback(async (productId, data) => {
    const updated = await updateProduct(productId, data);
    setProducts(prev => prev.map(p => p.id === productId ? updated : p));
    return updated;
  }, []);

  const removeProduct = useCallback(async (productId) => {
    await deleteProduct(productId);
    setProducts(prev => prev.filter(p => p.id !== productId));
  }, []);

  // ==================== CART ACTIONS ====================
  const loadCart = useCallback(async (userId) => {
    if (!userId) return [];
    const cartItems = await getCart(userId);
    
    // Enrich cart items with product details
    const allProducts = await getProducts();
    const enrichedCart = cartItems.map(item => {
      const product = allProducts.find(p => p.id === item.productId);
      return {
        ...item,
        name: product?.name || 'Unknown Product',
        priceINR: product?.priceINR || 0,
        imageUrl: product?.imageUrl || '',
        maxQuantity: product?.quantity || 0,
      };
    }).filter(item => item.priceINR > 0); // Remove items with missing products
    
    setCart(enrichedCart);
    setCartCount(enrichedCart.reduce((sum, item) => sum + item.qty, 0));
    return enrichedCart;
  }, []);

  const addItemToCart = useCallback(async (userId, productId, qty = 1) => {
    await addToCart(userId, productId, qty);
    await loadCart(userId);
  }, [loadCart]);

  const updateCartItemQty = useCallback(async (userId, productId, qty) => {
    await updateCartItem(userId, productId, qty);
    await loadCart(userId);
  }, [loadCart]);

  const removeCartItem = useCallback(async (userId, productId) => {
    await removeFromCart(userId, productId);
    await loadCart(userId);
  }, [loadCart]);

  const emptyCart = useCallback(async (userId) => {
    await clearCart(userId);
    setCart([]);
    setCartCount(0);
  }, []);

  // ==================== ORDER ACTIONS ====================
  const checkout = useCallback(async (userId) => {
    const order = await placeOrder(userId);
    setCart([]);
    setCartCount(0);
    return order;
  }, []);

  const loadOrders = useCallback(async (filters = {}) => {
    return await getOrders(filters);
  }, []);

  const changeOrderStatus = useCallback(async (orderId, status) => {
    return await updateOrderStatus(orderId, status);
  }, []);

  // ==================== REVIEW ACTIONS ====================
  const loadReviews = useCallback(async (productId) => {
    return await getReviews(productId);
  }, []);

  const submitReview = useCallback(async (review) => {
    return await addReview(review);
  }, []);

  const value = {
    // State
    products,
    cart,
    cartCount,
    loading,
    categories,
    
    // Product actions
    loadProducts,
    loadProductById,
    createProduct,
    editProduct,
    removeProduct,
    
    // Cart actions
    loadCart,
    addItemToCart,
    updateCartItemQty,
    removeCartItem,
    emptyCart,
    
    // Order actions
    checkout,
    loadOrders,
    changeOrderStatus,
    
    // Review actions
    loadReviews,
    submitReview,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
