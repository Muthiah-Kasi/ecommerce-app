import React, { useEffect, useState } from 'react';
import ProductForm from './ProductForm';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';


export default function Products() {
const [products, setProducts] = useState([]);
const [showForm, setShowForm] = useState(false);
const [editingProduct, setEditingProduct] = useState(null);


useEffect(() => { fetchProducts(); }, []);


async function fetchProducts() {
try { const res = await fetch(`${API_URL}/products`); const data = await res.json(); setProducts(data); } catch (e) { console.error(e); }
}


async function deleteProduct(id) {
if (!window.confirm('Delete this product?')) return;
try { await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' }); fetchProducts(); } catch (e) { console.error(e); }
}


return (
<div>
<div className="flex justify-between items-center mb-6">
<h1 className="text-3xl font-bold">Products</h1>
<button onClick={() => setShowForm(true)} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center gap-2">
<Plus size={20} />
Add Product
</button>
</div>


{showForm && <ProductForm product={editingProduct} onClose={() => { setShowForm(false); setEditingProduct(null); fetchProducts(); }} />}


<div className="bg-white rounded-lg shadow-md overflow-hidden">
<table className="w-full">
<thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th></tr></thead>
<tbody className="divide-y divide-gray-200">
{products.map((p) => (
<tr key={p.id}>
<td className="px-6 py-4 text-sm">{p.id}</td>
<td className="px-6 py-4 text-sm font-medium">{p.name}</td>
<td className="px-6 py-4 text-sm">${p.price}</td>
<td className="px-6 py-4 text-sm">{p.stock}</td>
<td className="px-6 py-4 text-sm">
<button onClick={() => { setEditingProduct(p); setShowForm(true); }} className="text-blue-600 hover:text-blue-800 mr-4"><Edit size={18} /></button>
<button onClick={() => deleteProduct(p.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
);
}