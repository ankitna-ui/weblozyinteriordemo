import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Role } from '../types';
import { Key, ArrowRight } from 'lucide-react';

const LOGO_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvVujcaztP-Ta_XV1QUQF5n0nU_2sy_-MyLA&s";

const Login: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>('ADMIN');

  React.useEffect(() => {
    if (isAuthenticated) {
        if(selectedRole === 'CLIENT') navigate('/client-portal');
        else navigate('/');
    }
  }, [isAuthenticated, navigate, selectedRole]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-100 dark:bg-slate-900">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
             <h1 className="text-[20vw] font-black -rotate-12 select-none">WEBLOZY</h1>
        </div>
      </div>

      <div className="bg-white/30 dark:bg-black/30 backdrop-blur-xl border border-white/40 dark:border-white/10 p-8 rounded-3xl shadow-2xl w-full max-w-md z-10">
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/40 bg-white p-1">
             <img src={LOGO_URL} alt="Weblozy Logo" className="w-full h-full rounded-full object-cover"/>
          </div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-600">
            Weblozy
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Premium Interior SaaS</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Select Demo Role</label>
            <div className="grid grid-cols-2 gap-2">
                {(['ADMIN', 'PROJECT_MANAGER', 'SITE_SUPERVISOR', 'ACCOUNTANT', 'CLIENT'] as Role[]).map((role) => (
                    <button
                        key={role}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={`text-xs p-2 rounded-lg border transition-all ${
                            selectedRole === role 
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                            : 'bg-white/50 border-slate-200 text-slate-600 hover:bg-white'
                        }`}
                    >
                        {role.replace('_', ' ')}
                    </button>
                ))}
            </div>
          </div>

          <div className="space-y-4">
             <div className="bg-white/50 dark:bg-black/20 p-4 rounded-xl border border-white/20">
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-300">
                    <Key size={18} />
                    <span className="text-sm">Password: <span className="font-mono font-bold">demo123</span></span>
                </div>
             </div>
             
             <button type="submit" className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center space-x-2 group">
                <span>Access Dashboard</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;