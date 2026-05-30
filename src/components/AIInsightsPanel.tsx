import React from 'react';
import { AIInsight } from '../types';

export function AIInsightsPanel({ insights, hideList }: { insights: AIInsight[], hideList?: boolean }) {
  const topInsight = insights[0] || {
    title: 'Otimizar Tarifas',
    description: 'Detectamos tarifas que podem ser isentas.',
    action: 'Ver',
    priority: 'medium'
  };

  if (!hideList) {
    return (
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 min-h-0 flex flex-col">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Insights SmartFinance</h3>
        <div className="flex-1 overflow-y-auto space-y-4">
          {insights.map((insight, idx) => (
             <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-2">
                <h4 className="text-sm font-bold text-slate-200">{insight.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{insight.description}</p>
                <button className="text-[10px] text-indigo-400 font-bold uppercase self-start hover:underline mt-2">
                  {insight.action}
                </button>
             </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-indigo-900/10 border border-indigo-500/30 rounded-2xl p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">🧠</span>
        <h3 className="text-sm font-bold text-indigo-300 tracking-tight">Insight SmartFinance</h3>
      </div>
      <p className="text-xs leading-relaxed text-slate-300 mb-4 flex-1">
        A IA destaca: <span className="text-white font-bold">{topInsight.title}</span>. {topInsight.description}
      </p>
      <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all mt-auto shrink-0">
        OTIMIZAR AGORA
      </button>
    </div>
  );
}
