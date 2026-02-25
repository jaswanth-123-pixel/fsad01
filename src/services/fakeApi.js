// ============================================
// FAKE API - SIMULATED BACKEND WITH LOCALSTORAGE
// ============================================

const STORAGE_KEYS = {
  USERS: 'ruralmart_users',
  PRODUCTS: 'ruralmart_products',
  CARTS: 'ruralmart_carts',
  ORDERS: 'ruralmart_orders',
  REVIEWS: 'ruralmart_reviews',
  CURRENT_USER: 'ruralmart_current_user',
  INITIALIZED: 'ruralmart_initialized',
};

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';

// ============================================
// DEFAULT DATA
// ============================================

const DEFAULT_USERS = [
  {
    id: 'admin-001',
    name: 'Admin User',
    email: 'admin@ruralmart.com',
    password: 'Admin@123',
    role: 'admin',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'farmer-001',
    name: 'Raju Farmer',
    email: 'raju@farmer.com',
    password: 'Farmer@123',
    role: 'farmer',
    phone: '9876543210',
    address: 'Village Anand, Gujarat',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'farmer-002',
    name: 'Priya Devi',
    email: 'priya@farmer.com',
    password: 'Farmer@123',
    role: 'farmer',
    phone: '9876543211',
    address: 'Village Sonpur, Bihar',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'buyer-001',
    name: 'John Buyer',
    email: 'john@buyer.com',
    password: 'Buyer@123',
    role: 'buyer',
    phone: '9123456780',
    address: '123 Main Street, Mumbai',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
];

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-001',
    name: 'Organic Tomatoes',
    description: 'Fresh organic tomatoes grown without pesticides. Rich in vitamins and perfect for salads and cooking.',
    priceINR: 40,
    quantity: 100,
    category: 'Vegetables',
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1582515073490-dc2e24e8df4f?w=400',
    farmerId: 'farmer-001',
    farmerName: 'Raju Farmer',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-002',
    name: 'Fresh Carrots',
    description: 'Crunchy and sweet carrots freshly harvested. Great for juicing, cooking, or eating raw.',
    priceINR: 35,
    quantity: 80,
    category: 'Vegetables',
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1589927986089-35812388d1f0?w=400',
    farmerId: 'farmer-001',
    farmerName: 'Raju Farmer',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-003',
    name: 'Green Spinach',
    description: 'Nutrient-rich spinach leaves. Packed with iron and vitamins. Perfect for healthy meals.',
    priceINR: 25,
    quantity: 50,
    category: 'Leafy Greens',
    unit: 'bunch',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
    farmerId: 'farmer-002',
    farmerName: 'Priya Devi',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-004',
    name: 'Red Onions',
    description: 'Fresh red onions with strong flavor. Essential ingredient for Indian cooking.',
    priceINR: 30,
    quantity: 120,
    category: 'Vegetables',
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400',
    farmerId: 'farmer-002',
    farmerName: 'Priya Devi',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-005',
    name: 'Fresh Potatoes',
    description: 'Farm fresh potatoes perfect for all your cooking needs. Versatile and delicious.',
    priceINR: 28,
    quantity: 200,
    category: 'Vegetables',
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82abe64d?w=400',
    farmerId: 'farmer-001',
    farmerName: 'Raju Farmer',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-006',
    name: 'Green Capsicum',
    description: 'Crisp green bell peppers. Great for stir-fries, salads, and stuffing.',
    priceINR: 45,
    quantity: 60,
    category: 'Vegetables',
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400',
    farmerId: 'farmer-002',
    farmerName: 'Priya Devi',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
];

const DEFAULT_REVIEWS = [
  {
    id: 'review-001',
    productId: 'prod-001',
    userId: 'buyer-001',
    userName: 'John Buyer',
    rating: 5,
    comment: 'Excellent quality tomatoes! Very fresh and tasty.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'review-002',
    productId: 'prod-002',
    userId: 'buyer-001',
    userName: 'John Buyer',
    rating: 4,
    comment: 'Good carrots, nice and crunchy.',
    createdAt: new Date().toISOString(),
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

const generateId = (prefix = 'id') => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const safeGet = (key, defaultValue = []) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return defaultValue;
  }
};

