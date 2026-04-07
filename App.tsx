import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { 
  LayoutDashboard, Users, HardHat, FileText, Settings, 
  LogOut, Menu, X, Briefcase, Truck, IndianRupee, Package, UserCheck,
  Sun, Moon
} from 'lucide-react';

// Pages
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import LeadDetails from './pages/LeadDetails';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import BOQPage from './pages/BOQ';
import BOQDetails from './pages/BOQDetails';
import Vendors from './pages/Vendors';
import VendorDetails from './pages/VendorDetails';
import Accounts from './pages/Accounts';
import Inventory from './pages/Inventory';
import InventoryDetails from './pages/InventoryDetails';
import HR from './pages/HR';
import ClientPortal from './pages/ClientPortal';
import Login from './pages/Login';

const LOGO_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvVujcaztP-Ta_XV1QUQF5n0nU_2sy_-MyLA&s";

// --- Components ---

const SidebarItem = ({ icon: Icon, label, path, active, onClick }: any) => (
  <button
    onClick={() => onClick(path)}
    className={`flex items-center w-full px-4 py-3 mb-2 rounded-xl transition-all duration-200 group
      ${active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
        : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-white/10 hover:text-indigo-600 dark:hover:text-indigo-400'
      }`}
  >
    <Icon size={20} className={`${active ? 'text-white' : ''} mr-3 transition-transform group-hover:scale-110`} />
    <span className="font-medium">{label}</span>
  </button>
);

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);
  
  // Theme State
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Apply Theme
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const location = useLocation();
  const navigate = (path: string) => {
      window.location.hash = path;
      if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const currentPath = location.pathname;

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const isAdmin = user?.role === 'ADMIN';
  const isPM = user?.role === 'PROJECT_MANAGER';
  const isClient = user?.role === 'CLIENT';

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* GLOBAL WATERMARK */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-0 overflow-hidden opacity-10 dark:opacity-5">
        <h1 className="text-[15vw] font-black text-slate-900 dark:text-white -rotate-12 select-none whitespace-nowrap tracking-widest">
            WEBLOZY
        </h1>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && window.innerWidth < 768 && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full md:w-20 md:translate-x-0'} 
        bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-white/20 dark:border-white/5 
        transition-all duration-300 z-50 flex flex-col h-full fixed md:relative shadow-2xl`}
      >
        <div className="h-20 flex items-center justify-center border-b border-gray-100 dark:border-gray-800">
           {isSidebarOpen ? (
             <div className="flex items-center gap-2">
                 <img src={LOGO_URL} alt="Weblozy" className="w-8 h-8 rounded-full shadow-md" />
                 <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                   Weblozy
                 </h1>
             </div>
           ) : (
             <img src={LOGO_URL} alt="Weblozy" className="w-10 h-10 rounded-full shadow-md" />
           )}
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-3">
          {isClient ? (
             <SidebarItem icon={UserCheck} label="Client Portal" path="/client-portal" active={currentPath === '/client-portal'} onClick={navigate} />
          ) : (
            <>
              <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/" active={currentPath === '/'} onClick={navigate} />
              {(isAdmin || isPM) && <SidebarItem icon={Users} label="CRM & Leads" path="/crm" active={currentPath === '/crm'} onClick={navigate} />}
              <SidebarItem icon={Briefcase} label="Projects" path="/projects" active={currentPath === '/projects'} onClick={navigate} />
              <SidebarItem icon={FileText} label="BOQ & Estimates" path="/boq" active={currentPath === '/boq'} onClick={navigate} />
              {(isAdmin || isPM) && <SidebarItem icon={Truck} label="Vendors" path="/vendors" active={currentPath === '/vendors'} onClick={navigate} />}
              {isAdmin && <SidebarItem icon={IndianRupee} label="Accounts" path="/accounts" active={currentPath === '/accounts'} onClick={navigate} />}
              <SidebarItem icon={Package} label="Inventory" path="/inventory" active={currentPath === '/inventory'} onClick={navigate} />
              {(isAdmin) && <SidebarItem icon={HardHat} label="HR & Team" path="/hr" active={currentPath === '/hr'} onClick={navigate} />}
            </>
          )}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
           <div className={`flex items-center ${isSidebarOpen ? 'justify-between' : 'justify-center'}`}>
              {isSidebarOpen && (
                <div className="flex items-center space-x-2 overflow-hidden">
                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                     {user?.name.charAt(0)}
                   </div>
                   <div className="flex flex-col overflow-hidden">
                     <span className="text-sm font-semibold truncate">{user?.name}</span>
                     <span className="text-xs text-slate-500 lowercase truncate">{user?.role}</span>
                   </div>
                </div>
              )}
              <button onClick={logout} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 rounded-lg transition-colors">
                <LogOut size={20} />
              </button>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        <header className="h-20 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-6 z-40 border-b border-white/10">
           <div className="flex items-center gap-4">
               <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300">
                 {isSidebarOpen ? <X size={20} className="md:hidden"/> : <Menu size={20} />}
                 <span className="sr-only">Toggle Sidebar</span>
               </button>
               {/* Mobile Logo */}
               <div className="md:hidden flex items-center gap-2">
                   <img src={LOGO_URL} alt="Weblozy" className="w-8 h-8 rounded-full" />
                   <span className="font-bold text-lg text-slate-800 dark:text-white">Weblozy</span>
               </div>
           </div>
           
           <div className="flex items-center space-x-4">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-white/50 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-slate-300"
                aria-label="Toggle Dark Mode"
              >
                 {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button className="p-2 rounded-full hover:bg-white/50 dark:hover:bg-white/10">
                 <Settings size={20} className="text-slate-500" />
              </button>
           </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
          <div className="max-w-7xl mx-auto pb-10">
             {children}
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Main App Logic ---

const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return <Layout>{children}</Layout>;
};

const AppContent = () => {
    return (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/crm" element={<ProtectedRoute><CRM /></ProtectedRoute>} />
          <Route path="/crm/:id" element={<ProtectedRoute><LeadDetails /></ProtectedRoute>} />
          <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
          <Route path="/projects/:id" element={<ProtectedRoute><ProjectDetails /></ProtectedRoute>} />
          <Route path="/boq" element={<ProtectedRoute><BOQPage /></ProtectedRoute>} />
          <Route path="/boq/:id" element={<ProtectedRoute><BOQDetails /></ProtectedRoute>} />
          <Route path="/vendors" element={<ProtectedRoute><Vendors /></ProtectedRoute>} />
          <Route path="/vendors/:id" element={<ProtectedRoute><VendorDetails /></ProtectedRoute>} />
          <Route path="/accounts" element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
          <Route path="/inventory/:id" element={<ProtectedRoute><InventoryDetails /></ProtectedRoute>} />
          <Route path="/hr" element={<ProtectedRoute><HR /></ProtectedRoute>} />
          <Route path="/client-portal" element={<ProtectedRoute><ClientPortal /></ProtectedRoute>} />
        </Routes>
    )
}

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
            <AppContent />
        </DataProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;