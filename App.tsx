import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Applications } from './views/Applications';
import { ApiManagement } from './views/ApiManagement';
import { Billing } from './views/Billing';
import { User } from './types';
import { Menu, Bell } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('apps');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mock User Data
  const user: User = {
    name: '荒川',
    avatar: 'https://picsum.photos/200', // Placeholder
    email: 'user@ganwu.tech',
    balance: 6080
  };

  const renderContent = () => {
    switch (currentView) {
      case 'apps':
        return <Applications user={user} onNavigate={setCurrentView} />;
      case 'api':
        return <ApiManagement />;
      case 'billing':
        return <Billing />;
      default:
        return <Applications user={user} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar - Desktop */}
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-64 transition-all duration-300">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-20">
          <div className="flex items-center gap-4">
             {/* Mobile Menu Button */}
             <button 
                className="md:hidden text-slate-500 hover:text-slate-700"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             >
                <Menu size={24} />
             </button>
             <h2 className="text-slate-700 font-semibold md:hidden">Ganwu Tech</h2>
             <div className="hidden md:block text-sm text-slate-500">
                {currentView === 'apps' && '概览'}
                {currentView === 'api' && 'API 管理'}
                {currentView === 'billing' && '积分管理中心'}
             </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative text-slate-400 hover:text-indigo-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
            <div className="flex items-center gap-3">
               <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full border border-slate-200" />
               <span className="text-sm font-medium text-slate-700 hidden sm:block">{user.name}</span>
            </div>
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
           <div className="fixed inset-0 z-30 md:hidden flex">
              <div className="w-64 bg-white h-full shadow-xl">
                 <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <span className="font-bold text-lg text-slate-800">Ganwu Tech</span>
                    <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400">
                       <Menu size={20} />
                    </button>
                 </div>
                 <nav className="p-4 space-y-2">
                    {[
                      {id: 'apps', label: '概览'},
                      {id: 'api', label: 'API 管理'},
                      {id: 'billing', label: '积分与流水'}
                    ].map(item => (
                       <button
                         key={item.id}
                         onClick={() => {
                            setCurrentView(item.id);
                            setIsMobileMenuOpen(false);
                         }}
                         className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium ${
                            currentView === item.id 
                            ? 'bg-indigo-50 text-indigo-700' 
                            : 'text-slate-600 hover:bg-slate-50'
                         }`}
                       >
                         {item.label}
                       </button>
                    ))}
                 </nav>
              </div>
              <div className="flex-1 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
           </div>
        )}

        {/* View Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
             {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}