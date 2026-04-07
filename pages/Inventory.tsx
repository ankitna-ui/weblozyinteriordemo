import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Package, AlertTriangle, Plus, Search, Filter, Warehouse, ArrowRight, IndianRupee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Inventory: React.FC = () => {
  const { inventory } = useData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Stats
  const totalValue = inventory.reduce((acc, item) => acc + (item.quantity * item.avgRate), 0);
  const lowStockItems = inventory.filter(item => item.quantity < item.minStock).length;
  const totalItems = inventory.length;

  const filteredInventory = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
       {/* Header */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Inventory Management</h1>
                <p className="text-slate-500">Track materials, stock movements, and site allocations.</p>
            </div>
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg shadow-lg flex items-center hover:bg-indigo-700 transition-all transform hover:scale-105">
                <Plus size={18} className="mr-2" /> Add Material
            </button>
       </div>

       {/* Stats Overview */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                <div>
                    <p className="text-slate-500 font-medium text-sm">Total Stock Value</p>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white">₹{(totalValue/100000).toFixed(2)} Lakhs</h3>
                </div>
                <div className="p-3 bg-green-100 text-green-600 rounded-xl"><IndianRupee size={24}/></div>
           </div>
           <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                <div>
                    <p className="text-slate-500 font-medium text-sm">Total Items</p>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{totalItems}</h3>
                </div>
                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Package size={24}/></div>
           </div>
           <div className={`bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border p-6 rounded-2xl shadow-lg flex items-center justify-between ${lowStockItems > 0 ? 'border-red-400/50' : 'border-white/20'}`}>
                <div>
                    <p className="text-slate-500 font-medium text-sm">Low Stock Alerts</p>
                    <h3 className={`text-2xl font-bold ${lowStockItems > 0 ? 'text-red-500' : 'text-slate-800'}`}>{lowStockItems} Items</h3>
                </div>
                <div className={`p-3 rounded-xl ${lowStockItems > 0 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-500'}`}><AlertTriangle size={24}/></div>
           </div>
       </div>

       {/* Search Bar */}
       <div className="flex gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20}/>
                <input 
                    type="text" 
                    placeholder="Search materials by name or category..." 
                    className="w-full pl-12 pr-4 py-3 bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
            <button className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center hover:bg-slate-50 dark:hover:bg-slate-700">
                <Filter size={18} className="mr-2 text-slate-500"/> Filter
            </button>
       </div>

       {/* Inventory Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {filteredInventory.map(item => {
               const stockHealth = Math.min((item.quantity / (item.minStock * 3)) * 100, 100);
               const isLow = item.quantity < item.minStock;

               return (
                   <div 
                    key={item.id} 
                    onClick={() => navigate(`/inventory/${item.id}`)}
                    className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between h-full relative overflow-hidden ${isLow ? 'border-red-200 dark:border-red-900/50' : 'border-white/20'}`}
                   >
                       {isLow && (
                           <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm z-10 flex items-center">
                               <AlertTriangle size={10} className="mr-1"/> LOW STOCK
                           </div>
                       )}

                       <div>
                           <div className="flex justify-between items-start mb-4">
                               <div className="flex items-center gap-3">
                                   <div className={`p-3 rounded-xl flex items-center justify-center text-white shadow-md
                                       ${item.category === 'Civil' ? 'bg-stone-500' : 
                                         item.category === 'Paint' ? 'bg-pink-500' : 
                                         item.category === 'Electrical' ? 'bg-yellow-500' : 'bg-slate-500'
                                       }`}>
                                       <Package size={20}/>
                                   </div>
                                   <div>
                                       <h3 className="font-bold text-lg text-slate-800 dark:text-white group-hover:text-indigo-600 transition-colors line-clamp-1">{item.name}</h3>
                                       <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-500">{item.category}</span>
                                   </div>
                               </div>
                           </div>

                           <div className="flex items-end justify-between mb-2">
                               <div>
                                   <p className="text-xs text-slate-400 uppercase font-semibold">Total Stock</p>
                                   <p className="text-3xl font-bold text-slate-800 dark:text-white">{item.quantity} <span className="text-sm font-normal text-slate-400">{item.unit}</span></p>
                               </div>
                               <div className="text-right">
                                    <p className="text-xs text-slate-400 uppercase font-semibold">Warehouse</p>
                                    <p className="text-lg font-bold text-indigo-600">{item.warehouseQty}</p>
                               </div>
                           </div>

                           {/* Stock Health Bar */}
                           <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mb-4">
                               <div 
                                    className={`h-1.5 rounded-full transition-all duration-500 ${isLow ? 'bg-red-500' : 'bg-green-500'}`} 
                                    style={{ width: `${stockHealth}%` }}
                               ></div>
                           </div>
                       </div>

                       <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                           <div className="flex justify-between text-xs text-slate-500 mb-3">
                               <span>Allocated to Sites</span>
                               <span className="font-bold">{item.quantity - item.warehouseQty} {item.unit}</span>
                           </div>
                           <button className="w-full py-2 bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center">
                               Manage Stock <ArrowRight size={16} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"/>
                           </button>
                       </div>
                   </div>
               );
           })}
       </div>
    </div>
  );
};

export default Inventory;