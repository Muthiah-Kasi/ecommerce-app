import React, { useState } from 'react';
import { LayoutDashboard, Package, ShoppingCart, Users, CreditCard, Settings } from 'lucide-react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Orders from './components/Orders';
import UsersList from './components/UsersList';
import Payments from './components/Payments';
import SettingsPage from './components/SettingsPage';


export default function App() {
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [currentPage, setCurrentPage] = useState('dashboard');
const [sidebarOpen, setSidebarOpen] = useState(true);


if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />;


return (
<div className="flex h-screen bg-gray-100">
<Sidebar
isOpen={sidebarOpen}
currentPage={currentPage}
setCurrentPage={setCurrentPage}
onLogout={() => setIsLoggedIn(false)}
/>


<div className="flex-1 flex flex-col overflow-hidden">
<TopNavbar onMenuClick={() => setSidebarOpen((s) => !s)} />


<main className="flex-1 overflow-y-auto p-6">
{currentPage === 'dashboard' && <Dashboard />}
{currentPage === 'products' && <Products />}
{currentPage === 'orders' && <Orders />}
{currentPage === 'users' && <UsersList />}
{currentPage === 'payments' && <Payments />}
{currentPage === 'settings' && <SettingsPage />}
</main>
</div>
</div>
);
}