import React, { useState } from 'react';
import { ShoppingCart, User, X, Plus, Minus, Search } from 'lucide-react';

// Mock Data
const PRODUCTS = [
    {
        id: 1,
        name: 'Modern Leather Sofa',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        category: 'Furniture'
    },
    {
        id: 2,
        name: 'Minimalist Chair',
        price: 450,
        image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        category: 'Furniture'
    },
    {
        id: 3,
        name: 'Smart Lamp',
        price: 120,
        image: 'https://images.unsplash.com/photo-1507473888900-52e1adad54cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        category: 'Lighting'
    },
    {
        id: 4,
        name: 'Wooden Coffee Table',
        price: 350,
        image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        category: 'Furniture'
    },
    {
        id: 5,
        name: 'Ceramic Vase Set',
        price: 85,
        image: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        category: 'Decor'
    },
    {
        id: 6,
        name: 'Abstract Wall Art',
        price: 200,
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        category: 'Decor'
    }
];

export default function StoreApp({ onAdminClick }) {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'checkout', 'success'
    const [searchQuery, setSearchQuery] = useState('');

    const addToCart = (product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const updateQuantity = (id, delta) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    const newQty = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQty };
                }
                return item;
            })
        );
    };

    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const filteredProducts = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Navbar */}
            <nav className="bg-white shadow-sm sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-8">
                            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">LUXE<span className="text-blue-600">STORE</span></h1>
                            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
                                <a href="#" className="hover:text-gray-900 transition">Shop</a>
                                <a href="#" className="hover:text-gray-900 transition">Collections</a>
                                <a href="#" className="hover:text-gray-900 transition">About</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={onAdminClick}
                                className="hidden sm:flex items-center gap-2 text-gray-600 hover:text-blue-600 transition font-medium text-sm"
                            >
                                <User size={18} />
                                Admin
                            </button>
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="relative p-2 text-gray-600 hover:text-gray-900 transition"
                            >
                                <ShoppingCart size={24} />
                                {cart.length > 0 && (
                                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-blue-600 rounded-full">
                                        {cart.reduce((a, b) => a + b.quantity, 0)}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative bg-gray-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                        alt="Hero Background"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
                        Elevate Your Living Space
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mb-10">
                        Discover curated furniture and decor pieces designed to bring comfort and style to your home.
                    </p>
                    <a href="#products" className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition shadow-lg transform hover:-translate-y-1">
                        Shop Now
                    </a>
                </div>
            </div>

            {/* Main Content */}
            <main id="products" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
                    <div className="relative w-full md:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={18} className="text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="pl-10 pr-4 py-2 border rounded-full w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
                            <div className="relative overflow-hidden h-64">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                                />
                                <button
                                    onClick={() => addToCart(product)}
                                    className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg text-gray-900 hover:text-blue-600 hover:scale-110 transition transform translate-y-20 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-300"
                                >
                                    <ShoppingCart size={20} />
                                </button>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <p className="text-sm text-blue-600 font-medium mb-2">{product.category}</p>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                                <div className="mt-auto flex justify-between items-center">
                                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
                        <p className="text-gray-500 text-lg">No products found matching your search.</p>
                    </div>
                )}
            </main>

            {/* Cart Sidebar */}
            {isCartOpen && (
                <div className="fixed inset-0 z-50 overflow-hidden">
                    <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setIsCartOpen(false)} />
                    <div className="absolute inset-y-0 right-0 max-w-full flex">
                        <div className="w-screen max-w-md pointer-events-auto">
                            <div className="h-full flex flex-col bg-white shadow-xl">
                                {/* Cart Header */}
                                <div className="px-4 py-6 sm:px-6 border-b border-gray-200 flex items-center justify-between bg-gray-50">
                                    <h2 className="text-lg font-medium text-gray-900">
                                        {checkoutStep === 'cart' ? 'Shopping Cart' : checkoutStep === 'checkout' ? 'Checkout' : 'Order Confirmed'}
                                    </h2>
                                    <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-500">
                                        <X size={24} />
                                    </button>
                                </div>

                                {/* Cart Content */}
                                <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                                    {checkoutStep === 'cart' && (
                                        <>
                                            {cart.length === 0 ? (
                                                <div className="text-center py-10">
                                                    <ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
                                                    <p className="text-gray-500">Your cart is empty</p>
                                                    <button onClick={() => setIsCartOpen(false)} className="mt-4 text-blue-600 font-medium hover:underline">
                                                        Continue Shopping
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flow-root">
                                                    <ul className="-my-6 divide-y divide-gray-200">
                                                        {cart.map((item) => (
                                                            <li key={item.id} className="py-6 flex">
                                                                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                                                    <img
                                                                        src={item.image}
                                                                        alt={item.name}
                                                                        className="h-full w-full object-cover object-center"
                                                                    />
                                                                </div>
                                                                <div className="ml-4 flex-1 flex flex-col">
                                                                    <div>
                                                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                                                            <h3>{item.name}</h3>
                                                                            <p className="ml-4">${item.price * item.quantity}</p>
                                                                        </div>
                                                                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                                                                    </div>
                                                                    <div className="flex-1 flex items-end justify-between text-sm">
                                                                        <div className="flex items-center border rounded">
                                                                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-gray-100">
                                                                                <Minus size={14} />
                                                                            </button>
                                                                            <span className="px-3 font-medium">{item.quantity}</span>
                                                                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-gray-100">
                                                                                <Plus size={14} />
                                                                            </button>
                                                                        </div>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => removeFromCart(item.id)}
                                                                            className="font-medium text-red-600 hover:text-red-500"
                                                                        >
                                                                            Remove
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </>
                                    )}

                                    {checkoutStep === 'checkout' && (
                                        <div className="space-y-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                                <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="John Doe" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                                                <input type="email" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="john@example.com" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Shipping Address</label>
                                                <textarea className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" rows="3"></textarea>
                                            </div>
                                            <div className="border-t pt-4">
                                                <div className="flex justify-between text-base font-medium text-gray-900 mb-2">
                                                    <p>Subtotal</p>
                                                    <p>${cartTotal}</p>
                                                </div>
                                                <div className="flex justify-between text-sm text-gray-500 mb-4">
                                                    <p>Shipping</p>
                                                    <p>Free</p>
                                                </div>
                                                <div className="flex justify-between text-lg font-bold text-gray-900">
                                                    <p>Total</p>
                                                    <p>${cartTotal}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {checkoutStep === 'success' && (
                                        <div className="text-center py-10">
                                            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                                                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
                                            <p className="text-gray-500 mb-8">Thank you for your purchase. We'll be in touch shortly.</p>
                                            <button
                                                onClick={() => {
                                                    setCart([]);
                                                    setCheckoutStep('cart');
                                                    setIsCartOpen(false);
                                                }}
                                                className="w-full bg-gray-900 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-800 transition"
                                            >
                                                Continue Shopping
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Cart Footer */}
                                {checkoutStep !== 'success' && cart.length > 0 && (
                                    <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                                        {checkoutStep === 'cart' ? (
                                            <>
                                                <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                                                    <p>Subtotal</p>
                                                    <p>${cartTotal}</p>
                                                </div>
                                                <p className="mt-0.5 text-sm text-gray-500 mb-6">
                                                    Shipping and taxes calculated at checkout.
                                                </p>
                                                <button
                                                    onClick={() => setCheckoutStep('checkout')}
                                                    className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700"
                                                >
                                                    Checkout
                                                </button>
                                            </>
                                        ) : (
                                            <div className="flex flex-col gap-3">
                                                <button
                                                    onClick={() => setCheckoutStep('success')}
                                                    className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700"
                                                >
                                                    Pay Now ${cartTotal}
                                                </button>
                                                <button
                                                    onClick={() => setCheckoutStep('cart')}
                                                    className="w-full flex justify-center items-center text-gray-600 hover:text-gray-900 text-sm font-medium"
                                                >
                                                    &larr; Back to Cart
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">LUXE<span className="text-blue-500">STORE</span></h3>
                        <p className="text-gray-400 text-sm">Premium e-commerce experience for the modern home.</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Shop</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-white">All Products</a></li>
                            <li><a href="#" className="hover:text-white">Featured</a></li>
                            <li><a href="#" className="hover:text-white">New Arrivals</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Support</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-white">FAQ</a></li>
                            <li><a href="#" className="hover:text-white">Shipping</a></li>
                            <li><a href="#" className="hover:text-white">Returns</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Stay Connected</h4>
                        <div className="flex space-x-4">
                            {/* Social Icons Placeholder */}
                            <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                            <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                            <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
                    &copy; 2025 LuxeStore. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
