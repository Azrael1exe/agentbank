import React, { useState } from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../data';
import { cn } from '../lib/utils';

const CATEGORY_MAP = {
  food: { label: 'Alimentação' },
  transport: { label: 'Transporte' },
  shopping: { label: 'Compras' },
  bills: { label: 'Contas' },
  income: { label: 'Renda' },
  transfer: { label: 'Transferência' },
  other: { label: 'Outros' },
};

const BANK_LOGOS: Record<string, string> = { itau: 'IT', nubank: 'NU', bradesco: 'BR', inter: 'IN', santander: 'ST' };
const BANK_COLORS: Record<string, string> = { 
  itau: 'bg-orange-800/50', 
  nubank: 'bg-purple-900/50', 
  bradesco: 'bg-red-900/50', 
  inter: 'bg-orange-600/50', 
  santander: 'bg-red-800/50' 
};

export function TransactionsTable({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 overflow-hidden flex flex-col h-full">
      <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Transações Recentes</h3>
      
      <div className="space-y-3 overflow-y-auto pr-2 flex-1 min-h-0">
        {transactions.map((t) => {
          const catDef = CATEGORY_MAP[t.category] || CATEGORY_MAP.other;
          const isIncome = t.amount > 0;

          return (
            <div 
              key={t.id} 
              className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800/50 hover:border-indigo-500/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={cn("w-8 h-8 rounded flex items-center justify-center text-xs font-bold shrink-0", BANK_COLORS[t.bankId] || "bg-slate-800")}>
                  {BANK_LOGOS[t.bankId]}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-100 truncate">{t.title}</p>
                  <p className="text-[10px] text-slate-500 italic font-serif">
                    {catDef.label} • {t.date.split(',')[0]}
                  </p>
                </div>
              </div>
              <span className={cn(
                "text-xs font-mono font-bold shrink-0 ml-2",
                isIncome ? "text-emerald-500" : "text-rose-500"
              )}>
                {isIncome ? '+' : ''}{formatCurrency(t.amount)}
              </span>
            </div>
          );
        })}
      </div>
      <button className="mt-4 text-[11px] font-bold text-slate-500 hover:text-indigo-400 text-center uppercase tracking-widest shrink-0">
        Ver Tudo →
      </button>
    </div>
  );
}
