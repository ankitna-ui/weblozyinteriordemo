import React from 'react';
import { useData } from '../context/DataContext';
import { BOQ } from '../types';
import { FileText, Plus, Search, Filter, ArrowUpRight, Clock, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BOQPage: React.FC = () => {
  const { boqs, projects, updateBOQ } = useData();
  const navigate = useNavigate();

  const handleCreateNew = () => {
      const newId = Date.now().toString();
      const newBoq: BOQ = { 
          id: newId, 
          items: [], 
          totalAmount: 0, 
          margin: 20, 
          version: 1, 
          status: 'Draft' 
      };
      updateBOQ(newId, newBoq);
      navigate(`/boq/${newId}`);
  };

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'Approved': return 'bg-green-100 text-green-700 border-green-200';
          case 'Sent': return 'bg-blue-100 text-blue-700 border-blue-200';
          case 'Draft': return 'bg-slate-100 text-slate-700 border-slate-200';
          default: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      }
  };

  // Stats calculation
  const totalValue = boqs.reduce((acc, b) => acc + (b.totalAmount * (1 + b.margin/100)), 0);
  const approvedCount = boqs.filter(b => b.status === 'Approved').length;
  const draftCount = boqs.filter(b => b.status === 'Draft').length;

  return (
    <div className="space-y-8">
       {/* Header & Actions */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Estimates & BOQ</h1>
                <p className="text-slate-500">Create, track and manage client quotations.</p>
            </div>
            <div className="flex gap-3">
                <button className="px-4 py-2 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center hover:bg-slate-50 dark:hover:bg-slate-700">
                    <Filter size={18} className="mr-2"/> Filter
                </button>
                <button 
                  onClick={handleCreateNew}
                  className="bg-indigo-600 text-white px-5 py-2 rounded-lg shadow-lg flex items-center hover:bg-indigo-700 transition-all transform hover:scale-105"
                >
                    <Plus size={18} className="mr-2" /> Create Estimate
                </button>
            </div>
       </div>

       {/* Stats Row */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
                <div className="relative z-10">
                    <p className="text-indigo-100 font-medium mb-1">Total Pipeline Value</p>
                    <h3 className="text-3xl font-bold">₹{(totalValue/100000).toFixed(2)} Lakhs</h3>
                    <div className="mt-4 flex items-center text-xs bg-white/20 w-fit px-2 py-1 rounded-lg">
                        <ArrowUpRight size={14} className="mr-1"/> +12% vs last month
                    </div>
                </div>
                <FileText className="absolute bottom-4 right-4 text-white opacity-20 transform group-hover:scale-125 transition-transform" size={80} />
           </div>

           <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg flex flex-col justify-between group hover:border-indigo-500/50 transition-colors">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">Pending Approvals</p>
                        <h3 className="text-3xl font-bold text-slate-800 dark:text-white">{boqs.length - approvedCount}</h3>
                    </div>
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-xl"><Clock size={24}/></div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-4">
                    <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                </div>
           </div>

           <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg flex flex-col justify-between group hover:border-green-500/50 transition-colors">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">Approved Estimates</p>
                        <h3 className="text-3xl font-bold text-slate-800 dark:text-white">{approvedCount}</h3>
                    </div>
                    <div className="p-3 bg-green-100 text-green-600 rounded-xl"><CheckCircle size={24}/></div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-4">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${(approvedCount/boqs.length)*100}%` }}></div>
                </div>
           </div>
       </div>

       {/* Search Bar */}
       <div className="relative">
           <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20}/>
           <input 
            type="text" 
            placeholder="Search estimates by client name, project ID or tags..." 
            className="w-full pl-12 pr-4 py-3 bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
           />
       </div>

       {/* Estimates Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {boqs.map(boq => (
               <div 
                key={boq.id} 
                onClick={() => navigate(`/boq/${boq.id}`)}
                className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col h-full"
               >
                   <div className="flex justify-between items-start mb-4">
                       <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                           <FileText size={24}/>
                       </div>
                       <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(boq.status)}`}>
                           {boq.status}
                       </span>
                   </div>
                   
                   <div className="flex-1">
                       <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1 group-hover:text-indigo-600 transition-colors">
                           {boq.projectId ? `Project #${boq.projectId}` : 'New Estimate'}
                       </h3>
                       <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                           Version {boq.version} • {boq.items.length} Items
                       </p>
                       
                       <div className="border-t border-slate-100 dark:border-slate-700 pt-4 mt-2">
                           <div className="flex justify-between items-center">
                               <span className="text-xs text-slate-400 uppercase font-semibold">Total Value</span>
                               <span className="text-xl font-bold text-slate-800 dark:text-slate-200">
                                   ₹{Math.round(boq.totalAmount * (1 + boq.margin/100)).toLocaleString()}
                               </span>
                           </div>
                       </div>
                   </div>
               </div>
           ))}
           
           {/* Add New Placeholder Card */}
           <button 
            onClick={handleCreateNew}
            className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 transition-all h-full min-h-[200px]"
           >
               <Plus size={40} className="mb-2"/>
               <span className="font-medium">Create New Estimate</span>
           </button>
       </div>
    </div>
  );
};

export default BOQPage;