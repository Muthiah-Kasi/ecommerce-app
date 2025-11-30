import React, { useState } from 'react';


export default function Login({ onLogin }) {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');


const handleLogin = (e) => {
e.preventDefault();
if (email === 'admin@shop.com' && password === 'admin123') onLogin();
else setError('Invalid credentials. Use admin@shop.com / admin123');
};


return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
<div className="bg-white p-8 rounded-lg shadow-2xl w-96">
<h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Admin Login</h1>
<form onSubmit={handleLogin}>
<div className="mb-4">
<label className="block text-gray-700 mb-2">Email</label>
<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="admin@shop.com" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
<div className="mb-6">
<label className="block text-gray-700 mb-2">Password</label>
<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="admin123" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
{error && <p className="text-red-500 text-sm mb-4">{error}</p>}
<button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">Login</button>
</form>
<p className="text-sm text-gray-500 mt-4 text-center">Demo: admin@shop.com / admin123</p>
</div>
</div>
);
}