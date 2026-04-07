import React from 'react';
import { useData } from '../context/DataContext';
import { Calendar, User, Plus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Projects: React.FC = () => {
  const { projects } = useData();
  const navigate = useNavigate();

  const getProgressColor = (progress: number) => {
    if (progress < 30) return 'bg-red-500';
    if (progress < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Projects</h1>
            <p className="text-slate-500">Manage timelines, tasks and milestones.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center hover:bg-indigo-700 transition-colors">
            <Plus size={18} className="mr-2" /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
            <div 
                key={project.id} 
                onClick={() => navigate(`/projects/${project.id}`)} 
                className="group cursor-pointer bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden flex flex-col h-full"
            >
                <div className="h-48 bg-cover bg-center relative" style={{ backgroundImage: `url(${project.image})` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-5">
                        <div className="w-full flex justify-between items-end">
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{project.name}</h3>
                            <span className={`px-2 py-1 rounded text-xs font-bold text-white uppercase ${project.status === 'Delayed' ? 'bg-red-500' : 'bg-green-500'}`}>
                                {project.status}
                            </span>
                        </div>
                    </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-xs text-slate-400 uppercase">Client</p>
                                <p className="font-medium text-slate-700 dark:text-slate-200">{project.clientName}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-slate-400 uppercase">Deadline</p>
                                <p className="font-medium text-slate-700 dark:text-slate-200">{project.endDate || 'TBD'}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-slate-500 mb-6">
                             <div className="flex items-center bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
                                 <Calendar size={14} className="mr-2"/> 
                                 {project.startDate}
                             </div>
                             <div className="flex items-center bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
                                 <User size={14} className="mr-2"/> 
                                 {project.team.length} Members
                             </div>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                            <span>Progress</span>
                            <span>{project.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-4">
                            <div className={`h-2 rounded-full ${getProgressColor(project.progress)}`} style={{ width: `${project.progress}%` }}></div>
                        </div>

                        <button className="w-full py-2 flex items-center justify-center text-sm font-medium text-indigo-600 border border-indigo-200 dark:border-indigo-800 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-all">
                            View Project Details <ArrowRight size={16} className="ml-2"/>
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;