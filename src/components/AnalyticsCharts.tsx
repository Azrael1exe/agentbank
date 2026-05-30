import React, { useMemo } from 'react';
import { Transaction } from '../types';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { cn } from '../lib/utils';
import { formatCurrency } from '../data';

const CATEGORY_MAP: Record<string, string> = {
  food: 'Alimentação',
  transport: 'Transporte',
  shopping: 'Compras',
  bills: 'Contas',
  income: 'Renda',
  transfer: 'Transferência',
  other: 'Outros',
};

export function AnalyticsCharts({ transactions, fullWidth }: { transactions: Transaction[], fullWidth?: boolean }) {
  const { barData, trendData } = useMemo(() => {
    // Process Bar Data (Expenses by Bank with breakdown)
    const bankExpenses: Record<string, { total: number, breakdown: Record<string, number> }> = {};

    transactions.forEach(t => {
      if (t.amount < 0) {
        const absAmount = Math.abs(t.amount);
        if (!bankExpenses[t.bankId]) {
          bankExpenses[t.bankId] = { total: 0, breakdown: {} };
        }
        bankExpenses[t.bankId].total += absAmount;
        bankExpenses[t.bankId].breakdown[t.category] = (bankExpenses[t.bankId].breakdown[t.category] || 0) + absAmount;
      }
    });

    const bd = Object.entries(bankExpenses).map(([name, data]) => ({
      name: name.toUpperCase(),
      Gasto: data.total,
      breakdown: data.breakdown
    }));

    // Generate mock historical trend data for the line chart
    const td = [
      { month: 'Dez', Gasto: 4200, label: 'Dezembro' },
      { month: 'Jan', Gasto: 3800, label: 'Janeiro' },
      { month: 'Fev', Gasto: 5100, label: 'Fevereiro' },
      { month: 'Mar', Gasto: 4600, label: 'Março' },
      { month: 'Abr', Gasto: 6200, label: 'Abril' },
      { month: 'Mai', Gasto: 8420, label: 'Maio (Atual)' },
    ];

    return { barData: bd, trendData: td };
  }, [transactions]);

  const CustomBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 backdrop-blur-sm border border-slate-700/50 p-4 rounded-xl shadow-2xl min-w-[200px]">
          <div className="flex items-center justify-between gap-4 mb-3 border-b border-slate-800/50 pb-2">
            <p className="text-slate-300 font-bold text-xs uppercase tracking-wider">{label}</p>
            <p className="text-indigo-400 font-mono font-bold text-sm">
              {formatCurrency(data.Gasto)}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] text-slate-500 uppercase font-semibold">Detalhamento:</p>
            {Object.entries(data.breakdown as Record<string, number>)
              .sort(([, a], [, b]) => b - a)
              .map(([cat, val]) => (
                <div key={cat} className="flex items-center justify-between gap-4 text-xs">
                  <span className="text-slate-400">{CATEGORY_MAP[cat] || cat}</span>
                  <span className="text-slate-200 font-mono">{formatCurrency(val)}</span>
                </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomLineTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 backdrop-blur-sm border border-slate-700/50 p-4 rounded-xl shadow-2xl min-w-[160px]">
          <p className="text-slate-400 font-bold text-[11px] uppercase tracking-wider mb-1">{data.label}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-emerald-400 font-mono font-bold text-lg">
              {formatCurrency(data.Gasto)}
            </p>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Total de saídas no período</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={cn("flex w-full gap-6", fullWidth ? "flex-col lg:flex-row" : "flex-col h-full")}>
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col flex-1 h-full min-h-[250px]">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Fluxo de Caixa Cruzado</h3>
        <div className="flex-1 w-full min-h-[150px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }} />
              <Bar dataKey="Gasto" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col flex-1 h-full min-h-[250px]">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Tendência Mensal</h3>
        <div className="flex-1 w-full min-h-[150px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="month" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomLineTooltip />} cursor={{ stroke: '#334155', strokeWidth: 1, strokeDasharray: '3 3' }} />
              <Line type="monotone" dataKey="Gasto" stroke="#10b981" strokeWidth={2} dot={{ fill: '#020617', stroke: '#10b981', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: '#10b981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
