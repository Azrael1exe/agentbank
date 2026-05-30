import { Bank, Transaction, Fee, Consent } from './types';

export const MOCK_BANKS: Bank[] = [
  {
    id: 'itau',
    name: 'Itaú',
    logo: 'IT',
    color: 'bg-orange-500',
    connected: true,
    balance: 15420.50,
    accounts: ['Conta Corrente', 'Poupança', 'CDB'],
    lastSync: '2 min atrás',
    consentExpiry: '2026-08-29',
  },
  {
    id: 'nubank',
    name: 'Nubank',
    logo: 'NU',
    color: 'bg-purple-600',
    connected: true,
    balance: 8750.00,
    accounts: ['Conta', 'NuInvest', 'Caixinhas'],
    lastSync: '5 min atrás',
    consentExpiry: '2026-09-15',
  },
  {
    id: 'bradesco',
    name: 'Bradesco',
    logo: 'BR',
    color: 'bg-red-600',
    connected: true,
    balance: 12300.00,
    accounts: ['Conta Corrente', 'Poupança'],
    lastSync: '1 min atrás',
    consentExpiry: '2026-08-20',
  },
  {
    id: 'inter',
    name: 'Banco Inter',
    logo: 'IN',
    color: 'bg-orange-600',
    connected: true,
    balance: 6890.50,
    accounts: ['Conta Digital', 'Investimentos'],
    lastSync: '3 min atrás',
    consentExpiry: '2026-09-01',
  },
  {
    id: 'santander',
    name: 'Santander',
    logo: 'ST',
    color: 'bg-red-500',
    connected: false,
    balance: 0,
    accounts: [],
    lastSync: 'Nunca',
    consentExpiry: null,
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 1, bankId: 'nubank', title: 'Supermercado Extra', category: 'food', amount: -450.80, date: 'Hoje, 14:30', autoCategorized: true },
  { id: 2, bankId: 'itau', title: 'Salário', category: 'income', amount: 8500.00, date: 'Hoje, 09:00', autoCategorized: true },
  { id: 3, bankId: 'bradesco', title: 'Netflix', category: 'bills', amount: -39.90, date: 'Ontem, 20:15', autoCategorized: true },
  { id: 4, bankId: 'inter', title: 'Uber', category: 'transport', amount: -28.50, date: 'Ontem, 19:45', autoCategorized: true },
  { id: 5, bankId: 'nubank', title: 'Amazon', category: 'shopping', amount: -289.90, date: 'Ontem, 15:20', autoCategorized: true },
  { id: 6, bankId: 'itau', title: 'Conta de Luz', category: 'bills', amount: -245.00, date: '2 dias atrás', autoCategorized: true },
  { id: 7, bankId: 'bradesco', title: 'Restaurante', category: 'food', amount: -120.00, date: '2 dias atrás', autoCategorized: true },
  { id: 8, bankId: 'inter', title: 'Transferência PIX', category: 'transfer', amount: -500.00, date: '3 dias atrás', autoCategorized: false },
];

export const MOCK_FEES: Fee[] = [
  { bank: 'Itaú', monthly: 25.00, transfer: 0, withdrawal: 8.50, yearly: 402.00 },
  { bank: 'Nubank', monthly: 0, transfer: 0, withdrawal: 0, yearly: 0 },
  { bank: 'Bradesco', monthly: 32.00, transfer: 5.00, withdrawal: 10.00, yearly: 564.00 },
  { bank: 'Inter', monthly: 0, transfer: 0, withdrawal: 0, yearly: 0 },
];

export const MOCK_CONSENTS: Consent[] = [
  { id: 1, bank: 'Itaú', scope: 'Leitura de saldo e extrato', granted: '2025-05-29', expires: '2026-08-29', status: 'active' },
  { id: 2, bank: 'Nubank', scope: 'Leitura completa + Pagamentos', granted: '2025-05-29', expires: '2026-09-15', status: 'active' },
  { id: 3, bank: 'Bradesco', scope: 'Leitura de saldo', granted: '2025-05-29', expires: '2026-08-20', status: 'active' },
];

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};
