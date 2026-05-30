import React, { useState } from 'react';
import { Bank } from '../types';
import { cn } from '../lib/utils';
import { Plus, Clock, ShieldCheck, CheckSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function BankConnectionGrid({ banks }: { banks: Bank[] }) {
  const connected = banks.filter(b => b.connected);
  const [hoveredBankId, setHoveredBankId] = useState<string | null>(null);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'N/A';
    // MOCK_BANKS has YYYY-MM-DD
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 h-full flex flex-col w-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Instituições Conectadas</h3>
        <button className="text-[11px] text-indigo-400 font-bold hover:underline flex items-center gap-1 uppercase">
          <Plus className="w-3 h-3" /> Adicionar Banco
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1 content-start">
        {connected.map((bank) => {
          const isHovered = hoveredBankId === bank.id;
          
          return (
            <div 
              key={bank.id} 
              className={cn("relative transition-all", isHovered ? "z-50" : "z-10")}
              onMouseEnter={() => setHoveredBankId(bank.id)}
              onMouseLeave={() => setHoveredBankId(null)}
            >
              <div 
                className={cn(
                  "bg-slate-900 border p-3 rounded-xl flex items-center gap-3 transition-colors cursor-default",
                  isHovered ? "border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.1)]" : "border-slate-800 hover:border-slate-700"
                )}
              >
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shrink-0", bank.color)}>
                  {bank.logo}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold truncate text-slate-200">{bank.name}</p>
                  <p className="text-[10px] text-slate-500">
                    {bank.accounts.length} conta{bank.accounts.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-[110%] left-0 w-64 bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-xl shadow-2xl p-4 pointer-events-none"
                  >
                    <div className="flex items-center gap-2 mb-3 border-b border-slate-800 pb-3">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                        Consentimento Ativo
                      </span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />Expira em:
                        </span>
                        <span className="font-mono text-indigo-400 font-bold">
                          {formatDate(bank.consentExpiry)}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-slate-800/50">
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-2">Contas Sincronizadas</p>
                        <div className="flex flex-col gap-1.5">
                          {bank.accounts.map((acc, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs">
                              <CheckSquare className="w-3 h-3 text-emerald-500/70" />
                              <span className="text-slate-300">{acc}</span>
                            </div>
                          ))}
                          {bank.accounts.length === 0 && (
                            <p className="text-xs text-slate-500 italic">Nenhuma conta selecionada</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
