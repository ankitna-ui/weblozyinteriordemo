import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
    CheckCircle, Clock, Download, Image as ImageIcon, 
    MessageSquare, CreditCard, ChevronRight, Eye, X, 
    FileText, Calendar, ShieldCheck, AlertCircle, MoreHorizontal 
} from 'lucide-react';

const ClientPortal: React.FC = () => {
  const { projects, invoices } = useData();
  const project = projects[0]; // Simulating "My Project"
  const myInvoices = invoices.filter(i => i.projectId === project?.id);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'designs' | 'financials' | 'documents'>('dashboard');
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  if(!project) return <div className="p-10 text-center">No project found linked to your account.</div>;

  // Mock Design Data for the portal
  const designs = [
      { id: 1, title: 'Living Room View 1', status: 'Pending', img: 'https://picsum.photos/800/600?random=10' },
      { id: 2, title: 'Master Bedroom', status: 'Approved', img: 'https://picsum.photos/800/600?random=11' },
      { id: 3, title: 'Kitchen Layout', status: 'Changes Requested', img: 'https://picsum.photos/800/600?random=12' },
  ];

  const totalBudget = project.budget;
  const totalPaid = myInvoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + i.amount, 0);
  const totalPending = myInvoices.filter(i => i.status === 'Pending').reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="space-y-8 min-h-screen pb-20">
        {/* Immersive Header */}
        <div className="relative h-80 rounded-3xl overflow-hidden shadow-2xl group">
            <img 
                src={project.image} 
                alt="Project Cover" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                    <div>
                        <div className="inline-flex items-center bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-3 py-1 text-xs font-bold text-white mb-3">
                            <ShieldCheck size={12} className="mr-2"/> Verified Project
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{project.name}</h1>
                        <p className="text-slate-300 text-lg flex items-center gap-2">
                             <Calendar size={18}/> Est. Handover: {project.endDate}
                        </p>
                    </div>
                    <button className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-lg flex items-center transform hover:-translate-y-1">
                        <MessageSquare size={20} className="mr-2"/> Contact Project Manager
                    </button>
                </div>
            </div>
        </div>

        {/* Interactive Navigation */}
        <div className="flex overflow-x-auto pb-2 gap-4 border-b border-slate-200 dark:border-slate-700">
            {[
                { id: 'dashboard', label: 'Dashboard', icon: CheckCircle },
                { id: 'designs', label: '3D Designs', icon: ImageIcon },
                { id: 'financials', label: 'Financials', icon: CreditCard },
                { id: 'documents', label: 'Documents', icon: FileText },
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center px-6 py-3 rounded-t-xl font-medium transition-all relative whitespace-nowrap ${
                        activeTab === tab.id 
                        ? 'text-indigo-600 bg-white/50 dark:bg-slate-800/50 border-b-2 border-indigo-600' 
                        : 'text-slate-500 hover:text-slate-700 hover:bg-white/30'
                    }`}
                >
                    <tab.icon size={18} className="mr-2"/> {tab.label}
                </button>
            ))}
        </div>

        {/* --- DASHBOARD TAB --- */}
        {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
                <div className="lg:col-span-2 space-y-8">
                    {/* Live Progress Card */}
                    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Current Phase: Execution</h2>
                            <span className="text-indigo-600 font-bold bg-indigo-50 dark:bg-indigo-900/30 px-4 py-1 rounded-full">{project.progress}% Complete</span>
                        </div>
                        
                        <div className="relative pt-6 pb-2">
                             <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 mb-8">
                                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full relative" style={{ width: `${project.progress}%` }}>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-4 border-purple-500 rounded-full shadow-lg"></div>
                                    <div className="absolute -right-4 -top-8 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded">You are here</div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-4 text-center gap-2">
                                {['Planning', 'Civil Work', 'Interiors', 'Finishing'].map((phase, idx) => (
                                    <div key={idx} className={`flex flex-col items-center ${idx * 25 < project.progress ? 'opacity-100' : 'opacity-40'}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white mb-2 ${idx * 25 < project.progress ? 'bg-indigo-500' : 'bg-slate-400'}`}>
                                            <CheckCircle size={14}/>
                                        </div>
                                        <span className="text-xs font-bold uppercase">{phase}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Action Required */}
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-100 dark:border-orange-800/30 p-6 rounded-3xl shadow-lg flex items-center justify-between">
                         <div className="flex items-center gap-4">
                             <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl animate-pulse">
                                 <AlertCircle size={32}/>
                             </div>
                             <div>
                                 <h3 className="text-lg font-bold text-slate-800 dark:text-white">Action Required: Design Approval</h3>
                                 <p className="text-sm text-slate-500">Please review the latest kitchen renders uploaded yesterday.</p>
                             </div>
                         </div>
                         <button 
                            onClick={() => setActiveTab('designs')}
                            className="px-6 py-3 bg-white dark:bg-slate-800 text-orange-600 font-bold rounded-xl shadow-md hover:bg-orange-50 transition-colors"
                         >
                             Review Now
                         </button>
                    </div>

                    {/* Recent Updates Feed */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 ml-2">Site Updates</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-md">
                                    <img src={`https://picsum.photos/400/300?random=${i+20}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4 text-center">
                                        <p className="font-bold text-sm mb-2">False Ceiling Framework Completed</p>
                                        <span className="text-xs opacity-75">2 days ago</span>
                                    </div>
                                    <div className="absolute bottom-3 right-3 bg-black/60 p-1.5 rounded-lg text-white">
                                        <ImageIcon size={14}/>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    {/* Quick Financial Summary */}
                    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-xl">
                        <h3 className="font-bold text-lg mb-6 flex items-center"><CreditCard size={20} className="mr-2 text-indigo-500"/> Financial Snapshot</h3>
                        <div className="space-y-4">
                             <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
                                 <span className="text-xs text-slate-500 uppercase font-bold">Total Budget</span>
                                 <div className="text-2xl font-bold text-slate-800 dark:text-white">₹{(totalBudget/100000).toFixed(2)} Lakhs</div>
                             </div>
                             <div className="flex gap-4">
                                 <div className="flex-1 p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-100 dark:border-green-800/30">
                                     <span className="text-xs text-green-600 uppercase font-bold">Paid</span>
                                     <div className="text-xl font-bold text-green-700">₹{(totalPaid/100000).toFixed(2)}L</div>
                                 </div>
                                 <div className="flex-1 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-2xl border border-orange-100 dark:border-orange-800/30">
                                     <span className="text-xs text-orange-600 uppercase font-bold">Pending</span>
                                     <div className="text-xl font-bold text-orange-700">₹{(totalPending/100000).toFixed(2)}L</div>
                                 </div>
                             </div>
                             <button 
                                onClick={() => setActiveTab('financials')}
                                className="w-full py-3 mt-2 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 flex justify-center items-center"
                             >
                                 View Details <ChevronRight size={16} className="ml-1"/>
                             </button>
                        </div>
                    </div>

                    {/* Team Contact */}
                    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-xl">
                        <h3 className="font-bold text-lg mb-4">Your Team</h3>
                        <div className="flex items-center gap-4 mb-4 p-3 hover:bg-white/40 rounded-xl cursor-pointer transition-colors">
                            <div className="relative">
                                <img src="https://picsum.photos/100?random=1" className="w-12 h-12 rounded-full object-cover"/>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div>
                                <p className="font-bold text-sm">Rajesh Kumar</p>
                                <p className="text-xs text-slate-500">Project Manager</p>
                            </div>
                            <button className="ml-auto p-2 bg-indigo-100 text-indigo-600 rounded-full hover:bg-indigo-200"><MessageSquare size={16}/></button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* --- DESIGNS TAB --- */}
        {activeTab === 'designs' && (
            <div className="space-y-6 animate-fadeIn">
                 <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Design Gallery</h2>
                        <p className="text-slate-500">Review 3D renders and floor plans.</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-white dark:bg-slate-800 border rounded-lg text-sm font-bold shadow-sm">Floor Plans</button>
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-lg">3D Views</button>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {designs.map(design => (
                         <div key={design.id} className="bg-white/60 dark:bg-slate-800/60 border border-white/20 rounded-2xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all">
                             <div className="relative aspect-video overflow-hidden">
                                 <img src={design.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
                                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                     <button 
                                        onClick={() => setSelectedDesign(design.img)}
                                        className="self-center mb-auto mt-10 bg-white/20 backdrop-blur-md border border-white/50 text-white px-4 py-2 rounded-full font-bold hover:bg-white hover:text-black transition-colors flex items-center"
                                     >
                                         <Eye size={16} className="mr-2"/> View Fullscreen
                                     </button>
                                 </div>
                                 <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${
                                     design.status === 'Approved' ? 'bg-green-500/20 border-green-500 text-green-100' :
                                     design.status === 'Changes Requested' ? 'bg-orange-500/20 border-orange-500 text-orange-100' :
                                     'bg-blue-500/20 border-blue-500 text-blue-100'
                                 }`}>
                                     {design.status}
                                 </div>
                             </div>
                             <div className="p-5">
                                 <h3 className="font-bold text-lg mb-1">{design.title}</h3>
                                 <p className="text-xs text-slate-500 mb-4">Uploaded on Oct 24, 2023</p>
                                 <div className="flex gap-2">
                                     <button className="flex-1 py-2 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-lg text-sm font-bold hover:bg-green-100 transition-colors">Approve</button>
                                     <button className="flex-1 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors">Comment</button>
                                 </div>
                             </div>
                         </div>
                     ))}
                 </div>
            </div>
        )}

        {/* --- FINANCIALS TAB --- */}
        {activeTab === 'financials' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
                 <div className="lg:col-span-2 space-y-6">
                     <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Payment Schedule</h2>
                     
                     <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl overflow-hidden">
                         {myInvoices.map((inv, idx) => (
                             <div key={inv.id} className={`p-6 flex flex-col md:flex-row justify-between items-center gap-4 hover:bg-white/40 transition-colors ${idx !== myInvoices.length - 1 ? 'border-b border-slate-100 dark:border-slate-700' : ''}`}>
                                 <div className="flex items-center gap-4 w-full md:w-auto">
                                     <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${
                                         inv.status === 'Paid' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                                     }`}>
                                         {inv.status === 'Paid' ? <CheckCircle/> : <Clock/>}
                                     </div>
                                     <div>
                                         <h4 className="font-bold text-lg">{inv.milestone}</h4>
                                         <p className="text-sm text-slate-500">Invoice #{inv.id} • Due: {inv.date}</p>
                                     </div>
                                 </div>
                                 
                                 <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                     <div className="text-right">
                                         <div className="font-bold text-xl">₹{inv.amount.toLocaleString()}</div>
                                         <div className={`text-xs font-bold uppercase ${inv.status === 'Paid' ? 'text-green-500' : 'text-orange-500'}`}>{inv.status}</div>
                                     </div>
                                     
                                     {inv.status === 'Pending' || inv.status === 'Overdue' ? (
                                         <button 
                                            onClick={() => setShowPaymentModal(true)}
                                            className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
                                         >
                                             Pay Now
                                         </button>
                                     ) : (
                                        <button className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-500 rounded-xl font-medium flex items-center hover:bg-slate-200">
                                            <Download size={16} className="mr-2"/> Receipt
                                        </button>
                                     )}
                                 </div>
                             </div>
                         ))}
                     </div>
                 </div>

                 <div className="space-y-6">
                     <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
                         <div className="relative z-10">
                             <p className="opacity-80 font-medium mb-1">Total Project Value</p>
                             <h3 className="text-4xl font-bold mb-6">₹{(totalBudget/100000).toFixed(2)} Lakhs</h3>
                             
                             <div className="space-y-3">
                                 <div>
                                     <div className="flex justify-between text-sm mb-1 opacity-90">
                                         <span>Paid</span>
                                         <span>{Math.round((totalPaid/totalBudget)*100)}%</span>
                                     </div>
                                     <div className="w-full bg-black/20 rounded-full h-2">
                                         <div className="bg-green-400 h-2 rounded-full" style={{ width: `${(totalPaid/totalBudget)*100}%` }}></div>
                                     </div>
                                 </div>
                             </div>
                         </div>
                         <CreditCard className="absolute -bottom-4 -right-4 text-white opacity-10" size={120}/>
                     </div>
                 </div>
            </div>
        )}

        {/* --- DOCUMENTS TAB --- */}
        {activeTab === 'documents' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
                 {[
                     { name: 'Final Contract Agreement', type: 'PDF', date: 'Sept 01, 2023', size: '2.4 MB' },
                     { name: 'Floor Plan - AutoCAD', type: 'DWG', date: 'Sept 10, 2023', size: '15 MB' },
                     { name: 'Material Selection Sheet', type: 'XLSX', date: 'Oct 05, 2023', size: '1.1 MB' },
                     { name: 'Electrical Layout v2', type: 'PDF', date: 'Oct 12, 2023', size: '4.5 MB' },
                     { name: 'Warranty Cards', type: 'ZIP', date: 'Pending', size: '-' },
                 ].map((doc, i) => (
                     <div key={i} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all group cursor-pointer">
                         <div className="flex justify-between items-start mb-4">
                             <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                 <FileText size={24}/>
                             </div>
                             <button className="text-slate-400 hover:text-indigo-600"><MoreHorizontal size={20}/></button>
                         </div>
                         <h3 className="font-bold text-lg mb-1 group-hover:text-indigo-600 transition-colors">{doc.name}</h3>
                         <div className="flex justify-between items-center text-sm text-slate-500 mt-4">
                             <span>{doc.date}</span>
                             <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded font-bold">{doc.type}</span>
                         </div>
                         <button className="w-full mt-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                             <Download size={16} className="mr-2"/> Download
                         </button>
                     </div>
                 ))}
             </div>
        )}

        {/* Image Modal */}
        {selectedDesign && (
            <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setSelectedDesign(null)}>
                <button className="absolute top-4 right-4 text-white/50 hover:text-white"><X size={32}/></button>
                <img src={selectedDesign} className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" onClick={e => e.stopPropagation()}/>
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4" onClick={e => e.stopPropagation()}>
                    <button className="bg-green-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-green-700 hover:scale-105 transition-all">Approve Design</button>
                    <button className="bg-white text-black px-6 py-3 rounded-full font-bold shadow-lg hover:bg-slate-200 hover:scale-105 transition-all">Request Changes</button>
                </div>
            </div>
        )}

        {/* Payment Modal Simulation */}
        {showPaymentModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl max-w-md w-full shadow-2xl relative">
                    <button onClick={() => setShowPaymentModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={24}/></button>
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CreditCard size={32}/>
                        </div>
                        <h2 className="text-2xl font-bold">Secure Payment</h2>
                        <p className="text-slate-500">Complete your transaction via gateway</p>
                    </div>
                    
                    <div className="space-y-4 mb-8">
                        <div className="p-4 border border-indigo-100 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-800 rounded-xl flex justify-between items-center">
                            <span className="font-medium text-indigo-900 dark:text-indigo-100">Amount to Pay</span>
                            <span className="font-bold text-xl text-indigo-700 dark:text-indigo-300">₹5,00,000</span>
                        </div>
                        <button className="w-full py-3 bg-black text-white rounded-xl font-bold flex items-center justify-center hover:opacity-80">
                            Pay via UPI / NetBanking
                        </button>
                        <button className="w-full py-3 border border-slate-200 rounded-xl font-bold flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700">
                            Credit / Debit Card
                        </button>
                    </div>
                    
                    <p className="text-center text-xs text-slate-400 flex items-center justify-center">
                        <ShieldCheck size={12} className="mr-1"/> 256-bit SSL Encrypted Payment
                    </p>
                </div>
            </div>
        )}

    </div>
  );
};

export default ClientPortal;