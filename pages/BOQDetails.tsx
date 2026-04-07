import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { BOQItem, BOQ } from '../types';
import { 
    ArrowLeft, Save, Send, Printer, MoreVertical, Plus, Trash, 
    ChevronDown, ChevronUp, GripVertical, Settings 
} from 'lucide-react';

const BOQDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { boqs, updateBOQ } = useData();
    const [boq, setBoq] = useState<BOQ | undefined>(boqs.find(b => b.id === id));
    
    // Local State for specific UI interactions
    const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
        'Civil': true, 'Woodwork': true, 'Electrical': true, 'Plumbing': true, 'Paint': true, 'General': true
    });
    const [gstEnabled, setGstEnabled] = useState(true);

    if (!boq) return <div className="p-10 text-center">BOQ Not Found</div>;

    // --- Helpers ---

    const categories = ['Civil', 'Woodwork', 'Electrical', 'Plumbing', 'Paint', 'False Ceiling', 'General'];

    const getItemsByCategory = (category: string) => boq.items.filter(i => i.category === category);

    const toggleCategory = (cat: string) => {
        setExpandedCategories(prev => ({ ...prev, [cat]: !prev[cat] }));
    };

    const handleUpdateItem = (itemId: string, field: keyof BOQItem, value: any) => {
        const newItems = boq.items.map(item => 
            item.id === itemId ? { ...item, [field]: value } : item
        );
        updateLocalBoq({ items: newItems });
    };

    const handleAddItem = (category: string) => {
        const newItem: BOQItem = {
            id: Date.now().toString(),
            description: '',
            unit: 'sqft',
            quantity: 1,
            rate: 0,
            category: category
        };
        updateLocalBoq({ items: [...boq.items, newItem] });
        if(!expandedCategories[category]) toggleCategory(category);
    };

    const handleDeleteItem = (itemId: string) => {
        updateLocalBoq({ items: boq.items.filter(i => i.id !== itemId) });
    };

    const updateLocalBoq = (updates: Partial<BOQ>) => {
        // Auto calculate raw total when items change
        let newTotal = boq.totalAmount;
        if(updates.items) {
            newTotal = updates.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
        }
        
        const updatedBoq = { ...boq, ...updates, totalAmount: newTotal };
        setBoq(updatedBoq);
    };

    const saveChanges = () => {
        if(boq) {
            updateBOQ(boq.id, boq);
            // Simulate API delay
            const btn = document.getElementById('save-btn');
            if(btn) {
                const originalText = btn.innerText;
                btn.innerText = 'Saved!';
                setTimeout(() => btn.innerText = originalText, 2000);
            }
        }
    };

    // --- Calculations ---
    const subTotal = boq.totalAmount;
    const marginAmount = subTotal * (boq.margin / 100);
    const preTaxTotal = subTotal + marginAmount;
    const gstAmount = gstEnabled ? preTaxTotal * 0.18 : 0;
    const grandTotal = preTaxTotal + gstAmount;

    return (
        <div className="flex flex-col h-[calc(100vh-100px)] md:h-[calc(100vh-140px)] space-y-4 md:space-y-6">
            {/* Header Toolbar */}
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 z-20">
                <div className="flex items-center gap-4 w-full lg:w-auto">
                    <button onClick={() => navigate('/boq')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-lg md:text-xl font-bold">Estimate #{boq.id.substr(-6)}</h1>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                                boq.status === 'Approved' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                            }`}>{boq.status}</span>
                        </div>
                        <p className="text-xs text-slate-500">Last edited just now</p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
                    <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                        <button 
                            onClick={() => updateLocalBoq({ status: 'Draft' })}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${boq.status === 'Draft' ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-slate-500'}`}
                        >Draft</button>
                        <button 
                            onClick={() => updateLocalBoq({ status: 'Sent' })}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${boq.status === 'Sent' ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-slate-500'}`}
                        >Sent</button>
                        <button 
                             onClick={() => updateLocalBoq({ status: 'Approved' })}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${boq.status === 'Approved' ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-slate-500'}`}
                        >Approved</button>
                    </div>

                    <div className="h-8 w-px bg-slate-300 dark:bg-slate-600 mx-2 hidden md:block"></div>

                    <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg hidden sm:block" title="Print PDF">
                        <Printer size={18} />
                    </button>
                    <button id="save-btn" onClick={saveChanges} className="flex items-center px-4 py-2 bg-slate-800 dark:bg-white text-white dark:text-slate-900 rounded-lg hover:opacity-90 transition-opacity font-medium text-sm">
                        <Save size={16} className="mr-2" /> Save
                    </button>
                    <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm shadow-lg shadow-indigo-500/30">
                        <Send size={16} className="mr-2" /> Send
                    </button>
                </div>
            </div>

            {/* Main Editor Area */}
            <div className="flex-1 overflow-hidden flex flex-col lg:flex-row gap-6">
                
                {/* Left: Line Items (Scrollable) */}
                <div className="flex-1 overflow-y-auto space-y-6 pr-2 pb-20">
                    
                    {categories.map(category => {
                        const items = getItemsByCategory(category);
                        const isExpanded = expandedCategories[category];
                        const catTotal = items.reduce((sum, i) => sum + (i.quantity * i.rate), 0);

                        return (
                            <div key={category} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/20 rounded-xl overflow-hidden shadow-sm transition-all">
                                {/* Category Header */}
                                <div 
                                    onClick={() => toggleCategory(category)}
                                    className="flex justify-between items-center p-4 bg-slate-50/50 dark:bg-slate-900/50 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`p-1 rounded-md transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                                            <ChevronDown size={16} className="text-slate-400" />
                                        </div>
                                        <h3 className="font-bold text-slate-700 dark:text-slate-200">{category}</h3>
                                        <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full text-slate-500">{items.length}</span>
                                    </div>
                                    <div className="font-mono font-medium text-slate-600 dark:text-slate-300">
                                        ₹{catTotal.toLocaleString()}
                                    </div>
                                </div>

                                {/* Items Table */}
                                {isExpanded && (
                                    <div className="p-2 overflow-x-auto">
                                        <table className="w-full text-left text-sm border-collapse min-w-[600px]">
                                            <thead className="text-xs text-slate-400 uppercase font-light border-b border-slate-100 dark:border-slate-700">
                                                <tr>
                                                    <th className="p-3 w-8"></th>
                                                    <th className="p-3">Description</th>
                                                    <th className="p-3 w-20">Unit</th>
                                                    <th className="p-3 w-20">Qty</th>
                                                    <th className="p-3 w-24">Rate</th>
                                                    <th className="p-3 w-28 text-right">Amount</th>
                                                    <th className="p-3 w-10"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                                                {items.map((item) => (
                                                    <tr key={item.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                                        <td className="p-3 text-slate-300 cursor-move"><GripVertical size={14}/></td>
                                                        <td className="p-3">
                                                            <input 
                                                                className="w-full bg-transparent outline-none text-slate-700 dark:text-slate-200 placeholder-slate-400" 
                                                                value={item.description} 
                                                                placeholder="Item description..."
                                                                onChange={(e) => handleUpdateItem(item.id, 'description', e.target.value)}
                                                            />
                                                        </td>
                                                        <td className="p-3">
                                                            <input 
                                                                className="w-full bg-transparent outline-none text-slate-500" 
                                                                value={item.unit}
                                                                onChange={(e) => handleUpdateItem(item.id, 'unit', e.target.value)}
                                                            />
                                                        </td>
                                                        <td className="p-3">
                                                            <input 
                                                                type="number" 
                                                                className="w-full bg-slate-100 dark:bg-slate-900/50 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-indigo-500 text-center" 
                                                                value={item.quantity}
                                                                onChange={(e) => handleUpdateItem(item.id, 'quantity', Number(e.target.value))}
                                                            />
                                                        </td>
                                                        <td className="p-3">
                                                            <input 
                                                                type="number" 
                                                                className="w-full bg-slate-100 dark:bg-slate-900/50 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-indigo-500 text-right" 
                                                                value={item.rate}
                                                                onChange={(e) => handleUpdateItem(item.id, 'rate', Number(e.target.value))}
                                                            />
                                                        </td>
                                                        <td className="p-3 text-right font-medium text-slate-700 dark:text-slate-300">
                                                            ₹{(item.quantity * item.rate).toLocaleString()}
                                                        </td>
                                                        <td className="p-3 text-center">
                                                            <button 
                                                                onClick={() => handleDeleteItem(item.id)}
                                                                className="text-slate-300 hover:text-red-500 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                                            >
                                                                <Trash size={14}/>
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        <button 
                                            onClick={() => handleAddItem(category)}
                                            className="w-full py-2 mt-2 flex items-center justify-center text-xs text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg border border-dashed border-indigo-200 dark:border-indigo-800 transition-colors"
                                        >
                                            <Plus size={14} className="mr-1"/> Add Item to {category}
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Right: Commercials & Summary (Sticky) */}
                <div className="w-full lg:w-96 flex flex-col gap-6 lg:h-full lg:overflow-y-auto pb-20">
                    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg p-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center text-slate-800 dark:text-white">
                            <Settings size={18} className="mr-2 text-indigo-500"/> Commercials
                        </h3>
                        
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between mb-1">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Profit Margin</label>
                                    <span className="text-xs font-bold text-indigo-600">{boq.margin}%</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="0" max="50" step="1" 
                                    value={boq.margin} 
                                    onChange={(e) => updateLocalBoq({ margin: Number(e.target.value) })}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                />
                            </div>

                            <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-slate-700">
                                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Apply GST (18%)</span>
                                <button 
                                    onClick={() => setGstEnabled(!gstEnabled)}
                                    className={`w-10 h-5 rounded-full flex items-center transition-colors px-1 ${gstEnabled ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'}`}
                                >
                                    <div className="w-3 h-3 rounded-full bg-white shadow-sm"></div>
                                </button>
                            </div>
                        </div>

                        <div className="border-t border-slate-200 dark:border-slate-600 my-4 pt-4 space-y-2">
                            <div className="flex justify-between text-sm text-slate-500">
                                <span>Subtotal (Raw Cost)</span>
                                <span>₹{subTotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm text-green-600">
                                <span>Margin ({boq.margin}%)</span>
                                <span>+ ₹{marginAmount.toLocaleString()}</span>
                            </div>
                            {gstEnabled && (
                                <div className="flex justify-between text-sm text-slate-500">
                                    <span>GST (18%)</span>
                                    <span>+ ₹{gstAmount.toLocaleString()}</span>
                                </div>
                            )}
                            <div className="border-t border-dashed border-slate-300 dark:border-slate-600 my-2 pt-2"></div>
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Grand Total</span>
                                <span className="text-2xl font-bold text-indigo-600">₹{Math.round(grandTotal).toLocaleString()}</span>
                            </div>
                        </div>
                        
                        <div className="mt-6 p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-xs text-indigo-700 dark:text-indigo-300 flex gap-2">
                           <InfoIcon />
                           <p>Changing margin affects the final quotation value sent to the client. Ensure market competitiveness.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
)

export default BOQDetails;