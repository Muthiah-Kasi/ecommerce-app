import React, { useState } from 'react';
import { X } from 'lucide-react';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';


export default function ProductForm({ product, onClose }) {
const [formData, setFormData] = useState({ name: product?.name || '', price: product?.price || '', stock: product?.stock || '', description: product?.description || '' });


async function handleSubmit(e) {
e.preventDefault();
try {
const url = product ? `${API_URL}/products/${product.id}` : `${API_URL}/products`;
const method = product ? 'PUT' : 'POST';
await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
onClose();
} catch (e) { console.error(e); }
}


return (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
<div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
<div className="flex justify-between items-center mb-4">
<h2 className="text-2xl font-bold">{product ? 'Edit Product' : 'Add Product'}</h2>
<button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
</div>
<form onSubmit={handleSubmit}>
<div className="mb-4"><label className="block text-gray-700 mb-2">Product Name</label><input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full px-4 py-2 border rounded-lg" /></div>
<div className="mb-4"><label className="block text-gray-700 mb-2">Price</label><input value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} type="number" required className="w-full px-4 py-2 border rounded-lg" /></div>
<div className="mb-4"><label className="block text-gray-700 mb-2">Stock</label><input value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} type="number" required className="w-full px-4 py-2 border rounded-lg" /></div>
<div className="mb-4"><label className="block text-gray-700 mb-2">Description</label><textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={3} className="w-full px-4 py-2 border rounded-lg" /></div>
<div className="flex gap-4"><button type="submit" className="flex-1 bg-blue-500 text-white py-2 rounded-lg">{product ? 'Update' : 'Create'}</button><button type="button" onClick={onClose} className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg">Cancel</button></div>
</form>
</div>
</div>
);
}