import React from 'react';


export default function Payments() {
const payments = [
{ id: 1, orderId: 101, amount: 250, method: 'Credit Card', status: 'Completed', date: '2025-01-15' },
{ id: 2, orderId: 102, amount: 180, method: 'PayPal', status: 'Pending', date: '2025-01-18' },
{ id: 3, orderId: 103, amount: 420, method: 'Credit Card', status: 'Completed', date: '2025-01-20' },
];


return (
<div>
<h1 className="text-3xl font-bold mb-6">Payments</h1>
<div className="bg-white rounded-lg shadow-md overflow-hidden">
<table className="w-full">
<thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment ID</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th></tr></thead>
<tbody className="divide-y divide-gray-200">{payments.map(p => (<tr key={p.id}><td className="px-6 py-4 text-sm">#{p.id}</td><td className="px-6 py-4 text-sm">#{p.orderId}</td><td className="px-6 py-4 text-sm">${p.amount}</td><td className="px-6 py-4 text-sm">{p.method}</td><td className="px-6 py-4 text-sm"><span className={`px-2 py-1 rounded-full text-xs ${p.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{p.status}</span></td><td className="px-6 py-4 text-sm">{p.date}</td></tr>))}</tbody>
</table>
</div>
</div>
);
}