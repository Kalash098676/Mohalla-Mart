const API_BASE = 'http://localhost:5000/api';

function getAuthHeader() {
  const token = localStorage.getItem('mm_jwt_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...options.headers,
  };

  try {
    const res = await fetch(url, { ...options, headers });
    const data = await res.json();
    return data;
  } catch (error) {
    console.warn(`API call failed for ${endpoint}, using fallback context.`, error.message);
    return { success: false, message: error.message };
  }
}

export const api = {
  // Auth
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getProfile: () => request('/auth/profile'),

  // Stores
  getStores: () => request('/stores'),
  getStoreById: (id) => request(`/stores/${id}`),
  createStore: (storeData) => request('/stores', { method: 'POST', body: JSON.stringify(storeData) }),
  updateStore: (id, storeData) => request(`/stores/${id}`, { method: 'PUT', body: JSON.stringify(storeData) }),
  deleteStore: (id) => request(`/stores/${id}`, { method: 'DELETE' }),

  // Bookings
  getBookings: () => request('/bookings'),
  getBookingById: (id) => request(`/bookings/${id}`),
  createBooking: (bookingData) => request('/bookings', { method: 'POST', body: JSON.stringify(bookingData) }),
  updateBooking: (id, bookingData) => request(`/bookings/${id}`, { method: 'PUT', body: JSON.stringify(bookingData) }),
  cancelBooking: (id) => request(`/bookings/${id}`, { method: 'DELETE' }),

  // Orders
  getOrders: () => request('/orders'),
  getOrderById: (id) => request(`/orders/${id}`),
  placeOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  updateOrder: (id, orderData) => request(`/orders/${id}`, { method: 'PUT', body: JSON.stringify(orderData) }),
  deleteOrder: (id) => request(`/orders/${id}`, { method: 'DELETE' }),

  // Activities & Dashboard
  getActivities: () => request('/activities'),
  getDashboardStats: () => request('/dashboard/stats'),
};
