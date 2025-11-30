import React from 'react';


export default function UsersList() {
const users = [
{ id: 1, name: 'Sreya', email: 'jn@example.com', role: 'Customer', joined: '2024-12-01' },
{ id: 2, name: 'Muthu', email: 'jae@example.com', role: 'Customer', joined: '2024-12-15' },
{ id: 3, name: 'Admin User', email: 'admin@shop.com', role: 'Admin', joined: '2024-11-01' },
];


return (
<div>
<h1 className="text-3xl font-bold mb-6">Users</h1>
<div className="bg-white rounded-lg shadow-md overflow-hidden">
<table className="w-full">
<thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Joined</th></tr></thead>
<tbody className="divide-y divide-gray-200">{users.map(u => (<tr key={u.id}><td className="px-6 py-4 text-sm">{u.id}</td><td className="px-6 py-4 text-sm font-medium">{u.name}</td><td className="px-6 py-4 text-sm">{u.email}</td><td className="px-6 py-4 text-sm">{u.role}</td><td className="px-6 py-4 text-sm">{u.joined}</td></tr>))}</tbody>
</table>
</div>
</div>
);
}