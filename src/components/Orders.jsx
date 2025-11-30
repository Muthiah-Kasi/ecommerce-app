import React from 'react';


export default function Orders() {
const orders = [
{ id: 1, customer: 'Sreya', total: 250, status: 'Delivered', date: '2025-01-15' },
{ id: 2, customer: 'Muthu', total: 180, status: 'Pending', date: '2025-01-18' },
{ id: 3, customer: 'Kasi', total: 420, status: 'Shipped', date: '2025-01-20' },
];


return (
<div>
<h1 className="text-3xl font-bold mb-6">Orders</h1>
<div className="bg-white rounded-lg shadow-md overflow-hidden">
<table className="w-full">
<thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th></tr></thead>
<tbody className="divide-y divide-gray-200">{orders.map(o => (<tr key={o.id}><td className="px-6 py-4 text-sm">#{o.id}</td><td className="px-6 py-4 text-sm">{o.customer}</td><td className="px-6 py-4 text-sm">${o.total}</td><td className="px-6 py-4 text-sm"><span className={`px-2 py-1 rounded-full text-xs ${o.status === 'Delivered' ? 'bg-green-100 text-green-800' : o.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>{o.status}</span></td><td className="px-6 py-4 text-sm">{o.date}</td></tr>))}</tbody>
</table>
</div>
</div>
);
}