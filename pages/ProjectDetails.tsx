import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Task } from '../types';
import { 
  ArrowLeft, Calendar, User, Clock, CheckCircle, Plus, 
  MoreHorizontal, Layout, Image as ImageIcon, DollarSign, 
  BarChart, Paperclip, AlertCircle, TrendingUp
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip } from 'recharts';

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects, updateProject, addTaskToProject } = useData();
  const project = projects.find(p => p.id === id);

  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'gallery' | 'finance'>('overview');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  if (!project) return <div>Project not found</div>;

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      updateProject(project.id, { status: e.target.value as any });
  };

  const handleTaskDrop = (taskId: string, newStatus: Task['status']) => {
      const updatedTasks = project.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t);
      updateProject(project.id, { tasks: updatedTasks });
  };

  const handleAddTask = () => {
      if(!newTaskTitle.trim()) return;
      addTaskToProject(project.id, {
          id: Date.now().toString(),
          title: newTaskTitle,
          status: 'Pending',
          assignedTo: 'Unassigned',
          dueDate: new Date().toISOString().split('T')[0],
          priority: 'Medium'
      });
      setNewTaskTitle('');
  };

  const budgetData = [
      { name: 'Spent', value: project.spent },
      { name: 'Remaining', value: project.budget - project.spent }
  ];
  const COLORS = ['#ef4444', '#10b981'];

  // Kanban Components
  const KanbanColumn = ({ title, status, color }: { title: string, status: Task['status'], color: string }) => {
      const tasksInCol = project.tasks.filter(t => t.status === status);
      return (
          <div className="flex-1 min-w-[280px] bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-800 flex flex-col h-full">
              <div className={`flex justify-between items-center mb-4 pb-2 border-b border-${color}-200`}>
                  <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full bg-${color}-500`}></div> {title}
                  </h3>
                  <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-full">{tasksInCol.length}</span>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto">
                  {tasksInCol.map(task => (
                      <div key={task.id} className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 group hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing">
                          <div className="flex justify-between items-start mb-2">
                              <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                  task.priority === 'High' ? 'bg-red-100 text-red-600' : 
                                  task.priority === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                              }`}>{task.priority}</span>
                              <button className="text-slate-400 hover:text-indigo-600"><MoreHorizontal size={14}/></button>
                          </div>
                          <p className="text-sm font-medium mb-3">{task.title}</p>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                              <div className="flex items-center gap-1"><User size={12}/> {task.assignedTo}</div>
                              <div className="flex items-center gap-1"><Clock size={12}/> {task.dueDate}</div>
                          </div>
                          
                          {/* Simple Move Buttons for Demo (Drag n Drop simulation) */}
                          <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-700 flex gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
                              {status !== 'Pending' && <button onClick={() => handleTaskDrop(task.id, 'Pending')} className="text-[10px] bg-slate-100 dark:bg-slate-700 px-1 rounded hover:bg-slate-200">Todo</button>}
                              {status !== 'In Progress' && <button onClick={() => handleTaskDrop(task.id, 'In Progress')} className="text-[10px] bg-blue-100 dark:bg-blue-900 text-blue-700 px-1 rounded hover:bg-blue-200">Prog</button>}
                              {status !== 'Completed' && <button onClick={() => handleTaskDrop(task.id, 'Completed')} className="text-[10px] bg-green-100 dark:bg-green-900 text-green-700 px-1 rounded hover:bg-green-200">Done</button>}
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      );
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-sm">
           <div className="flex items-center gap-4">
               <button onClick={() => navigate('/projects')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full">
                   <ArrowLeft size={20} />
               </button>
               <div>
                   <h1 className="text-2xl font-bold flex items-center gap-2">
                       {project.name}
                   </h1>
                   <p className="text-sm text-slate-500 flex items-center gap-4 mt-1">
                       <span className="flex items-center gap-1"><User size={14}/> {project.clientName}</span>
                       <span className="flex items-center gap-1"><Calendar size={14}/> Due: {project.endDate}</span>
                   </p>
               </div>
           </div>
           
           <div className="flex items-center gap-4">
               <div className="flex flex-col items-end">
                   <span className="text-xs text-slate-500 uppercase font-bold">Project Status</span>
                   <select 
                        value={project.status} 
                        onChange={handleStatusChange}
                        className="bg-slate-100 dark:bg-slate-900 border-none text-sm font-bold rounded-lg py-1 px-3 focus:ring-2 focus:ring-indigo-500"
                    >
                       <option value="Planning">Planning</option>
                       <option value="Execution">Execution</option>
                       <option value="Finishing">Finishing</option>
                       <option value="Handover">Handover</option>
                       <option value="Delayed">Delayed</option>
                   </select>
               </div>
               <div className="w-px h-10 bg-slate-200 dark:bg-slate-700 mx-2"></div>
               <div className="text-center">
                   <div className="text-2xl font-bold text-indigo-600">{project.progress}%</div>
                   <div className="text-xs text-slate-400">Complete</div>
               </div>
           </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-700">
           {[
               { id: 'overview', icon: Layout, label: 'Overview' },
               { id: 'tasks', icon: CheckCircle, label: 'Tasks Board' },
               { id: 'gallery', icon: ImageIcon, label: 'Site Gallery' },
               { id: 'finance', icon: DollarSign, label: 'Budget & BOQ' }
           ].map(tab => (
               <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id as any)}
                   className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                       activeTab === tab.id 
                       ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/10' 
                       : 'border-transparent text-slate-500 hover:text-slate-700'
                   }`}
               >
                   <tab.icon size={16} className="mr-2"/> {tab.label}
               </button>
           ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto pt-4">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                      {/* Gantt / Timeline Placeholder */}
                      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg">
                          <h3 className="font-bold text-lg mb-4 flex items-center"><BarChart size={18} className="mr-2"/> Project Timeline</h3>
                          <div className="space-y-4">
                               {['Planning', 'Demolition', 'Civil Work', 'Electrical', 'Plumbing', 'Flooring', 'Finishing'].map((phase, i) => (
                                   <div key={i} className="relative pt-1">
                                       <div className="flex mb-2 items-center justify-between">
                                           <div>
                                               <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full bg-indigo-200 text-indigo-600">
                                                   Phase {i+1}
                                               </span>
                                           </div>
                                           <div className="text-right">
                                               <span className="text-xs font-semibold inline-block text-indigo-600">
                                                   {phase}
                                               </span>
                                           </div>
                                       </div>
                                       <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                                           <div style={{ width: `${Math.max(0, project.progress - (i * 15))}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500"></div>
                                       </div>
                                   </div>
                               ))}
                          </div>
                      </div>
                  </div>

                  <div className="space-y-6">
                      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg">
                          <h3 className="font-bold text-lg mb-4">Team Members</h3>
                          <div className="flex -space-x-2 overflow-hidden mb-4">
                              {[1,2,3,4].map(i => (
                                  <img key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-white dark:ring-slate-800" src={`https://picsum.photos/100?random=${i}`} alt=""/>
                              ))}
                              <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold ring-2 ring-white text-slate-600">+2</div>
                          </div>
                          <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-sm text-slate-500 hover:bg-slate-50">Manage Team</button>
                      </div>
                      
                      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg">
                          <h3 className="font-bold text-lg mb-4">Project Files</h3>
                          <div className="space-y-3">
                              {['Contract.pdf', 'FloorPlan_v2.dwg', 'Electrical_Layout.pdf'].map(file => (
                                  <div key={file} className="flex items-center justify-between p-3 bg-white/40 dark:bg-slate-700/40 rounded-lg">
                                      <div className="flex items-center gap-3">
                                          <Paperclip size={16} className="text-slate-400"/>
                                          <span className="text-sm font-medium">{file}</span>
                                      </div>
                                      <button className="text-indigo-600 text-xs hover:underline">Download</button>
                                  </div>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>
          )}

          {/* TASKS TAB (KANBAN) */}
          {activeTab === 'tasks' && (
              <div className="h-full flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                      <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                            placeholder="Add quick task..." 
                            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                          <button onClick={handleAddTask} className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700"><Plus size={20}/></button>
                      </div>
                      <div className="flex items-center gap-2">
                          <span className="text-sm text-slate-500">Filter by:</span>
                          <select className="bg-transparent border-none text-sm font-bold text-slate-700 dark:text-slate-300"><option>All Members</option></select>
                      </div>
                  </div>
                  
                  <div className="flex-1 overflow-x-auto pb-4">
                      <div className="flex gap-4 h-full min-w-max">
                          <KanbanColumn title="To Do" status="Pending" color="slate" />
                          <KanbanColumn title="In Progress" status="In Progress" color="blue" />
                          <KanbanColumn title="Review" status="Review" color="orange" />
                          <KanbanColumn title="Completed" status="Completed" color="green" />
                      </div>
                  </div>
              </div>
          )}

          {/* GALLERY TAB */}
          {activeTab === 'gallery' && (
              <div className="space-y-6">
                  <div className="flex justify-between items-center">
                      <h3 className="font-bold text-xl">Site Progress Images</h3>
                      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center shadow-lg hover:bg-indigo-700">
                          <Plus size={18} className="mr-2"/> Upload Photos
                      </button>
                  </div>
                  
                  {project.gallery && project.gallery.length > 0 ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {project.gallery.map((img, idx) => (
                              <div key={idx} className="group relative aspect-square bg-slate-100 rounded-xl overflow-hidden shadow-sm">
                                  <img src={img} alt={`Site ${idx}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                      <button className="text-white border border-white px-3 py-1 rounded-lg hover:bg-white hover:text-black transition-colors">View</button>
                                  </div>
                              </div>
                          ))}
                          {/* Placeholders for demo effect */}
                          {[1,2,3].map(i => (
                              <div key={`p-${i}`} className="group relative aspect-square bg-slate-100 rounded-xl overflow-hidden shadow-sm">
                                  <img src={`https://picsum.photos/400/400?random=${i+10}`} alt="Site placeholder" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                      <button className="text-white border border-white px-3 py-1 rounded-lg hover:bg-white hover:text-black transition-colors">View</button>
                                  </div>
                              </div>
                          ))}
                      </div>
                  ) : (
                      <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
                          <ImageIcon size={48} className="mx-auto text-slate-300 mb-4"/>
                          <p className="text-slate-500">No images uploaded yet.</p>
                      </div>
                  )}
              </div>
          )}

          {/* FINANCE TAB */}
          {activeTab === 'finance' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg">
                      <h3 className="font-bold text-lg mb-6 flex items-center"><TrendingUp size={18} className="mr-2"/> Budget Utilization</h3>
                      <div className="h-64 flex items-center justify-center relative">
                          <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                  <Pie
                                      data={budgetData}
                                      cx="50%"
                                      cy="50%"
                                      innerRadius={60}
                                      outerRadius={80}
                                      paddingAngle={5}
                                      dataKey="value"
                                  >
                                      {budgetData.map((entry, index) => (
                                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                      ))}
                                  </Pie>
                                  <RechartsTooltip />
                              </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                              <span className="text-sm text-slate-400">Spent</span>
                              <span className="text-2xl font-bold">{Math.round((project.spent / project.budget) * 100)}%</span>
                          </div>
                      </div>
                      <div className="flex justify-center gap-6 mt-4">
                          <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-red-500"></div>
                              <span className="text-sm text-slate-600 dark:text-slate-300">Spent: ₹{(project.spent/100000).toFixed(2)}L</span>
                          </div>
                          <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                              <span className="text-sm text-slate-600 dark:text-slate-300">Remaining: ₹{((project.budget - project.spent)/100000).toFixed(2)}L</span>
                          </div>
                      </div>
                  </div>

                  <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg">
                      <h3 className="font-bold text-lg mb-6">Recent Expenses</h3>
                      <div className="space-y-4">
                          {[
                              { desc: 'Plywood Purchase', date: '2 days ago', amount: 45000 },
                              { desc: 'Labor Payment (Week 4)', date: '5 days ago', amount: 25000 },
                              { desc: 'Electrical Fixtures', date: '1 week ago', amount: 12500 },
                              { desc: 'Advance for Paint', date: '1 week ago', amount: 50000 }
                          ].map((exp, i) => (
                              <div key={i} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                                  <div>
                                      <p className="font-medium text-sm">{exp.desc}</p>
                                      <p className="text-xs text-slate-400">{exp.date}</p>
                                  </div>
                                  <p className="font-bold text-red-500">-₹{exp.amount.toLocaleString()}</p>
                              </div>
                          ))}
                      </div>
                      <button className="w-full mt-6 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100">View Full Expense Report</button>
                  </div>
              </div>
          )}

      </div>
    </div>
  );
};

export default ProjectDetails;
