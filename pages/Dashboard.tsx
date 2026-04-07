import React from 'react';
import { useData } from '../context/DataContext';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { DollarSign, Briefcase, Users, Clock, ArrowUp, ArrowDown } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, trend }: any) => (
  <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-lg border border-white/30 dark:border-white/5 p-6 rounded-2xl shadow-lg">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
        <h3 className="text-3xl font-bold mt-2 text-slate-800 dark:text-white">{value}</h3>
      </div>
      <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl">
        <Icon className="text-indigo-600 dark:text-indigo-400" size={24} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      {trend === 'up' ? <ArrowUp className="text-green-500 mr-1" size={16}/> : <ArrowDown className="text-red-500 mr-1" size={16}/>}
      <span className={trend === 'up' ? 'text-green-500' : 'text-red-500'}>{subtext}</span>
      <span className="text-slate-400 ml-2">vs last month</span>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const { leads, projects, invoices, getRevenue } = useData();

  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((acc, curr) => acc + curr.amount, 0);
  const pendingRevenue = invoices.filter(i => i.status === 'Pending').reduce((acc, curr) => acc + curr.amount, 0);
  const activeProjects = projects.filter(p => p.status === 'Execution' || p.status === 'Finishing').length;
  
  const revenueData = getRevenue().map((val, idx) => ({ 
    name: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][idx], 
    revenue: val 
  }));

  const projectStatusData = [
    { name: 'Planning', count: projects.filter(p => p.status === 'Planning').length },
    { name: 'Execution', count: projects.filter(p => p.status === 'Execution').length },
    { name: 'Finishing', count: projects.filter(p => p.status === 'Finishing').length },
    { name: 'Completed', count: projects.filter(p => p.status === 'Handover').length },
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`₹${(totalRevenue/100000).toFixed(1)}L`} subtext="+12%" icon={DollarSign} trend="up" />
        <StatCard title="Active Projects" value={activeProjects} subtext="+2" icon={Briefcase} trend="up" />
        <StatCard title="New Leads" value={leads.filter(l => l.status === 'New').length} subtext="+5" icon={Users} trend="up" />
        <StatCard title="Pending Payments" value={`₹${(pendingRevenue/100000).toFixed(1)}L`} subtext="-5%" icon={Clock} trend="down" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl">
          <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">Revenue Analytics</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ccc" opacity={0.3} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderRadius: '12px', border: 'none' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Status */}
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl">
          <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">Project Status</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectStatusData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} opacity={0.3}/>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Recent Activities Feed - Mock */}
      <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg">
          <h3 className="text-lg font-bold mb-4">Recent Activities</h3>
          <div className="space-y-4">
              {[1,2,3].map((_, i) => (
                  <div key={i} className="flex items-center p-3 hover:bg-white/40 rounded-lg transition-colors">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-4">
                          <Clock size={18} />
                      </div>
                      <div>
                          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">New Milestone Updated: Skyline Penthouse</p>
                          <p className="text-xs text-slate-500">2 hours ago by Raj (Site Supervisor)</p>
                      </div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
