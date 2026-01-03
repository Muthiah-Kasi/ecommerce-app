import React, { useState, useEffect } from 'react';
import {
  X,
  Menu,
  CreditCard,
  Settings,
  LayoutDashboard,
  LogOut,
  Edit,
  Trash2,
  Plus
} from 'lucide-react';

// API Base URL - Update this to your backend URL
const API_URL = 'http://localhost:5000/api';

// Simple Admin App
export default function AdminDashboard({ onExit }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Sidebar open/close
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Overlay for orders/products/users opened from dashboard cards
  const [overlayPage, setOverlayPage] = useState(null);

  // Open sidebar by default on desktop, closed on mobile
  useEffect(() => {
    if (window.innerWidth >= 640) {
      setSidebarOpen(true);
    }
  }, []);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} onExit={onExit} />;
  }

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
  };

  const closeOverlay = () => setOverlayPage(null);

  return (
    <div className="min-h-screen flex bg-gray-100 overflow-hidden">
      {/* Mobile backdrop when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-20 sm:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={() => {
          setIsLoggedIn(false);
          // Optional: also exit to store on logout?
          // For now just logout stays in Admin view (Login screen)
        }}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <TopNavbar onMenuClick={() => setSidebarOpen((prev) => !prev)} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {currentPage === 'dashboard' && (
            <Dashboard onOpenOverlay={setOverlayPage} />
          )}
          {currentPage === 'payments' && <Payments />}
          {currentPage === 'settings' && <SettingsPage />}
        </main>
      </div>

      {/* Full-screen overlays opened from Dashboard cards */}
      {overlayPage && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white w-[95%] max-w-5xl max-h-[90vh] rounded-lg shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h2 className="text-lg sm:text-xl font-semibold capitalize">
                {overlayPage}
              </h2>
              <button
                onClick={closeOverlay}
                className="p-2 rounded hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {overlayPage === 'orders' && <Orders isEmbedded />}
              {overlayPage === 'products' && <Products isEmbedded />}
              {overlayPage === 'users' && <UsersList isEmbedded />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===================== Login Component ===================== */

function Login({ onLogin, onExit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple authentication - in production, verify with backend
    if (email === 'admin@shop.com' && password === 'admin123') {
      onLogin();
    } else {
      setError('Invalid credentials. Use admin@shop.com / admin123');
    }
  };

  return (
    <>
      {/* Animated multicolor background */}
      <style>{`
        .animated-gradient-bg {
          background:
            radial-gradient(circle at top left, rgba(255, 200, 200, 0.7), transparent 60%),
            radial-gradient(circle at top right, rgba(200, 220, 255, 0.7), transparent 60%),
            radial-gradient(circle at bottom, rgba(200, 255, 230, 0.8), transparent 60%);
          background-color: #f7f7ff;
          background-size: 200% 200%;
          animation: floatGradient 12s ease-in-out infinite alternate;
        }

        @keyframes floatGradient {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 100%; }
        }
      `}</style>

      <div className="min-h-screen animated-gradient-bg flex items-center justify-center px-4">
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Admin Login
          </h1>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/70"
                placeholder="admin@shop.com"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/70"
                placeholder="admin123"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Login
            </button>
          </form>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Demo: admin@shop.com / admin123
          </p>
          <div className="mt-6 border-t pt-4 text-center">
            <button
              // onExit prop should be passed down to Login
              onClick={() => window.location.reload()} // For now, simple reload helps, but ideally we pass a prop
              // Actually we need to pass a prop from AdminDashboard -> Login
              className="text-blue-500 hover:text-blue-700 font-semibold"
            >
              &larr; Back to Store
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ===================== Sidebar ===================== */

function Sidebar({ isOpen, currentPage, onNavigate, onLogout }) {
  // Removed Users & Products from menu
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'payments', icon: CreditCard, label: 'Payments' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  if (!isOpen) return null;

  return (
    <div
      className="
        w-64 bg-gray-900 text-white flex flex-col
        fixed inset-y-0 left-0 z-30
        sm:static
      "
    >
      <div className="p-4 text-2xl font-bold border-b border-gray-700">
        Admin Panel
      </div>
      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg mb-2 transition ${currentPage === item.id
              ? 'bg-blue-600 text-white'
              : 'hover:bg-gray-800'
              }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <button
        onClick={onLogout}
        className="flex items-center gap-3 p-4 hover:bg-gray-800 border-t border-gray-700 text-red-400"
      >
        <LogOut size={20} />
        <span>Logout (Exit)</span>
      </button>
    </div>
  );
}

/* ===================== Top Navbar ===================== */

function TopNavbar({ onMenuClick }) {
  return (
    <div className="bg-white shadow-md p-3 sm:p-4 flex items-center justify-between">
      {/* Hamburger always visible */}
      <button
        onClick={onMenuClick}
        className="p-2 hover:bg-gray-100 rounded"
      >
        <Menu size={24} />
      </button>
      <h2 className="text-lg sm:text-xl font-semibold mx-auto sm:mx-0">
        E-commerce Admin
      </h2>
      <div className="w-10" />
    </div>
  );
}

/* ===================== Dashboard ===================== */

function Dashboard({ onOpenOverlay }) {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalProducts: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Fallback to mock data if backend is not available
      setStats({
        totalRevenue: 45000,
        totalOrders: 156,
        totalUsers: 89,
        totalProducts: 24
      });
    }
  };

  const statCards = [
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      color: 'bg-green-500'
    },
    {
      id: 'orders',
      label: 'Total Orders',
      value: stats.totalOrders,
      color: 'bg-blue-500',
      onClick: () => onOpenOverlay && onOpenOverlay('orders')
    },
    {
      id: 'users',
      label: 'Total Users',
      value: stats.totalUsers,
      color: 'bg-purple-500',
      onClick: () => onOpenOverlay && onOpenOverlay('users')
    },
    {
      id: 'products',
      label: 'Total Products',
      value: stats.totalProducts,
      color: 'bg-orange-500',
      onClick: () => onOpenOverlay && onOpenOverlay('products')
    }
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
        Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((stat) => {
          const clickable = !!stat.onClick;
          return (
            <button
              key={stat.id}
              type="button"
              onClick={stat.onClick}
              className={`bg-white p-4 sm:p-6 rounded-lg shadow-md text-left ${clickable
                ? 'cursor-pointer hover:shadow-lg transform hover:-translate-y-0.5 transition'
                : ''
                }`}
            >
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 ${stat.color} rounded-lg mb-3 sm:mb-4 flex items-center justify-center text-white text-xl sm:text-2xl font-bold`}
              >
                {stat.value.toString().charAt(0)}
              </div>
              <p className="text-gray-500 text-xs sm:text-sm">{stat.label}</p>
              <p className="text-xl sm:text-2xl font-bold break-all">
                {stat.value}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ===================== Products (CRUD) ===================== */

function Products({ isEmbedded = false }) {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const deleteProduct = async (id) => {
    const shouldDelete = window.confirm('Delete this product?');
    if (!shouldDelete) return;

    try {
      await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchProducts();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold">Products</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {showForm && (
        <ProductForm product={editingProduct} onClose={handleFormClose} />
      )}

      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-6 py-4 text-sm">{product.id}</td>
                <td className="px-6 py-4 text-sm font-medium">
                  {product.name}
                </td>
                <td className="px-6 py-4 text-sm">${product.price}</td>
                <td className="px-6 py-4 text-sm">{product.stock}</td>
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-blue-600 hover:text-blue-800 mr-4"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-4 text-sm text-center text-gray-500"
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===================== Product Form ===================== */

function ProductForm({ product, onClose }) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    price: product?.price || '',
    stock: product?.stock || '',
    description: product?.description || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = product
        ? `${API_URL}/products/${product.id}`
        : `${API_URL}/products`;
      const method = product ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">
            {product ? 'Edit Product' : 'Add Product'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Product Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Price</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Stock</label>
            <input
              type="number"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
            >
              {product ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===================== Orders ===================== */

function Orders({ isEmbedded = false }) {
  const orders = [
    {
      id: 1,
      customer: 'Sreya',
      total: 250,
      status: 'Delivered',
      date: '2025-01-15'
    },
    {
      id: 2,
      customer: 'Muthu',
      total: 180,
      status: 'Pending',
      date: '2025-01-18'
    },
    {
      id: 3,
      customer: 'Jin',
      total: 420,
      status: 'Shipped',
      date: '2025-01-20'
    }
  ];

  return (
    <div>
      {!isEmbedded && (
        <h1 className="text-3xl font-bold mb-6">Orders</h1>
      )}
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-6 py-4 text-sm">#{order.id}</td>
                <td className="px-6 py-4 text-sm">{order.customer}</td>
                <td className="px-6 py-4 text-sm">${order.total}</td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${order.status === 'Delivered'
                      ? 'bg-green-100 text-green-800'
                      : order.status === 'Shipped'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                      }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===================== Users List ===================== */

function UsersList({ isEmbedded = false }) {
  const users = [
    {
      id: 1,
      name: 'Sreya',
      email: 'jss@example.com',
      role: 'Customer',
      joined: '2024-12-01'
    },
    {
      id: 2,
      name: 'Muthu',
      email: 'je@example.com',
      role: 'Customer',
      joined: '2024-12-15'
    },
    {
      id: 3,
      name: 'Admin User',
      email: 'admin@shop.com',
      role: 'Admin',
      joined: '2024-11-01'
    }
  ];

  return (
    <div>
      {!isEmbedded && (
        <h1 className="text-3xl font-bold mb-6">Users</h1>
      )}
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Joined
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 text-sm">{user.id}</td>
                <td className="px-6 py-4 text-sm font-medium">
                  {user.name}
                </td>
                <td className="px-6 py-4 text-sm">{user.email}</td>
                <td className="px-6 py-4 text-sm">{user.role}</td>
                <td className="px-6 py-4 text-sm">{user.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===================== Payments ===================== */

function Payments() {
  const payments = [
    {
      id: 1,
      orderId: 101,
      amount: 250,
      method: 'Credit Card',
      status: 'Completed',
      date: '2025-01-15'
    },
    {
      id: 2,
      orderId: 102,
      amount: 180,
      method: 'PayPal',
      status: 'Pending',
      date: '2025-01-18'
    },
    {
      id: 3,
      orderId: 103,
      amount: 420,
      method: 'Credit Card',
      status: 'Completed',
      date: '2025-01-20'
    }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Payments</h1>
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Payment ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Method
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td className="px-6 py-4 text-sm">#{payment.id}</td>
                <td className="px-6 py-4 text-sm">#{payment.orderId}</td>
                <td className="px-6 py-4 text-sm">${payment.amount}</td>
                <td className="px-6 py-4 text-sm">{payment.method}</td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${payment.status === 'Completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                      }`}
                  >
                    {payment.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">{payment.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===================== Settings ===================== */

function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">General Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Store Name</label>
            <input
              type="text"
              defaultValue="My E-commerce Store"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Admin Email</label>
            <input
              type="email"
              defaultValue="admin@shop.com"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
