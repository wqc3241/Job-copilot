import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, GraduationCap, MessageSquare, BrainCircuit, Menu, X, ArrowLeft } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  onReset: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, onReset }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  // Don't show navigation if in Input mode
  if (currentView === ViewState.INPUT) return null;

  const navItems = [
    { id: ViewState.DASHBOARD, label: 'Role Analysis', icon: LayoutDashboard },
    { id: ViewState.KNOWLEDGE_BASE, label: 'Knowledge Base', icon: GraduationCap },
    { id: ViewState.CASE_STUDY, label: 'Case Study', icon: BrainCircuit },
    { id: ViewState.INTERVIEW_PREP, label: 'Mock Interview', icon: MessageSquare },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-4">
            <button 
                onClick={onReset}
                className="text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-50 transition-colors"
                title="Analyze New JD"
            >
                <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">AI</div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">Job Copilot</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                    <button
                        key={item.id}
                        onClick={() => setView(item.id)}
                        className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                            isActive 
                                ? 'bg-slate-100 text-slate-900' 
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        <Icon className={`w-4 h-4 mr-2 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                        {item.label}
                    </button>
                );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-500 hover:text-slate-700">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
                const Icon = item.icon;
                return (
                    <button
                        key={item.id}
                        onClick={() => {
                            setView(item.id);
                            setIsOpen(false);
                        }}
                        className={`w-full flex items-center px-3 py-3 rounded-md text-base font-medium ${
                             currentView === item.id 
                                ? 'bg-slate-100 text-slate-900' 
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                         <Icon className={`w-5 h-5 mr-3 ${currentView === item.id ? 'text-blue-600' : 'text-slate-400'}`} />
                        {item.label}
                    </button>
                );
            })}
            </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;