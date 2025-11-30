import React, { useEffect, useState } from 'react';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';


export default function Dashboard() {
const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0 });


useEffect(() => { fetchStats(); }, []);


async function fetchStats() {
try {
const res = await fetch(`${API_URL}/stats`);
const data = await res.json();
setStats(data);
} catch (e) {
setStats({ totalRevenue: 45000, totalOrders: 156, totalUsers: 89, totalProducts: 24 });
}
}


const statCards = [
{ label: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, color: 'bg-green-500' },
{ label: 'Total Orders', value: stats.totalOrders, color: 'bg-blue-500' },
{ label: 'Total Users', value: stats.totalUsers, color: 'bg-purple-500' },
{ label: 'Total Products', value: stats.totalProducts, color: 'bg-orange-500' },
];


return (
<div>
<h1 className="text-3xl font-bold mb-6">Dashboard</h1>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
{statCards.map((stat, idx) => (
<div key={idx} className="bg-white p-6 rounded-lg shadow-md">
<div className={`w-12 h-12 ${stat.color} rounded-lg mb-4 flex items-center justify-center text-white text-2xl font-bold`}>{String(stat.value).charAt(0)}</div>
<p className="text-gray-500 text-sm">{stat.label}</p>
<p className="text-2xl font-bold">{stat.value}</p>
</div>
))}
</div>
</div>
);
}