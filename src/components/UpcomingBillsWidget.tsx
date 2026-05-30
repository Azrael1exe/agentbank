import React, { useState } from 'react';
import { UpcomingBill } from '../types';
import { formatCurrency } from '../data';
import { Calendar, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const BANK_LOGOS: Record<string, string> = { itau: 'IT', nubank: 'NU', bradesco: 'BR', inter: 'IN', santander: 'ST' };
const BANK_COLORS: Record<string, string> = { 
  itau: 'bg-orange-800/50', 
  nubank: 'bg-purple-900/50', 
  bradesco: 'bg-red-900/50', 
  inter: 'bg-orange-600/50', 
  santander: 'bg-red-800/50' 
};

export function UpcomingBillsWidget({ bills, onPayBill }: { bills: UpcomingBill[], onPayBill?: (bill: UpcomingBill) => Promise<void> }) {
  const [payingBills, setPayingBills] = useState<Record<string, boolean>>({});

  const handlePay = async (bill: UpcomingBill) => {
    if (!onPayBill) return;
    setPayingBills(prev => ({ ...prev, [bill.id]: true }));
    try {
      await onPayBill(bill);
    } finally {
      // Clean up state if component still mounted (usually it might be removed from list)
      setPayingBills(prev => ({ ...prev, [bill.id]: false }));
    }
  };

  return (
    <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col h-full w-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Previsão de Contas</h3>
        <span className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase rounded-full tracking-wider flex items-center gap-1.5">
          <Calendar className="w-3 h-3" />
          IA Preditiva
        </span>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto pr-2 min-h-0">
        {bills.length === 0 ? (
           <p className="text-center text-slate-500 text-xs mt-8">Nenhuma conta prevista no momento.</p>
        ) : (
          bills.map((bill) => (
            <div 
              key={bill.id}
              className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800/50 hover:border-indigo-500/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={cn("w-8 h-8 rounded flex items-center justify-center text-xs font-bold shrink-0", BANK_COLORS[bill.bankId] || "bg-slate-800")}>
                  {BANK_LOGOS[bill.bankId]}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-100 truncate">{bill.title}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] text-slate-500 font-mono italic">{bill.dueDate}</span>
                    <span className="text-[9px] text-indigo-400 bg-indigo-500/10 px-1.5 rounded-sm border border-indigo-500/20">
                      {(bill.probability * 100).toFixed(0)}% de certez.
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
                <span className="text-xs font-mono font-bold text-rose-500">
                  {formatCurrency(bill.amount)}
                </span>
                <button
                  onClick={() => handlePay(bill)}
                  disabled={payingBills[bill.id]}
                  className="px-2 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded text-[10px] font-bold uppercase tracking-wider transition-colors disabled:opacity-50 flex items-center gap-1"
                >
                  {payingBills[bill.id] ? <><Loader2 className="w-3 h-3 animate-spin"/> Pagando</> : 'Pagar'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
