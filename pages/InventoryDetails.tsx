import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { 
    ArrowLeft, Package, Warehouse, Truck, History, Plus, 
    ArrowRightLeft, AlertTriangle, TrendingUp, MapPin 
} from 'lucide-react';

const InventoryDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { inventory, projects, stockTransactions, addStockTransaction } = useData();
    
    const item = inventory.find(i => i.id === id);
    const itemTransactions = stockTransactions.filter(txn => txn.itemId === id);

    const [activeTab, setActiveTab] = useState<'overview' | 'history'>('overview');
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
    
    // Transfer State
    const [transferData, setTransferData] = useState({ projectId: '', qty: 0, notes: '' });

    if (!item) return <div>Item Not Found</div>;

    const handleTransfer = () => {
        if(!transferData.projectId || transferData.qty <= 0 || transferData.qty > item.warehouseQty) return;
        
        addStockTransaction({
            id: `txn-${Date.now()}`,
            itemId: item.id,
            type: 'Transfer',
            quantity: transferData.qty,
            date: new Date().toISOString().split('T')[0],
            projectId: transferData.projectId,
            notes: transferData.notes || 'Site Allocation'
        });
        
        setIsTransferModalOpen(false);
        setTransferData({ projectId: '', qty: 0, notes: '' });
    };

    return (
        <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
            {/* Header Profile */}
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/inventory')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg
                        ${item.category === 'Civil' ? 'bg-stone-500' : 
                          item.category === 'Paint' ? 'bg-pink-500' : 
                          item.category === 'Electrical' ? 'bg-yellow-500' : 'bg-slate-500'
                        }`}>
                        <Package size={32}/>
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                            {item.name}
                            {item.quantity < item.minStock && (
                                <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded flex items-center border border-red-200"><AlertTriangle size={12} className="mr-1"/> Low Stock</span>
                            )}
                        </h1>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-1">
                            <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">{item.category}</span>
                            <span>Unit: <strong className="text-slate-700 dark:text-slate-300">{item.unit}</strong></span>
                            <span>Avg Rate: <strong className="text-slate-700 dark:text-slate-300">₹{item.avgRate}</strong></span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                     <div className="text-right hidden md:block">
                        <p className="text-xs text-slate-500 uppercase font-bold">Total Value</p>
                        <p className="text-xl font-bold text-slate-800 dark:text-white">₹{(item.quantity * item.avgRate).toLocaleString()}</p>
                    </div>
                    <button 
                        onClick={() => setIsTransferModalOpen(true)}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-xl shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105 font-bold flex items-center"
                    >
                        <Truck size={18} className="mr-2"/> Dispatch to Site
                    </button>
                </div>
            </div>

            {/* Tabs & Content */}
            <div className="flex-1 overflow-hidden flex flex-col">
                <div className="flex border-b border-slate-200 dark:border-slate-700 mb-4 overflow-x-auto">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`px-6 py-3 text-sm font-medium capitalize border-b-2 transition-colors whitespace-nowrap ${
                            activeTab === 'overview' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        Overview & Allocation
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        className={`px-6 py-3 text-sm font-medium capitalize border-b-2 transition-colors whitespace-nowrap ${
                            activeTab === 'history' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        Stock History
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {activeTab === 'overview' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-20">
                            {/* Warehouse Card */}
                            <div className="bg-white/70 dark:bg-slate-800/70 border border-white/20 p-6 rounded-2xl shadow-sm">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Warehouse size={24}/></div>
                                    <h3 className="font-bold text-lg">Central Warehouse</h3>
                                </div>
                                <div className="text-4xl font-bold text-slate-800 dark:text-white mb-2">{item.warehouseQty} <span className="text-lg text-slate-400 font-normal">{item.unit}</span></div>
                                <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full mb-2">
                                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${(item.warehouseQty / item.quantity) * 100}%` }}></div>
                                </div>
                                <p className="text-xs text-slate-500">Available for immediate dispatch</p>
                            </div>

                            {/* Site Allocations */}
                            <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 border border-white/20 p-6 rounded-2xl shadow-sm">
                                <h3 className="font-bold text-lg mb-4 flex items-center"><MapPin size={20} className="mr-2 text-indigo-500"/> Site Allocations</h3>
                                {Object.keys(item.siteAllocation).length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {Object.entries(item.siteAllocation).map(([pid, qty]) => {
                                            const proj = projects.find(p => p.id === pid);
                                            return (
                                                <div key={pid} className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                                    <div>
                                                        <p className="font-bold text-sm text-slate-800 dark:text-slate-200">{proj?.name || `Project #${pid}`}</p>
                                                        <p className="text-xs text-slate-500">{proj?.clientName}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xl font-bold text-indigo-600">{qty}</p>
                                                        <p className="text-[10px] uppercase text-slate-400 font-bold">{item.unit}</p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="text-slate-400 text-center py-10">No stock allocated to any site yet.</div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'history' && (
                         <div className="bg-white/60 dark:bg-slate-800/60 p-6 rounded-2xl border border-white/20 pb-20">
                             <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm min-w-[600px]">
                                    <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500">
                                        <tr>
                                            <th className="p-3">Date</th>
                                            <th className="p-3">Transaction Type</th>
                                            <th className="p-3">Details</th>
                                            <th className="p-3 text-right">Quantity</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                        {itemTransactions.map(txn => (
                                            <tr key={txn.id}>
                                                <td className="p-3 text-slate-500">{txn.date}</td>
                                                <td className="p-3">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                                        txn.type === 'Inward' ? 'bg-green-100 text-green-700' :
                                                        txn.type === 'Transfer' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                                                    }`}>
                                                        {txn.type}
                                                    </span>
                                                </td>
                                                <td className="p-3 text-slate-600 dark:text-slate-300">
                                                    {txn.projectId ? `Sent to Project #${txn.projectId}` : txn.vendorId ? `Purchased from Vendor #${txn.vendorId}` : txn.notes}
                                                </td>
                                                <td className="p-3 text-right font-bold">
                                                    {txn.type === 'Inward' ? '+' : '-'}{txn.quantity} {item.unit}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                             </div>
                         </div>
                    )}
                </div>
            </div>

            {/* Transfer Modal */}
            {isTransferModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl w-full max-w-md shadow-2xl">
                        <h2 className="text-xl font-bold mb-4 flex items-center"><Truck className="mr-2"/> Dispatch Stock</h2>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Select Project</label>
                                <select 
                                    className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                                    value={transferData.projectId}
                                    onChange={e => setTransferData({...transferData, projectId: e.target.value})}
                                >
                                    <option value="">-- Select Site --</option>
                                    {projects.map(p => (
                                        <option key={p.id} value={p.id}>{p.name}</option>
                                    ))}
                                </select>
                            </div>
                            
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Quantity ({item.unit})</label>
                                <input 
                                    type="number" 
                                    className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                                    value={transferData.qty}
                                    max={item.warehouseQty}
                                    onChange={e => setTransferData({...transferData, qty: Number(e.target.value)})}
                                />
                                <p className="text-xs text-slate-400 mt-1">Available in Warehouse: {item.warehouseQty}</p>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Notes</label>
                                <input 
                                    type="text" 
                                    className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                                    value={transferData.notes}
                                    onChange={e => setTransferData({...transferData, notes: e.target.value})}
                                    placeholder="e.g. For first floor ceiling"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button onClick={() => setIsTransferModalOpen(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg">Cancel</button>
                            <button onClick={handleTransfer} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-bold">Dispatch</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InventoryDetails;