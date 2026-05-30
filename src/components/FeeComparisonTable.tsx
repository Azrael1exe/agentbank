import React from 'react';
import { Bank } from '../types';
import { MOCK_FEES, formatCurrency } from '../data';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function FeeComparisonTable({ banks }: { banks: Bank[] }) {
  const connectedBanks = banks.filter(b => b.connected);

  return (
    <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col w-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Comparativo de Taxas</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800/50">
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">Instituição</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">Status</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-500 text-right whitespace-nowrap">Mensalidade</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-500 text-right whitespace-nowrap">Saque</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-500 text-right whitespace-nowrap">TEF/TED</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-500 text-right whitespace-nowrap">Total Anual</th>
            </tr>
          </thead>
          <tbody>
            {connectedBanks.map(bank => {
              const fee = MOCK_FEES.find(f => f.bank === bank.name) || { monthly: 0, transfer: 0, withdrawal: 0, yearly: 0 };
              const isFree = fee.yearly === 0;

              return (
                <tr key={bank.id} className="border-b border-slate-800/30 last:border-0 hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 flex items-center gap-3">
                    <div className={cn("w-8 h-8 rounded flex items-center justify-center text-xs font-bold shrink-0", bank.color || "bg-slate-800")}>
                      {bank.logo}
                    </div>
                    <span className="font-bold text-slate-200">{bank.name}</span>
                  </td>
                  <td className="py-4 pr-4">
                    {isFree ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        Gratuita
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        <AlertCircle className="w-3 h-3" />
                        Tarifada
                      </span>
                    )}
                  </td>
                  <td className="py-4 text-right font-mono text-sm text-slate-300">
                    {fee.monthly === 0 ? <span className="text-emerald-500/70 text-xs uppercase tracking-wider font-sans font-bold">Isento</span> : formatCurrency(fee.monthly)}
                  </td>
                  <td className="py-4 text-right font-mono text-sm text-slate-300">
                    {fee.withdrawal === 0 ? <span className="text-emerald-500/70 text-xs uppercase tracking-wider font-sans font-bold">Isento</span> : formatCurrency(fee.withdrawal)}
                  </td>
                  <td className="py-4 text-right font-mono text-sm text-slate-300">
                    {fee.transfer === 0 ? <span className="text-emerald-500/70 text-xs uppercase tracking-wider font-sans font-bold">Isento</span> : formatCurrency(fee.transfer)}
                  </td>
                  <td className="py-4 text-right font-mono text-sm font-bold text-rose-400">
                    {fee.yearly === 0 ? <span className="text-emerald-400">R$ 0,00</span> : formatCurrency(fee.yearly)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
