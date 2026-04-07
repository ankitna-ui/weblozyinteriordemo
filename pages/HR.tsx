import React from 'react';
import { useData } from '../context/DataContext';
import { User, Check, X } from 'lucide-react';

const HR: React.FC = () => {
  const { employees } = useData();

  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-bold text-slate-800 dark:text-white">HR & Team</h1>
       
       <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl overflow-hidden">
           <div className="overflow-x-auto">
               <table className="w-full text-left min-w-[600px]">
                   <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 font-medium">
                       <tr>
                           <th className="p-5">Employee</th>
                           <th className="p-5">Role</th>
                           <th className="p-5">Status Today</th>
                           <th className="p-5 text-right">Salary (Monthly)</th>
                       </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                       {employees.map(emp => (
                           <tr key={emp.id} className="hover:bg-white/40 dark:hover:bg-slate-700/30">
                               <td className="p-5 flex items-center font-medium">
                                   <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mr-3 text-slate-600"><User size={16}/></div>
                                   {emp.name}
                               </td>
                               <td className="p-5 text-slate-600">{emp.role}</td>
                               <td className="p-5">
                                   {emp.status === 'Present' ? (
                                       <span className="flex items-center text-green-600 text-sm font-bold"><Check size={16} className="mr-1"/> Present</span>
                                   ) : (
                                       <span className="flex items-center text-red-500 text-sm font-bold"><X size={16} className="mr-1"/> Absent</span>
                                   )}
                               </td>
                               <td className="p-5 text-right font-mono">₹{emp.salary.toLocaleString()}</td>
                           </tr>
                       ))}
                   </tbody>
               </table>
           </div>
       </div>
    </div>
  );
};

export default HR;