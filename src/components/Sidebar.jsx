import React from 'react';
import { LayoutDashboard, Package, ShoppingCart, Users, CreditCard, Settings, LogOut } from 'lucide-react';


export default function Sidebar({ isOpen, currentPage, setCurrentPage, onLogout }) {
const menuItems = [
{ id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
{ id: 'products', icon: Package, label: 'Products' },
{ id: 'orders', icon: ShoppingCart, label: 'Orders' },
{ id: 'users', icon: Users, label: 'Users' },
{ id: 'payments', icon: CreditCard, label: 'Payments' },
{ id: 'settings', icon: Settings, label: 'Settings' },
];


if (!isOpen) return null;


return (
<div className="w-64 bg-gray-900 text-white flex flex-col">
<div className="p-4 text-2xl font-bold border-b border-gray-700">Admin Panel</div>
<nav className="flex-1 p-4">
{menuItems.map((item) => (
<button key={item.id} onClick={() => setCurrentPage(item.id)} className={`w-full flex items-center gap-3 p-3 rounded-lg mb-2 transition ${currentPage === item.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'}`}>
<item.icon size={20} />
<span>{item.label}</span>
</button>
))}
</nav>
<button onClick={onLogout} className="flex items-center gap-3 p-4 hover:bg-gray-800 border-t border-gray-700">
<LogOut size={20} />
<span>Logout</span>
</button>
</div>
);
}