const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing ${key}:`, error);
    return false;
  }
};

// ============================================
// DATABASE INITIALIZATION
// ============================================

export const initializeDatabase = () => {
  try {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    
    if (!initialized) {
      console.log('🌱 Initializing RuralMart database...');
      
      safeSet(STORAGE_KEYS.USERS, DEFAULT_USERS);
      safeSet(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
      safeSet(STORAGE_KEYS.CARTS, {});
      safeSet(STORAGE_KEYS.ORDERS, []);
      safeSet(STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS);
      
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
      console.log('✅ Database initialized successfully!');
    }
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
};

// Auto-initialize on import
initializeDatabase();

// ============================================
// AUTH API
// ============================================

export const login = async (email, password) => {
  await delay(500);
  
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  
  const users = safeGet(STORAGE_KEYS.USERS, DEFAULT_USERS);
  const user = users.find(u => 
    u.email.toLowerCase() === email.toLowerCase() && 
    u.password === password
  );
  
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  const userWithoutPassword = { ...user };
  delete userWithoutPassword.password;
  
  safeSet(STORAGE_KEYS.CURRENT_USER, userWithoutPassword);
  
  return userWithoutPassword;
};

export const register = async (userData) => {
  await delay(500);
  
  const { name, email, password, role = 'buyer', phone = '', address = '' } = userData;
  
  if (!name || !email || !password) {
    throw new Error('Name, email, and password are required');
  }
  
  const users = safeGet(STORAGE_KEYS.USERS, []);
  
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered');
  }
  
  const newUser = {
    id: generateId('user'),
    name,
    email,
    password,
    role,
    phone,
    address,
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser);
  safeSet(STORAGE_KEYS.USERS, users);
  
  const userWithoutPassword = { ...newUser };
  delete userWithoutPassword.password;
  
  safeSet(STORAGE_KEYS.CURRENT_USER, userWithoutPassword);
  
  return userWithoutPassword;
};

export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

export const getCurrentUser = () => {
  return safeGet(STORAGE_KEYS.CURRENT_USER, null);
};

// ============================================
// USER API
// ============================================

export const getUsers = async () => {
  await delay(300);
  const users = safeGet(STORAGE_KEYS.USERS, []);
  return users.map(u => {
    const { password, ...rest } = u;
    return rest;
  });
};

export const deleteUser = async (userId) => {
  await delay(300);
  const users = safeGet(STORAGE_KEYS.USERS, []);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  if (user.role === 'admin') {
    throw new Error('Cannot delete admin user');
  }
  
  const filteredUsers = users.filter(u => u.id !== userId);
  safeSet(STORAGE_KEYS.USERS, filteredUsers);
  
  return { success: true };
};

// ============================================
// PRODUCT API
// ============================================

export const getProducts = async (filters = {}) => {
  await delay(300);
  let products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  
  if (filters.farmerId) {
    products = products.filter(p => p.farmerId === filters.farmerId);
  }
  
  if (filters.category) {
    products = products.filter(p => p.category === filters.category);
  }
  
  if (filters.search) {
    const search = filters.search.toLowerCase();
    products = products.filter(p => 
      p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search)
    );
  }
  
  return products.map(p => ({
    ...p,
    imageUrl: p.imageUrl || FALLBACK_IMAGE,
  }));
};

export const getProductById = async (productId) => {
  await delay(200);
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  return {
    ...product,
    imageUrl: product.imageUrl || FALLBACK_IMAGE,
  };
};

export const addProduct = async (productData, farmerId, farmerName) => {
  await delay(400);
  
  const { name, description, priceINR, quantity, category, unit = 'kg', imageUrl } = productData;
  
  if (!name || !priceINR || !quantity) {
    throw new Error('Name, price, and quantity are required');
  }
  
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  
  const newProduct = {
    id: generateId('prod'),
    name,
    description: description || '',
    priceINR: Number(priceINR),
    quantity: Number(quantity),
    category: category || 'Vegetables',
    unit,
    imageUrl: imageUrl || FALLBACK_IMAGE,
    farmerId,
    farmerName,
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  
  products.push(newProduct);
  safeSet(STORAGE_KEYS.PRODUCTS, products);
  
  return newProduct;
};

export const updateProduct = async (productId, updates) => {
  await delay(400);
  
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  const index = products.findIndex(p => p.id === productId);
  
  if (index === -1) {
    throw new Error('Product not found');
  }
  
  products[index] = {
    ...products[index],
    ...updates,
    priceINR: updates.priceINR ? Number(updates.priceINR) : products[index].priceINR,
    quantity: updates.quantity !== undefined ? Number(updates.quantity) : products[index].quantity,
    updatedAt: new Date().toISOString(),
  };
  
  safeSet(STORAGE_KEYS.PRODUCTS, products);
  
  return products[index];
};

export const deleteProduct = async (productId) => {
  await delay(300);
  
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  const filteredProducts = products.filter(p => p.id !== productId);
  
  if (filteredProducts.length === products.length) {
    throw new Error('Product not found');
  }
  
  safeSet(STORAGE_KEYS.PRODUCTS, filteredProducts);
  
  return { success: true };
};

export const getCategories = () => {
  return ['Vegetables', 'Fruits', 'Leafy Greens', 'Dairy', 'Grains', 'Spices', 'Other'];
};

// ============================================
// CART API
// ============================================

export const getCart = (userId) => {
  if (!userId) return [];
  const carts = safeGet(STORAGE_KEYS.CARTS, {});
  return carts[userId] || [];
};

export const addToCart = async (userId, productId, quantity = 1) => {
  await delay(200);
  
  if (!userId || !productId) {
    throw new Error('User ID and Product ID are required');
  }
  
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  if (product.quantity < quantity) {
    throw new Error('Not enough stock available');
  }
  
  const carts = safeGet(STORAGE_KEYS.CARTS, {});
  const userCart = carts[userId] || [];
  
  const existingIndex = userCart.findIndex(item => item.productId === productId);
  
  if (existingIndex >= 0) {
    const newQty = userCart[existingIndex].quantity + quantity;
    if (newQty > product.quantity) {
      throw new Error('Cannot add more than available stock');
    }
    userCart[existingIndex].quantity = newQty;
  } else {
    userCart.push({
      productId,
      quantity,
      addedAt: new Date().toISOString(),
    });
  }
  
  carts[userId] = userCart;
  safeSet(STORAGE_KEYS.CARTS, carts);
  
  return userCart;
};

export const updateCartItem = async (userId, productId, quantity) => {
  await delay(200);
  
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  if (quantity > product.quantity) {
    throw new Error('Not enough stock available');
  }
  
  const carts = safeGet(STORAGE_KEYS.CARTS, {});
  const userCart = carts[userId] || [];
  
  const index = userCart.findIndex(item => item.productId === productId);
  
  if (index === -1) {
    throw new Error('Item not in cart');
  }
  
  if (quantity <= 0) {
    userCart.splice(index, 1);
  } else {
    userCart[index].quantity = quantity;
  }
  
  carts[userId] = userCart;
  safeSet(STORAGE_KEYS.CARTS, carts);
  
  return userCart;
};

export const removeFromCart = async (userId, productId) => {
  await delay(200);
  
  const carts = safeGet(STORAGE_KEYS.CARTS, {});
  const userCart = carts[userId] || [];
  
  carts[userId] = userCart.filter(item => item.productId !== productId);
  safeSet(STORAGE_KEYS.CARTS, carts);
  
  return carts[userId];
};

export const clearCart = (userId) => {
  const carts = safeGet(STORAGE_KEYS.CARTS, {});
  carts[userId] = [];
  safeSet(STORAGE_KEYS.CARTS, carts);
};

export const getCartWithProducts = async (userId) => {
  await delay(200);
  
  if (!userId) return [];
  
  const cart = getCart(userId);
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  
  return cart.map(item => {
    const product = products.find(p => p.id === item.productId) || {};
    return {
      ...item,
      product: {
        ...product,
        imageUrl: product.imageUrl || FALLBACK_IMAGE,
      },
    };
  }).filter(item => item.product.id);
};

// ============================================
// ORDER API
// ============================================

export const createOrder = async (userId, paymentMethod, paymentDetails = {}) => {
  await delay(1500); // Simulate payment processing
  
  if (!userId) {
    throw new Error('User ID is required');
  }
  
  const cart = await getCartWithProducts(userId);
  
  if (cart.length === 0) {
    throw new Error('Cart is empty');
  }
  
  const users = safeGet(STORAGE_KEYS.USERS, []);
  const buyer = users.find(u => u.id === userId);
  
  if (!buyer) {
    throw new Error('User not found');
  }
  
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  
  // Calculate total and validate stock
  let totalINR = 0;
  const orderItems = [];
  
  for (const item of cart) {
    const productIndex = products.findIndex(p => p.id === item.productId);
    
    if (productIndex === -1) {
      throw new Error(`Product ${item.product.name} not found`);
    }
    
    if (products[productIndex].quantity < item.quantity) {
      throw new Error(`Not enough stock for ${item.product.name}`);
    }
    
    const itemTotal = item.product.priceINR * item.quantity;
    totalINR += itemTotal;
    
    orderItems.push({
      productId: item.productId,
      productName: item.product.name,
      productImage: item.product.imageUrl,
      farmerId: item.product.farmerId,
      farmerName: item.product.farmerName,
      priceINR: item.product.priceINR,
      quantity: item.quantity,
      totalINR: itemTotal,
    });
    
    // Reduce inventory
    products[productIndex].quantity -= item.quantity;
  }
  
  safeSet(STORAGE_KEYS.PRODUCTS, products);
  
  const order = {
    id: generateId('order'),
    buyerId: userId,
    buyerName: buyer.name,
    buyerEmail: buyer.email,
    buyerPhone: buyer.phone || '',
    buyerAddress: buyer.address || '',
    items: orderItems,
    totalINR,
    status: 'Pending',
    paymentMethod,
    paymentStatus: 'Paid',
    paymentDetails: {
      method: paymentMethod,
      ...paymentDetails,
      paidAt: new Date().toISOString(),
    },
    createdAt: new Date().toISOString(),
  };
  
  const orders = safeGet(STORAGE_KEYS.ORDERS, []);
  orders.unshift(order);
  safeSet(STORAGE_KEYS.ORDERS, orders);
  
  // Clear cart
  clearCart(userId);
  
  return order;
};

export const getOrders = async (filters = {}) => {
  await delay(300);
  
  let orders = safeGet(STORAGE_KEYS.ORDERS, []);
  
  if (filters.buyerId) {
    orders = orders.filter(o => o.buyerId === filters.buyerId);
  }
  
  if (filters.farmerId) {
    orders = orders.filter(o => 
      o.items.some(item => item.farmerId === filters.farmerId)
    );
  }
  
  return orders;
};

export const getOrderById = async (orderId) => {
  await delay(200);
  
  const orders = safeGet(STORAGE_KEYS.ORDERS, []);
  const order = orders.find(o => o.id === orderId);
  
  if (!order) {
    throw new Error('Order not found');
  }
  
  return order;
};

export const updateOrderStatus = async (orderId, status) => {
  await delay(300);
  
  const validStatuses = ['Pending', 'Accepted', 'Rejected', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  
  if (!validStatuses.includes(status)) {
    throw new Error('Invalid status');
  }
  
  const orders = safeGet(STORAGE_KEYS.ORDERS, []);
  const index = orders.findIndex(o => o.id === orderId);
  
  if (index === -1) {
    throw new Error('Order not found');
  }
  
  orders[index].status = status;
  orders[index].updatedAt = new Date().toISOString();
  
  safeSet(STORAGE_KEYS.ORDERS, orders);
  
  return orders[index];
};

// ============================================
// REVIEW API
// ============================================

export const getReviews = async (productId) => {
  await delay(200);
  
  const reviews = safeGet(STORAGE_KEYS.REVIEWS, []);
  return reviews.filter(r => r.productId === productId);
};

export const addReview = async (productId, userId, userName, rating, comment) => {
  await delay(300);
  
  if (!productId || !userId || !rating) {
    throw new Error('Product ID, User ID, and rating are required');
  }
  
  const reviews = safeGet(STORAGE_KEYS.REVIEWS, []);
  
  // Check if user already reviewed
  const existing = reviews.find(r => r.productId === productId && r.userId === userId);
  if (existing) {
    throw new Error('You have already reviewed this product');
  }
  
  const newReview = {
    id: generateId('review'),
    productId,
    userId,
    userName,
    rating: Number(rating),
    comment: comment || '',
    createdAt: new Date().toISOString(),
  };
  
  reviews.push(newReview);
  safeSet(STORAGE_KEYS.REVIEWS, reviews);
  
  return newReview;
};

// ============================================
// DASHBOARD STATS API
// ============================================

export const getAdminStats = async () => {
  await delay(300);
  
  const users = safeGet(STORAGE_KEYS.USERS, []);
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  const orders = safeGet(STORAGE_KEYS.ORDERS, []);
  
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalINR || 0), 0);
  
  return {
    totalUsers: users.length,
    totalFarmers: users.filter(u => u.role === 'farmer').length,
    totalBuyers: users.filter(u => u.role === 'buyer').length,
    totalProducts: products.length,
    totalOrders: orders.length,
    totalRevenue,
    pendingOrders: orders.filter(o => o.status === 'Pending').length,
    recentOrders: orders.slice(0, 5),
  };
};

export const getFarmerStats = async (farmerId) => {
  await delay(300);
  
  const products = safeGet(STORAGE_KEYS.PRODUCTS, []);
  const orders = safeGet(STORAGE_KEYS.ORDERS, []);
  
  const myProducts = products.filter(p => p.farmerId === farmerId);
  const myOrders = orders.filter(o => 
    o.items.some(item => item.farmerId === farmerId)
  );
  
  const totalRevenue = myOrders.reduce((sum, o) => {
    const farmerItems = o.items.filter(item => item.farmerId === farmerId);
    return sum + farmerItems.reduce((s, item) => s + item.totalINR, 0);
  }, 0);
  
  return {
    totalProducts: myProducts.length,
    totalOrders: myOrders.length,
    totalRevenue,
    pendingOrders: myOrders.filter(o => o.status === 'Pending').length,
    lowStockProducts: myProducts.filter(p => p.quantity < 10).length,
  };
};

export const getBuyerStats = async (buyerId) => {
  await delay(300);
  
  const orders = safeGet(STORAGE_KEYS.ORDERS, []);
  const cart = getCart(buyerId);
  
  const myOrders = orders.filter(o => o.buyerId === buyerId);
  const totalSpent = myOrders.reduce((sum, o) => sum + (o.totalINR || 0), 0);
  
  return {
    totalOrders: myOrders.length,
    totalSpent,
    cartItems: cart.length,
    pendingOrders: myOrders.filter(o => o.status === 'Pending').length,
  };
};

// ============================================
// LEGACY API WRAPPERS (for backward compatibility)
// ============================================

export const authApi = {
  login,
  register,
  logout,
  getCurrentUser,
};

export const usersApi = {
  getAll: getUsers,
  delete: deleteUser,
};

export const productsApi = {
  getAll: (filters) => getProducts(filters),
  getById: getProductById,
  create: async (productData) => {
    // Support both old API (productData, farmerId, farmerName) and new API (productData with farmerId inside)
    const farmerId = productData.farmerId;
    const farmerName = productData.farmerName || 'Farmer';
    
    // Get farmer name if not provided
    if (!productData.farmerName && farmerId) {
      const users = safeGet(STORAGE_KEYS.USERS, []);
      const farmer = users.find(u => u.id === farmerId);
      if (farmer) {
        productData.farmerName = farmer.name;
      }
    }
    
    return addProduct(productData, farmerId, productData.farmerName || farmerName);
  },
  update: updateProduct,
  delete: deleteProduct,
  getCategories,
};

export const cartApi = {
  get: getCart,
  add: addToCart,
  update: updateCartItem,
  remove: removeFromCart,
  clear: clearCart,
  getWithProducts: getCartWithProducts,
};

export const ordersApi = {
  create: createOrder,
  getAll: getOrders,
  getById: getOrderById,
  updateStatus: updateOrderStatus,
};

export const reviewsApi = {
  get: getReviews,
  getByProduct: getReviews,
  add: async (reviewData) => {
    const { productId, buyerId, rating, comment } = reviewData;
    // Get buyer name
    const users = safeGet(STORAGE_KEYS.USERS, []);
    const buyer = users.find(u => u.id === buyerId);
    const buyerName = buyer?.name || 'Anonymous';
    return addReview(productId, buyerId, buyerName, rating, comment);
  },
};

export const dashboardApi = {
  getAdminStats,
  getFarmerStats,
  getBuyerStats,
};

export default {
  initializeDatabase,
  authApi,
  usersApi,
  productsApi,
  cartApi,
  ordersApi,
  reviewsApi,
  dashboardApi,
};
