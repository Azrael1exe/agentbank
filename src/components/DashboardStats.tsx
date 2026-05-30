import React from 'react';
import { Bank } from '../types';
import { formatCurrency } from '../data';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export function DashboardStats({ banks }: { banks: Bank[] }) {
  const connectedBanks = banks.filter(b => b.connected);
  const totalBalance = connectedBanks.reduce((acc, curr) => acc + curr.balance, 0);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 h-auto lg:h-24"
    >
      {/* Saldo Consolidado */}
      <motion.div variants={item} className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
        <p className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">Saldo Consolidado</p>
        <p className="text-2xl font-bold text-white tracking-tight font-mono whitespace-nowrap overflow-hidden text-ellipsis">{formatCurrency(totalBalance)}</p>
      </motion.div>

      {/* Gastos Mensais */}
      <motion.div variants={item} className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
        <p className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">Gastos (30 dias)</p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-rose-500 tracking-tight font-mono whitespace-nowrap overflow-hidden text-ellipsis">R$ 8.420,00</p>
          <span className="text-[10px] text-rose-400">↑ 12%</span>
        </div>
      </motion.div>

      {/* Economia IA */}
      <motion.div variants={item} className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
        <p className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">Economia IA</p>
        <p className="text-2xl font-bold text-emerald-500 tracking-tight font-mono whitespace-nowrap overflow-hidden text-ellipsis">R$ 1.240,00</p>
      </motion.div>

      {/* Health Score */}
      <motion.div variants={item} className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
        <p className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">Health Score</p>
        <div className="flex items-center gap-3">
          <p className="text-2xl font-bold text-indigo-400 font-mono">840</p>
          <div className="flex-1 h-2 bg-slate-800 rounded-full">
            <div className="h-full bg-indigo-500 rounded-full w-[84%]"></div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
