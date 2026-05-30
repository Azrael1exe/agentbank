export interface Bank {
  id: string;
  name: string;
  logo: string;
  color: string;
  connected: boolean;
  balance: number;
  accounts: string[];
  lastSync: string;
  consentExpiry: string | null;
}

export interface Transaction {
  id: number;
  bankId: string;
  title: string;
  category: 'food' | 'transport' | 'shopping' | 'bills' | 'income' | 'transfer' | 'other';
  amount: number;
  date: string;
  autoCategorized: boolean;
}

export interface Fee {
  bank: string;
  monthly: number;
  transfer: number;
  withdrawal: number;
  yearly: number;
}

export interface Consent {
  id: number;
  bank: string;
  scope: string;
  granted: string;
  expires: string;
  status: 'active' | 'expired' | 'revoked';
}

export interface AIInsight {
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  action: string;
  savings?: number;
}

export interface UpcomingBill {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  bankId: string;
  probability: number;
}

export interface FinancialMetrics {
  diversification: number;
  feeEfficiency: number;
  spendingControl: number;
  liquidity: number;
}

export type ViewState = 'dashboard' | 'banks' | 'transactions' | 'analysis';
