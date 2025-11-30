import React from 'react';
import { Menu } from 'lucide-react';


export default function TopNavbar({ onMenuClick }) {
return (
<div className="bg-white shadow-md p-4 flex items-center justify-between">
<button onClick={onMenuClick} className="p-2 hover:bg-gray-100 rounded"><Menu size={24} /></button>
<h2 className="text-xl font-semibold">E-commerce Admin</h2>
<div className="w-10" />
</div>
);
}