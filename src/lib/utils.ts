import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Transaction, Bank, AIInsight, UpcomingBill } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const OpenFinanceAI = {
  detectUpcomingBills: (transactions: Transaction[]): UpcomingBill[] => {
    // Simulated AI detection of recurring bills based on transaction history
    return [
      { id: 'b1', title: 'Netflix', amount: 39.90, dueDate: 'Em 3 dias', bankId: 'bradesco', probability: 0.99 },
      { id: 'b2', title: 'Conta de Luz', amount: 245.00, dueDate: 'Em 5 dias', bankId: 'itau', probability: 0.95 },
      { id: 'b3', title: 'Spotify Premium', amount: 21.90, dueDate: 'Em 8 dias', bankId: 'nubank', probability: 0.92 },
      { id: 'b4', title: 'Internet', amount: 119.90, dueDate: 'Em 12 dias', bankId: 'nubank', probability: 0.88 },
    ];
  },

  analyzeCrossBankPatterns: (transactions: Transaction[]) => {
    const patterns = {
      duplicateCharges: [] as { description: string; services: string[]; potentialSavings: string }[],
      optimizationOpportunities: [] as { type: string; description: string; impact: string }[],
      spendingByBank: {} as Record<string, number>,
      categoryDistribution: {} as Record<string, number>,
    };

    const titles = transactions.map((t) => t.title.toLowerCase());
    const duplicates = titles.filter((item, index) => titles.indexOf(item) !== index);

    if (duplicates.length > 0) {
      patterns.duplicateCharges.push({
        description: 'Possíveis assinaturas duplicadas detectadas',
        services: [...new Set(duplicates)],
        potentialSavings: 'R$ 150,00/mês',
      });
    }

    transactions.forEach((t) => {
      if (!patterns.spendingByBank[t.bankId]) {
        patterns.spendingByBank[t.bankId] = 0;
      }
      patterns.spendingByBank[t.bankId] += Math.abs(t.amount);

      if (!patterns.categoryDistribution[t.category]) {
        patterns.categoryDistribution[t.category] = 0;
      }
      patterns.categoryDistribution[t.category] += Math.abs(t.amount);
    });

    const bankCount = Object.keys(patterns.spendingByBank).length;
    if (bankCount > 3) {
      patterns.optimizationOpportunities.push({
        type: 'consolidation',
        description: 'Considere centralizar gastos em 2-3 bancos para melhor controle',
        impact: 'Alto',
      });
    }

    return patterns;
  },

  suggestBankOptimization: (banks: Bank[], transactions: Transaction[]): AIInsight[] => {
    const suggestions: AIInsight[] = [];
    const highFeeBank = banks.find((b) => b.id === 'bradesco');
    
    if (highFeeBank && highFeeBank.connected) {
      suggestions.push({
        priority: 'high',
        title: 'Reduzir uso do Bradesco',
        description: 'Você paga R$ 564/ano em tarifas. Migrar operações para Nubank ou Inter economizaria 100%.',
        action: 'Migrar conta corrente',
        savings: 564,
      });
    }

    suggestions.push({
      priority: 'medium',
      title: 'Otimizar por tipo de operação',
      description: 'Use Nubank para débito (cashback), Inter para transferências (ilimitadas), Itaú para crédito (benefícios).',
      action: 'Ver estratégia',
      savings: 1200,
    });

    return suggestions;
  },

  calculateFinancialHealth: (banks: Bank[]) => {
    const metrics = {
      diversification: banks.filter((b) => b.connected).length / 5,
      feeEfficiency: 0.85, 
      spendingControl: 0.72,
      liquidity: 0,
    };

    const totalBalance = banks.filter((b) => b.connected).reduce((sum, b) => sum + b.balance, 0);
    const checkingBalance = banks.filter((b) => b.connected).reduce((sum, b) => sum + b.balance * 0.4, 0);
    metrics.liquidity = totalBalance > 0 ? checkingBalance / totalBalance : 0;

    const score = (
      metrics.diversification * 0.2 +
      metrics.feeEfficiency * 0.3 +
      metrics.spendingControl * 0.3 +
      metrics.liquidity * 0.2
    ) * 1000;

    return {
      score: Math.min(Math.round(score), 1000),
      metrics,
    };
  },
};
