import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, Building2, ListOrdered, LineChart, Shield, Settings, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  mobileMenuOpen?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
}

export function Sidebar({ currentView, onChangeView, mobileMenuOpen, setMobileMenuOpen }: SidebarProps) {
  const mainNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'banks', label: 'Meus Bancos', icon: Building2 },
    { id: 'transactions', label: 'Extrato Unificado', icon: ListOrdered },
    { id: 'analysis', label: 'Insights da IA', icon: LineChart },
  ] as const;

  const handleNavClick = (id: ViewState) => {
    onChangeView(id);
    if (setMobileMenuOpen) setMobileMenuOpen(false);
  };

  return (
    <>
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setMobileMenuOpen?.(false)} />
      )}
      <aside className={cn(
        "w-60 h-full bg-[#0a0a0f] border-r border-slate-800/50 flex flex-col shrink-0 transition-transform duration-300 md:translate-x-0 absolute md:static z-50",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-800/50 relative">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-white font-bold">SF</span>
            </div>
            <h1 className="text-lg font-semibold tracking-tight text-white">SmartFinance</h1>
          </div>
          <p className="text-[10px] text-indigo-400 mt-1 uppercase tracking-widest font-bold">Open Finance v3.0</p>
          
          {setMobileMenuOpen && (
            <button className="md:hidden absolute top-6 right-4 text-slate-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-[11px] text-slate-500 uppercase font-bold tracking-widest px-2 mb-2 mt-2">Menu Principal</div>
          {mainNav.map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id as ViewState)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left",
                  isActive
                    ? "bg-indigo-600/10 text-indigo-400"
                    : "text-slate-400 hover:bg-slate-800/50"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-slate-800/50">
          <div className="bg-slate-800/30 rounded-xl p-4">
            <p className="text-[11px] text-slate-400 mb-2 font-bold uppercase">Consumo de API</p>
            <div className="w-full bg-slate-700 h-1.5 rounded-full">
              <div className="bg-indigo-500 h-1.5 rounded-full w-[65%]"></div>
            </div>
            <p className="text-[10px] text-right mt-1 text-indigo-400 font-mono">6.5k / 10k calls</p>
          </div>
        </div>
      </aside>
    </>
  );
}
