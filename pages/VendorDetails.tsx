import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { PurchaseOrder, PurchaseOrderItem } from '../types';
import { 
    ArrowLeft, Phone, Mail, MapPin, Star, Plus, 
    FileText, CheckCircle, Truck, Clock, Trash2, Download, Send 
} from 'lucide-react';

const VendorDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { vendors, purchaseOrders, addPurchaseOrder, updatePurchaseOrder } = useData();
    
    const vendor = vendors.find(v => v.id === id);
    const vendorPOs = purchaseOrders.filter(po => po.vendorId === id);

    const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'ledger'>('orders');
    const [isPOModalOpen, setIsPOModalOpen] = useState(false);
    
    // New PO State
    const [newPOItems, setNewPOItems] = useState<PurchaseOrderItem[]>([]);
    const [newItem, setNewItem] = useState({ desc: '', qty: 1, unit: 'pcs', rate: 0 });

    if (!vendor) return <div>Vendor Not Found</div>;

    const handleAddItemToPO = () => {
        if(!newItem.desc) return;
        setNewPOItems([...newPOItems, {
            id: Date.now().toString(),
            description: newItem.desc,
            quantity: newItem.qty,
            unit: newItem.unit,
            rate: newItem.rate,
            amount: newItem.qty * newItem.rate
        }]);
        setNewItem({ desc: '', qty: 1, unit: 'pcs', rate: 0 });
    };

    const handleCreatePO = () => {
        if(newPOItems.length === 0) return;
        const total = newPOItems.reduce((acc, item) => acc + item.amount, 0);
        addPurchaseOrder({
            id: `PO-${Date.now().toString().substr(-6)}`,
            vendorId: vendor.id,
            items: newPOItems,
            totalAmount: total,
            status: 'Issued',
            date: new Date().toISOString().split('T')[0]
        });
        setIsPOModalOpen(false);
        setNewPOItems([]);
    };

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Draft': return 'bg-slate-100 text-slate-600';
            case 'Issued': return 'bg-blue-100 text-blue-600';
            case 'Received': return 'bg-green-100 text-green-600';
            case 'Paid': return 'bg-purple-100 text-purple-600';
            default: return 'bg-gray-100';
        }
    };

    return (
        <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
            {/* Header Profile */}
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/vendors')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-lg
                        ${vendor.category === 'Wood' ? 'bg-amber-600' : 
                          vendor.category === 'Paint' ? 'bg-pink-500' : 
                          vendor.category === 'Electrical' ? 'bg-yellow-500' : 'bg-slate-500'
                        }`}>
                        {vendor.name.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                            {vendor.name}
                            <span className="text-xs font-normal bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-500">{vendor.category}</span>
                        </h1>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-1">
                            <span className="flex items-center"><Phone size={14} className="mr-1"/> {vendor.phone}</span>
                            <span className="flex items-center"><Mail size={14} className="mr-1"/> {vendor.email}</span>
                            <span className="flex items-center text-yellow-500 font-bold"><Star size={14} className="mr-1 fill-current"/> {vendor.rating}</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase font-bold">Outstanding Balance</p>
                        <p className={`text-2xl font-bold ${vendor.balance > 0 ? 'text-red-500' : 'text-green-500'}`}>₹{vendor.balance.toLocaleString()}</p>
                    </div>
                    <button 
                        onClick={() => setIsPOModalOpen(true)}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-xl shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105 font-bold flex items-center"
                    >
                        <Plus size={18} className="mr-2"/> Create PO
                    </button>
                </div>
            </div>

            {/* Tabs & Content */}
            <div className="flex-1 overflow-hidden flex flex-col">
                <div className="flex border-b border-slate-200 dark:border-slate-700 mb-4 overflow-x-auto">
                    {['orders', 'ledger', 'overview'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`px-6 py-3 text-sm font-medium capitalize border-b-2 transition-colors whitespace-nowrap ${
                                activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                            }`}
                        >
                            {tab === 'orders' ? 'Purchase Orders' : tab}
                        </button>
                    ))}
                </div>

                <div className="flex-1 overflow-y-auto">
                    {activeTab === 'orders' && (
                        <div className="space-y-4 pb-20">
                            {vendorPOs.length > 0 ? vendorPOs.map(po => (
                                <div key={po.id} className="bg-white/70 dark:bg-slate-800/70 border border-white/20 p-5 rounded-xl shadow-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 hover:shadow-md transition-shadow">
                                    <div className="flex items-center gap-4 w-full lg:w-auto">
                                        <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-lg">
                                            <FileText size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 dark:text-white">{po.id}</h3>
                                            <p className="text-xs text-slate-500">{po.date} • {po.items.length} Items</p>
                                        </div>
                                    </div>

                                    <div className="flex-1 w-full lg:px-8">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-xs text-slate-400">Status</span>
                                            <span className={`text-xs font-bold px-2 py-0.5 rounded ${getStatusColor(po.status)}`}>{po.status}</span>
                                        </div>
                                        <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full">
                                            <div 
                                                className={`h-1.5 rounded-full ${po.status === 'Paid' ? 'bg-purple-500' : po.status === 'Received' ? 'bg-green-500' : 'bg-blue-500'}`} 
                                                style={{ width: po.status === 'Paid' ? '100%' : po.status === 'Received' ? '75%' : po.status === 'Issued' ? '50%' : '25%' }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end">
                                        <div className="text-right">
                                            <p className="text-xs text-slate-400">Total Amount</p>
                                            <p className="font-bold">₹{po.totalAmount.toLocaleString()}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            {po.status === 'Issued' && (
                                                <button 
                                                    onClick={() => updatePurchaseOrder(po.id, { status: 'Received' })}
                                                    className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100" title="Mark Received"
                                                >
                                                    <Truck size={18} />
                                                </button>
                                            )}
                                             <button className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-100" title="Download PDF">
                                                <Download size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-20 text-slate-400">No Purchase Orders found. Create one to start.</div>
                            )}
                        </div>
                    )}

                    {activeTab === 'ledger' && (
                         <div className="bg-white/60 dark:bg-slate-800/60 p-6 rounded-2xl border border-white/20">
                             <h3 className="font-bold mb-4">Transaction History</h3>
                             <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm min-w-[500px]">
                                    <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500">
                                        <tr>
                                            <th className="p-3">Date</th>
                                            <th className="p-3">Description</th>
                                            <th className="p-3 text-right">Debit (Out)</th>
                                            <th className="p-3 text-right">Credit (In)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                        {/* Mock Ledger Data */}
                                        <tr>
                                            <td className="p-3">2023-10-01</td>
                                            <td className="p-3">Opening Balance</td>
                                            <td className="p-3 text-right">-</td>
                                            <td className="p-3 text-right font-bold text-red-500">₹65,000</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">2023-10-10</td>
                                            <td className="p-3">Payment via NEFT</td>
                                            <td className="p-3 text-right font-bold text-green-500">₹15,000</td>
                                            <td className="p-3 text-right">-</td>
                                        </tr>
                                    </tbody>
                                </table>
                             </div>
                         </div>
                    )}
                </div>
            </div>

            {/* Create PO Modal */}
            {isPOModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]">
                        <h2 className="text-xl font-bold mb-4">Create New Purchase Order</h2>
                        
                        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                            <div className="flex flex-col md:flex-row gap-2">
                                <input 
                                    className="flex-[2] p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
                                    placeholder="Item Description"
                                    value={newItem.desc}
                                    onChange={e => setNewItem({...newItem, desc: e.target.value})}
                                />
                                <div className="flex gap-2">
                                    <input 
                                        type="number" className="flex-1 w-20 p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
                                        placeholder="Qty"
                                        value={newItem.qty}
                                        onChange={e => setNewItem({...newItem, qty: Number(e.target.value)})}
                                    />
                                     <input 
                                        className="flex-1 w-24 p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
                                        placeholder="Unit"
                                        value={newItem.unit}
                                        onChange={e => setNewItem({...newItem, unit: e.target.value})}
                                    />
                                    <input 
                                        type="number" className="flex-1 w-24 p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
                                        placeholder="Rate"
                                        value={newItem.rate}
                                        onChange={e => setNewItem({...newItem, rate: Number(e.target.value)})}
                                    />
                                    <button onClick={handleAddItemToPO} className="p-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200">
                                        <Plus size={20}/>
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm min-w-[500px]">
                                    <thead className="bg-slate-50 dark:bg-slate-900">
                                        <tr>
                                            <th className="p-2 text-left">Item</th>
                                            <th className="p-2 text-center">Qty</th>
                                            <th className="p-2 text-right">Rate</th>
                                            <th className="p-2 text-right">Amount</th>
                                            <th className="p-2"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {newPOItems.map((item, idx) => (
                                            <tr key={idx} className="border-b border-slate-100 dark:border-slate-700">
                                                <td className="p-2">{item.description}</td>
                                                <td className="p-2 text-center">{item.quantity} {item.unit}</td>
                                                <td className="p-2 text-right">₹{item.rate}</td>
                                                <td className="p-2 text-right font-bold">₹{item.amount}</td>
                                                <td className="p-2 text-center">
                                                    <button onClick={() => setNewPOItems(newPOItems.filter((_, i) => i !== idx))} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 size={14}/></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-700">
                            <div>
                                <span className="text-slate-500 text-sm">Total Amount:</span>
                                <span className="text-xl font-bold ml-2">₹{newPOItems.reduce((a,b) => a + b.amount, 0).toLocaleString()}</span>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={() => setIsPOModalOpen(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg">Cancel</button>
                                <button onClick={handleCreatePO} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-bold">Issue PO</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VendorDetails;