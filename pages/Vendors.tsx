import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Truck, Phone, IndianRupee, Search, Plus, Star, MapPin, Mail, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Vendors: React.FC = () => {
  const { vendors, purchaseOrders } = useData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Stats
  const totalPayables = vendors.reduce((acc, v) => acc + v.balance, 0);
  const activeVendors = vendors.filter(v => v.status === 'Active').length;
  const pendingPOs = purchaseOrders.filter(po => po.status === 'Issued').length;

  const filteredVendors = vendors.filter(v => 
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
       {/* Header */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Vendor Management</h1>
                <p className="text-slate-500">Manage suppliers, purchase orders, and payouts.</p>
            </div>
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg shadow-lg flex items-center hover:bg-indigo-700 transition-all transform hover:scale-105">
                <Plus size={18} className="mr-2" /> Add New Vendor
            </button>
       </div>

       {/* Stats Cards */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                <div>
                    <p className="text-slate-500 font-medium text-sm">Total Payables</p>
                    <h3 className="text-2xl font-bold text-red-500">₹{totalPayables.toLocaleString()}</h3>
                </div>
                <div className="p-3 bg-red-100 text-red-600 rounded-xl"><IndianRupee size={24}/></div>
           </div>
           <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                <div>
                    <p className="text-slate-500 font-medium text-sm">Active Suppliers</p>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{activeVendors}</h3>
                </div>
                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Truck size={24}/></div>
           </div>
           <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                <div>
                    <p className="text-slate-500 font-medium text-sm">Pending Deliveries</p>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{pendingPOs}</h3>
                </div>
                <div className="p-3 bg-orange-100 text-orange-600 rounded-xl"><Truck size={24}/></div>
           </div>
       </div>

       {/* Search and Filter */}
       <div className="flex gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20}/>
                <input 
                    type="text" 
                    placeholder="Search vendors by name or category..." 
                    className="w-full pl-12 pr-4 py-3 bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
            <button className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center hover:bg-slate-50 dark:hover:bg-slate-700">
                <Filter size={18} className="mr-2 text-slate-500"/> <span className="hidden md:inline">Filter</span>
            </button>
       </div>

       {/* Vendor Cards Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {filteredVendors.map(vendor => (
               <div 
                key={vendor.id} 
                onClick={() => navigate(`/vendors/${vendor.id}`)}
                className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between h-full"
               >
                   <div>
                       <div className="flex justify-between items-start mb-4">
                           <div className="flex items-center gap-3">
                               <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-md
                                   ${vendor.category === 'Wood' ? 'bg-amber-600' : 
                                     vendor.category === 'Paint' ? 'bg-pink-500' : 
                                     vendor.category === 'Electrical' ? 'bg-yellow-500' : 'bg-slate-500'
                                   }`}>
                                   {vendor.name.charAt(0)}
                               </div>
                               <div>
                                   <h3 className="font-bold text-lg text-slate-800 dark:text-white group-hover:text-indigo-600 transition-colors">{vendor.name}</h3>
                                   <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-500">{vendor.category}</span>
                               </div>
                           </div>
                           <div className="flex items-center bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded text-yellow-700 dark:text-yellow-400 text-xs font-bold">
                               <Star size={12} className="mr-1 fill-current"/> {vendor.rating}
                           </div>
                       </div>

                       <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
                           <div className="flex items-center"><Phone size={14} className="mr-3 text-slate-400"/> {vendor.phone}</div>
                           <div className="flex items-center"><Mail size={14} className="mr-3 text-slate-400"/> {vendor.email}</div>
                           <div className="flex items-center"><MapPin size={14} className="mr-3 text-slate-400"/> {vendor.address}</div>
                       </div>
                   </div>

                   <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                       <div className="flex justify-between items-center">
                           <div className="text-xs text-slate-400 uppercase font-bold">Balance</div>
                           <div className={`text-lg font-bold ${vendor.balance > 0 ? 'text-red-500' : 'text-green-500'}`}>
                               ₹{vendor.balance.toLocaleString()}
                           </div>
                       </div>
                       <button className="w-full mt-3 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-300 rounded-lg text-sm font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors">
                           View Details & Orders
                       </button>
                   </div>
               </div>
           ))}
       </div>
    </div>
  );
};

export default Vendors;