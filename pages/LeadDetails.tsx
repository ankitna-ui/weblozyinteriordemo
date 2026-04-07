import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { 
  Phone, MessageCircle, Mail, Calendar, Mic, Send, X, 
  ArrowLeft, Clock, PhoneCall, Check, User, Info, MoreHorizontal 
} from 'lucide-react';

const LeadDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { leads, updateLead, addLeadActivity } = useData();
  const lead = leads.find(l => l.id === id);

  const [activeTab, setActiveTab] = useState<'timeline' | 'info'>('timeline');
  const [whatsappMsg, setWhatsappMsg] = useState('');
  
  // IVR / Calling State
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected' | 'ended'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const timerRef = useRef<any>(null);

  useEffect(() => {
      if (callState === 'connected') {
          timerRef.current = setInterval(() => {
              setCallDuration(prev => prev + 1);
          }, 1000);
      } else {
          if (timerRef.current) clearInterval(timerRef.current);
      }
      return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [callState]);

  if (!lead) return <div>Lead not found</div>;

  const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartCall = () => {
      setCallState('calling');
      setTimeout(() => setCallState('connected'), 2000); // Simulate connection after 2s
  };

  const handleEndCall = (outcome: 'Connected' | 'Busy' | 'Missed' | 'Voicemail') => {
      setCallState('ended');
      addLeadActivity(lead.id, {
          id: Date.now().toString(),
          type: 'call',
          content: `IVR Outbound Call - ${outcome}`,
          duration: formatTime(callDuration),
          outcome: outcome,
          timestamp: new Date().toLocaleString(),
          direction: 'outbound'
      });
      setCallDuration(0);
      setTimeout(() => setCallState('idle'), 2000);
  };

  const handleSendWhatsapp = () => {
      if (!whatsappMsg.trim()) return;
      addLeadActivity(lead.id, {
          id: Date.now().toString(),
          type: 'whatsapp',
          content: whatsappMsg,
          timestamp: new Date().toLocaleString(),
          direction: 'outbound'
      });
      setWhatsappMsg('');
  };

  return (
    <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
       {/* Header */}
       <div className="flex items-center justify-between bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-sm">
           <div className="flex items-center space-x-4">
               <button onClick={() => navigate('/crm')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full">
                   <ArrowLeft size={20} />
               </button>
               <div>
                   <h1 className="text-xl font-bold flex items-center gap-2">
                       {lead.clientName}
                       <span className={`text-xs px-2 py-0.5 rounded-full ${lead.status === 'New' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                           {lead.status}
                       </span>
                   </h1>
                   <p className="text-sm text-slate-500">Last contact: {lead.lastContact}</p>
               </div>
           </div>
           <div className="flex items-center space-x-3">
                <div className="text-right mr-4 hidden md:block">
                    <p className="text-xs text-slate-500 uppercase font-bold">Engagement Score</p>
                    <div className="flex items-center justify-end space-x-2">
                        <div className="w-24 bg-slate-200 rounded-full h-2">
                            <div className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full" style={{ width: `${lead.engagementScore}%`}}></div>
                        </div>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{lead.engagementScore}</span>
                    </div>
                </div>
               <button className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium hover:shadow-md transition-shadow">
                   Edit Lead
               </button>
               <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/30">
                   Convert to Project
               </button>
           </div>
       </div>

       <div className="flex flex-col lg:flex-row gap-6 flex-1 overflow-hidden">
           {/* Left Panel: Info & Stats */}
           <div className="w-full lg:w-1/4 space-y-4 overflow-y-auto pr-1">
               <div className="bg-white/60 dark:bg-slate-800/60 p-5 rounded-2xl border border-white/20">
                   <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Client Details</h3>
                   <div className="space-y-4">
                       <div className="flex items-start space-x-3">
                           <Phone size={18} className="text-indigo-500 mt-1" />
                           <div>
                               <p className="text-xs text-slate-400">Phone</p>
                               <p className="font-medium">{lead.phone}</p>
                           </div>
                       </div>
                       <div className="flex items-start space-x-3">
                           <Mail size={18} className="text-indigo-500 mt-1" />
                           <div>
                               <p className="text-xs text-slate-400">Email</p>
                               <p className="font-medium break-all">{lead.email}</p>
                           </div>
                       </div>
                       <div className="flex items-start space-x-3">
                           <Info size={18} className="text-indigo-500 mt-1" />
                           <div>
                               <p className="text-xs text-slate-400">Source</p>
                               <p className="font-medium">{lead.source}</p>
                           </div>
                       </div>
                        <div className="flex items-start space-x-3">
                           <Check size={18} className="text-indigo-500 mt-1" />
                           <div>
                               <p className="text-xs text-slate-400">Budget</p>
                               <p className="font-medium font-mono">₹{(lead.budget/100000).toFixed(2)} L</p>
                           </div>
                       </div>
                   </div>
               </div>
               
               <div className="bg-white/60 dark:bg-slate-800/60 p-5 rounded-2xl border border-white/20">
                   <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Quick Notes</h3>
                   <textarea className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Add private notes here..."></textarea>
               </div>
           </div>

           {/* Middle Panel: Timeline / Activity Feed */}
           <div className="w-full lg:w-2/4 bg-white/70 dark:bg-slate-800/70 rounded-2xl border border-white/20 flex flex-col overflow-hidden">
               <div className="flex border-b border-slate-200 dark:border-slate-700">
                   <button 
                    onClick={() => setActiveTab('timeline')}
                    className={`flex-1 py-3 text-sm font-medium ${activeTab === 'timeline' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/10' : 'text-slate-500'}`}
                   >
                       Activity Timeline
                   </button>
                   <button 
                    onClick={() => setActiveTab('info')}
                    className={`flex-1 py-3 text-sm font-medium ${activeTab === 'info' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/10' : 'text-slate-500'}`}
                   >
                       Requirements & Files
                   </button>
               </div>

               <div className="flex-1 overflow-y-auto p-6 space-y-6">
                   {activeTab === 'timeline' ? (
                       lead.activities.length === 0 ? (
                           <div className="text-center text-slate-400 mt-10">No activity yet. Start a call or send a message.</div>
                       ) : (
                           lead.activities.map(act => (
                               <div key={act.id} className="flex gap-4">
                                   <div className="flex flex-col items-center">
                                       <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 
                                            ${act.type === 'call' ? 'bg-green-100 text-green-600' : 
                                              act.type === 'whatsapp' ? 'bg-teal-100 text-teal-600' : 
                                              act.type === 'email' ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>
                                            {act.type === 'call' && <Phone size={14} />}
                                            {act.type === 'whatsapp' && <MessageCircle size={14} />}
                                            {act.type === 'email' && <Mail size={14} />}
                                            {act.type === 'system' && <Info size={14} />}
                                       </div>
                                       <div className="w-0.5 h-full bg-slate-200 dark:bg-slate-700 -mt-2"></div>
                                   </div>
                                   <div className="flex-1 pb-6">
                                       <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm">
                                           <div className="flex justify-between items-start mb-1">
                                               <span className="font-semibold text-sm capitalize">{act.type} {act.direction && `(${act.direction})`}</span>
                                               <span className="text-xs text-slate-400">{act.timestamp}</span>
                                           </div>
                                           <p className="text-sm text-slate-600 dark:text-slate-300">{act.content}</p>
                                           {act.type === 'call' && (
                                               <div className="mt-2 flex gap-2 text-xs">
                                                   <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">Duration: {act.duration}</span>
                                                   <span className={`px-2 py-0.5 rounded ${act.outcome === 'Connected' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{act.outcome}</span>
                                               </div>
                                           )}
                                       </div>
                                   </div>
                               </div>
                           ))
                       )
                   ) : (
                       <div className="text-center text-slate-400">Additional info placeholder</div>
                   )}
               </div>
           </div>

           {/* Right Panel: Action Console (IVR & WhatsApp) */}
           <div className="w-full lg:w-1/4 flex flex-col gap-4">
               
               {/* IVR Panel */}
               <div className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ${callState !== 'idle' ? 'ring-2 ring-green-500' : ''}`}>
                   <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                       <h3 className="font-bold text-sm flex items-center"><PhoneCall size={16} className="mr-2 text-indigo-500"/> IVR Dialer</h3>
                       {callState === 'idle' && <span className="text-xs text-green-600 font-medium px-2 py-1 bg-green-100 rounded-full">Ready</span>}
                   </div>
                   
                   <div className="p-6 flex flex-col items-center justify-center min-h-[180px]">
                       {callState === 'idle' ? (
                           <div className="w-full text-center">
                               <div className="text-2xl font-bold mb-1">{lead.phone}</div>
                               <p className="text-xs text-slate-500 mb-6">Click to dial customer via cloud telephony</p>
                               <button onClick={handleStartCall} className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-500/30 flex items-center justify-center transition-all hover:scale-105">
                                   <Phone size={20} className="mr-2" /> Call Now
                               </button>
                           </div>
                       ) : (
                           <div className="w-full text-center animate-fadeIn">
                               <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center relative">
                                    <div className="absolute w-full h-full rounded-full border-4 border-green-500 animate-ping opacity-20"></div>
                                    <User size={40} className="text-slate-400" />
                               </div>
                               <h3 className="text-lg font-bold mb-1">{lead.clientName}</h3>
                               <p className="text-green-500 font-mono text-xl mb-6">{callState === 'calling' ? 'Calling...' : formatTime(callDuration)}</p>
                               
                               <div className="grid grid-cols-2 gap-3">
                                   {callState === 'connected' ? (
                                       <>
                                         <button onClick={() => handleEndCall('Connected')} className="py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 col-span-2">
                                            End Call & Log
                                         </button>
                                       </>
                                   ) : (
                                       <button onClick={() => setCallState('idle')} className="py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 col-span-2">
                                           Cancel
                                       </button>
                                   )}
                               </div>
                           </div>
                       )}
                   </div>
               </div>

               {/* WhatsApp Panel */}
               <div className="flex-1 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg flex flex-col overflow-hidden">
                   <div className="p-4 bg-[#075E54] text-white flex justify-between items-center">
                       <h3 className="font-bold text-sm flex items-center"><MessageCircle size={16} className="mr-2"/> WhatsApp Business</h3>
                   </div>
                   
                   <div className="flex-1 bg-[#ECE5DD] dark:bg-slate-900 p-4 overflow-y-auto space-y-3">
                       {/* Chat Simulation History */}
                       <div className="flex justify-center"><span className="text-[10px] bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">Today</span></div>
                       {lead.activities.filter(a => a.type === 'whatsapp').map(msg => (
                           <div key={msg.id} className={`flex ${msg.direction === 'outbound' ? 'justify-end' : 'justify-start'}`}>
                               <div className={`max-w-[80%] p-3 rounded-lg text-sm shadow-sm ${msg.direction === 'outbound' ? 'bg-[#DCF8C6] dark:bg-teal-900 text-slate-800 dark:text-teal-100 rounded-tr-none' : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'}`}>
                                   {msg.content}
                                   <div className="text-[10px] text-right mt-1 opacity-70 flex justify-end items-center gap-1">
                                       {msg.timestamp.split(',')[1]} 
                                       {msg.direction === 'outbound' && <Check size={10} />}
                                   </div>
                               </div>
                           </div>
                       ))}
                   </div>

                   <div className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                       <div className="flex gap-2 mb-2 overflow-x-auto pb-2 scrollbar-hide">
                           {['Send Brochure', 'Meeting Request', 'Follow up'].map(template => (
                               <button 
                                key={template}
                                onClick={() => setWhatsappMsg(template === 'Send Brochure' ? 'Hello! Here is our latest interior portfolio PDF.' : `Hi ${lead.clientName}, can we schedule a call?`)}
                                className="whitespace-nowrap px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-full border border-slate-200 dark:border-slate-600 hover:bg-slate-200 transition-colors"
                               >
                                   {template}
                               </button>
                           ))}
                       </div>
                       <div className="flex items-center gap-2">
                           <input 
                            value={whatsappMsg}
                            onChange={(e) => setWhatsappMsg(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendWhatsapp()}
                            type="text" 
                            placeholder="Type a message..." 
                            className="flex-1 bg-slate-100 dark:bg-slate-900 border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-teal-500 outline-none" 
                           />
                           <button onClick={handleSendWhatsapp} className="p-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 shadow-lg">
                               <Send size={18} />
                           </button>
                       </div>
                   </div>
               </div>

           </div>
       </div>
    </div>
  );
};

export default LeadDetails;