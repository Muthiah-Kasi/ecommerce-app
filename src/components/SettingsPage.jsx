import React from 'react';


export default function SettingsPage() {
return (
<div>
<h1 className="text-3xl font-bold mb-6">Settings</h1>
<div className="bg-white rounded-lg shadow-md p-6">
<h2 className="text-xl font-semibold mb-4">General Settings</h2>
<div className="space-y-4">
<div><label className="block text-gray-700 mb-2">Store Name</label><input type="text" defaultValue="My E-commerce Store" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
<div><label className="block text-gray-700 mb-2">Admin Email</label><input type="email" defaultValue="admin@shop.com" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
<button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">Save Changes</button>
</div>
</div>
</div>
);
}