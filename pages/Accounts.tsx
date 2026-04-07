import React from 'react';
import { useData } from '../context/DataContext';
import { IndianRupee, FileText, Download } from 'lucide-react';

const Accounts: React.FC = () => {
  const { invoices } = useData();

  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Accounts & Billing</h1>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
           <div className="bg-green-100 p-4 rounded-xl border border-green-200">
               <span className="text-green-800 text-sm">Collected</span>
               <h3 className="text-2xl font-bold text-green-900">₹{invoices.filter(i => i.status === 'Paid').reduce((a,b)=>a+b.amount,0).toLocaleString()}</h3>
           </div>
           <div className="bg-yellow-100 p-4 rounded-xl border border-yellow-200">
               <span className="text-yellow-800 text-sm">Pending</span>
               <h3 className="text-2xl font-bold text-yellow-900">₹{invoices.filter(i => i.status === 'Pending').reduce((a,b)=>a+b.amount,0).toLocaleString()}</h3>
           </div>
           <div className="bg-red-100 p-4 rounded-xl border border-red-200">
               <span className="text-red-800 text-sm">Overdue</span>
               <h3 className="text-2xl font-bold text-red-900">₹{invoices.filter(i => i.status === 'Overdue').reduce((a,b)=>a+b.amount,0).toLocaleString()}</h3>
           </div>
       </div>
       
       <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl overflow-hidden">
           <div className="overflow-x-auto">
               <table className="w-full text-left min-w-[700px]">
                   <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 font-medium">
                       <tr>
                           <th className="p-5">Invoice ID</th>
                           <th className="p-5">Project ID</th>
                           <th className="p-5">Milestone</th>
                           <th className="p-5">Amount</th>
                           <th className="p-5">Status</th>
                           <th className="p-5 text-right">Action</th>
                       </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                       {invoices.map(inv => (
                           <tr key={inv.id} className="hover:bg-white/40 dark:hover:bg-slate-700/30">
                               <td className="p-5 font-mono text-xs">{inv.id.toUpperCase()}</td>
                               <td className="p-5 text-sm">#{inv.projectId}</td>
                               <td className="p-5 font-medium">{inv.milestone}</td>
                               <td className="p-5 font-bold">₹{inv.amount.toLocaleString()}</td>
                               <td className="p-5">
                                   <span className={`px-2 py-1 rounded text-xs font-bold ${
                                       inv.status === 'Paid' ? 'bg-green-100 text-green-600' :
                                       inv.status === 'Overdue' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                   }`}>{inv.status}</span>
                               </td>
                               <td className="p-5 text-right">
                                   <button className="text-slate-400 hover:text-indigo-600"><Download size={18}/></button>
                               </td>
                           </tr>
                       ))}
                   </tbody>
               </table>
           </div>
       </div>
    </div>
  );
};

export default Accounts;