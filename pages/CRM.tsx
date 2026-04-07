import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Lead } from '../types';
import { Plus, Phone, Mail, ArrowRight, Trash2, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CRM: React.FC = () => {
  const { leads, addLead, deleteLead, convertLeadToProject, updateLead } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  
  // New Lead Form State
  const [newLead, setNewLead] = useState<Partial<Lead>>({
      clientName: '', phone: '', email: '', budget: 0, source: 'Instagram', status: 'New', activities: [], engagementScore: 10
  });

  const handleAdd = (e: React.FormEvent) => {
      e.preventDefault();
      if(newLead.clientName) {
          addLead({ 
              id: Date.now().toString(), 
              lastContact: new Date().toISOString().split('T')[0],
              ...newLead 
            } as Lead);
          setIsModalOpen(false);
          setNewLead({ clientName: '', phone: '', email: '', budget: 0, activities: [], engagementScore: 10 });
      }
  };

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'New': return 'bg-blue-100 text-blue-700';
          case 'Won': return 'bg-green-100 text-green-700';
          case 'Lost': return 'bg-red-100 text-red-700';
          default: return 'bg-yellow-100 text-yellow-700';
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Lead Management</h1>
            <p className="text-slate-500">Track and convert your potential clients.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center shadow-lg shadow-indigo-500/30 transition-all">
            <Plus size={18} className="mr-2"/> Add New Lead
        </button>
      </div>

      {/* Kanban / List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leads.map(lead => (
              <div key={lead.id} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-white/20 p-5 rounded-2xl shadow-md hover:shadow-xl transition-all group relative">
                  
                  {/* Top Action Bar */}
                  <div className="flex justify-between items-start mb-4">
                      <div>
                          <h3 onClick={() => navigate(`/crm/${lead.id}`)} className="text-lg font-bold text-slate-800 dark:text-white cursor-pointer hover:text-indigo-600 flex items-center gap-2">
                              {lead.clientName}
                              <ExternalLink size={14} className="opacity-0 group-hover:opacity-50" />
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(lead.status)}`}>{lead.status}</span>
                      </div>
                      <button onClick={() => deleteLead(lead.id)} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16}/></button>
                  </div>
                  
                  <div onClick={() => navigate(`/crm/${lead.id}`)} className="cursor-pointer">
                    <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-6">
                        <div className="flex items-center"><Phone size={14} className="mr-2"/> {lead.phone}</div>
                        <div className="flex items-center"><Mail size={14} className="mr-2"/> {lead.email}</div>
                        <div className="font-semibold text-indigo-600">Budget: ₹{(lead.budget/100000).toFixed(1)} Lakhs</div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                      <select 
                        value={lead.status} 
                        onChange={(e) => updateLead(lead.id, { status: e.target.value as any })}
                        className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs p-2"
                      >
                          <option value="New">New</option>
                          <option value="Site Visit">Site Visit</option>
                          <option value="Proposal Sent">Proposal Sent</option>
                          <option value="Negotiation">Negotiation</option>
                          <option value="Won">Won</option>
                          <option value="Lost">Lost</option>
                      </select>
                      {lead.status === 'Won' ? (
                          <button onClick={() => convertLeadToProject(lead.id)} className="flex-1 bg-green-600 text-white text-xs rounded-lg py-2 hover:bg-green-700 flex justify-center items-center">
                              Converted
                          </button>
                      ) : (
                        <button onClick={() => {
                            updateLead(lead.id, { status: 'Won' });
                            convertLeadToProject(lead.id);
                        }} className="flex-1 bg-indigo-600 text-white text-xs rounded-lg py-2 hover:bg-indigo-700 flex justify-center items-center">
                            Convert <ArrowRight size={12} className="ml-1"/>
                        </button>
                      )}
                  </div>
              </div>
          ))}
      </div>

      {/* Add Lead Modal */}
      {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                  <h2 className="text-2xl font-bold mb-6">Add New Lead</h2>
                  <form onSubmit={handleAdd} className="space-y-4">
                      <input type="text" placeholder="Client Name" className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700" value={newLead.clientName} onChange={e => setNewLead({...newLead, clientName: e.target.value})} required />
                      <input type="text" placeholder="Phone" className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700" value={newLead.phone} onChange={e => setNewLead({...newLead, phone: e.target.value})} required />
                      <input type="email" placeholder="Email" className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700" value={newLead.email} onChange={e => setNewLead({...newLead, email: e.target.value})} />
                      <input type="number" placeholder="Budget (₹)" className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700" value={newLead.budget || ''} onChange={e => setNewLead({...newLead, budget: Number(e.target.value)})} />
                      <div className="flex justify-end space-x-3 mt-6">
                          <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-500/30">Add Lead</button>
                      </div>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

export default CRM;