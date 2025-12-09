import React from 'react';
import { 
  LayoutDashboard, 
  Pill, 
  Stethoscope, 
  Settings, 
  LogOut,
  Activity,
  User
} from 'lucide-react';
import { ModuleView } from '../types';

interface LayoutProps {
  currentView: ModuleView;
  onChangeView: (view: ModuleView) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden">
      {/* Sidebar - Glassmorphism style */}
      <aside className="w-64 flex-shrink-0 z-20 bg-white/80 backdrop-blur-md border-r border-slate-200 flex flex-col justify-between">
        <div>
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <div className="flex items-center gap-2 text-indigo-900">
              <Activity className="h-6 w-6" />
              <span className="font-bold text-lg tracking-tight">Harum Medika ERP</span>
            </div>
          </div>
          
          <nav className="p-4 space-y-1">
            <NavItem 
              icon={<Stethoscope size={20} />} 
              label="Doctor's Desk" 
              active={currentView === ModuleView.DASHBOARD}
              onClick={() => onChangeView(ModuleView.DASHBOARD)}
            />
            <NavItem 
              icon={<Pill size={20} />} 
              label="Pharmacy & Inventory" 
              active={currentView === ModuleView.PHARMACY}
              onClick={() => onChangeView(ModuleView.PHARMACY)}
            />
            <NavItem 
              icon={<LayoutDashboard size={20} />} 
              label="Finance (Locked)" 
              active={currentView === ModuleView.FINANCE}
              onClick={() => {}} // Disabled for prototype
              disabled
            />
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center gap-3 px-4 py-2 w-full text-sm text-slate-600 hover:text-indigo-700 transition-colors">
            <Settings size={18} />
            <span>Settings</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-2 w-full text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors mt-1">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white/60 backdrop-blur-sm border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              {currentView === ModuleView.DASHBOARD ? 'Outpatient Department' : 'Supply Chain Intelligence'}
            </h2>
            <p className="text-xs text-slate-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-900">Dr. Alistair Sterling</p>
              <p className="text-xs text-slate-500">Chief Medical Officer</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 border border-indigo-200 shadow-sm">
              <User size={20} />
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-8 relative">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, disabled, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
        ${disabled ? 'opacity-50 cursor-not-allowed text-slate-400' : ''}
        ${!disabled && active 
          ? 'bg-indigo-50 text-indigo-900 shadow-sm shadow-indigo-100/50 border border-indigo-100' 
          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}
      `}
    >
      <span className={active ? 'text-indigo-600' : 'text-slate-400'}>{icon}</span>
      {label}
    </button>
  );
};

export default Layout;