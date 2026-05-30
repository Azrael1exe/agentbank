/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { ViewState, Bank, UpcomingBill, Transaction } from './types';
import { MOCK_BANKS, MOCK_TRANSACTIONS } from './data';
import { OpenFinanceAI } from './lib/utils';
import { Sidebar } from './components/Sidebar';
import { DashboardStats } from './components/DashboardStats';
import { BankConnectionGrid } from './components/BankConnectionGrid';
import { TransactionsTable } from './components/TransactionsTable';
import { AIInsightsPanel } from './components/AIInsightsPanel';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { UpcomingBillsWidget } from './components/UpcomingBillsWidget';
import { GmailWidget } from './components/GmailWidget';
import { FeeComparisonTable } from './components/FeeComparisonTable';
import { useToast } from './components/ToastContext';
import { Menu } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Use state for banks and upcoming bills to allow updating them
  const [banks, setBanks] = useState<Bank[]>(MOCK_BANKS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [upcomingBills, setUpcomingBills] = useState<UpcomingBill[]>([]);
  const { addToast } = useToast();

  useEffect(() => {
    // Initial detection of bills
    setUpcomingBills(OpenFinanceAI.detectUpcomingBills(transactions));
  }, [transactions]);

  useEffect(() => {
    // Simulate automated Open Finance background sync
    const syncTimer = setTimeout(() => {
      const newTransaction: Transaction = {
        id: Date.now(),
        bankId: 'itau',
        title: 'Compra Equipamento (Apple)',
        category: 'shopping',
        amount: -12500.00,
        date: 'Agora Mesmo',
        autoCategorized: true
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
      setBanks(prevBanks => prevBanks.map(b => b.id === 'itau' ? { ...b, balance: b.balance + newTransaction.amount } : b));
      
      addToast({
        title: 'Transação Elevada Sincronizada',
        description: `Detectamos uma saída de R$ 12.500,00 no Itaú ("Compra Equipamento").`,
        type: 'warning'
      });
    }, 4500); // Trigger after 4.5 seconds

    return () => clearTimeout(syncTimer);
  }, [addToast]);

  // Memoize AI insights 
  const aiInsights = useMemo(() => {
    return OpenFinanceAI.suggestBankOptimization(banks, transactions);
  }, [banks, transactions]);

  const handlePayBill = async (bill: UpcomingBill) => {
    // Simulated API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update bank balance
    setBanks(prevBanks => prevBanks.map(b => {
      if (b.id === bill.bankId) {
        return { ...b, balance: b.balance - bill.amount };
      }
      return b;
    }));

    // Remove bill from list
    setUpcomingBills(prev => prev.filter(b => b.id !== bill.id));
  };


  return (
    <div className="flex h-screen w-full bg-[#020617] text-slate-200 font-sans overflow-hidden selection:bg-indigo-500/30">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full bg-[#020617] overflow-y-auto">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-slate-800/50 shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-serif italic text-white tracking-wide underline underline-offset-8 decoration-indigo-500">
              Visão Geral Consolidada
            </h2>
            <span className="hidden sm:inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase rounded-full tracking-wider">
              Open Finance: Conectado
            </span>
          </div>
          
          <div className="hidden lg:flex items-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              IA Ativa
            </span>
            <div className="h-8 w-px bg-slate-800"></div>
            <span className="text-slate-500 font-mono">14:22 UTC-3</span>
          </div>
        </header>

        <div className="p-8 flex-1 flex flex-col gap-6">
          {currentView === 'dashboard' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6">
              <DashboardStats banks={banks} />
              
              <div className="flex flex-col xl:flex-row gap-6">
                <div className="flex-1">
                  <BankConnectionGrid banks={banks} />
                </div>
                <div className="w-full xl:w-[320px] shrink-0">
                  <AIInsightsPanel insights={aiInsights} hideList />
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 flex flex-col gap-6">
                  <div className="h-[400px]">
                    <AnalyticsCharts transactions={transactions} fullWidth />
                  </div>
                  <div className="h-[400px]">
                    <TransactionsTable transactions={transactions} />
                  </div>
                </div>
                <div className="lg:col-span-1 flex flex-col gap-6 h-[800px] lg:h-auto">
                  <div className="flex-1 min-h-[350px]">
                    <GmailWidget />
                  </div>
                  <div className="flex-1 min-h-[350px]">
                    <UpcomingBillsWidget bills={upcomingBills} onPayBill={handlePayBill} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentView === 'banks' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6">
              <div className="mb-2">
                <h2 className="text-xl font-serif italic text-white tracking-wide">Minhas Instituições</h2>
                <p className="text-sm text-slate-400 mt-2">Contas bancárias, corretoras e carteiras digitais vinculadas via Open Finance.</p>
              </div>
              <BankConnectionGrid banks={banks} />
              <FeeComparisonTable banks={banks} />
            </div>
          )}

          {currentView === 'transactions' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <TransactionsTable transactions={transactions} />
            </div>
          )}

          {currentView === 'analysis' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6">
              <div className="mb-2">
                <h2 className="text-xl font-serif italic text-white tracking-wide">Análise Inteligente</h2>
                <p className="text-sm text-slate-400 mt-2">Insights gerados pela IA analisando seu comportamento financeiro entre todos os bancos.</p>
              </div>
              <AIInsightsPanel insights={aiInsights} />
              <AnalyticsCharts transactions={transactions} fullWidth />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

