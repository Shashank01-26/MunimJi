export type TransactionType = 'INCOME' | 'EXPENSE' | 'TRANSFER';
export type TransactionCategory =
  | 'FOOD'
  | 'TRANSPORT'
  | 'ENTERTAINMENT'
  | 'SHOPPING'
  | 'HEALTHCARE'
  | 'UTILITIES'
  | 'RENT'
  | 'SALARY'
  | 'INVESTMENT'
  | 'SUBSCRIPTION'
  | 'TRAVEL'
  | 'EDUCATION'
  | 'OTHER';

export type GoalStatus = 'ACTIVE' | 'COMPLETED' | 'PAUSED';
export type InsightType = 'PATTERN' | 'WARNING' | 'ACHIEVEMENT' | 'SUGGESTION' | 'SUMMARY';

export interface User {
  id: string;
  name: string;
  email: string;
  currency: string;
  monthlySalary?: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  description: string;
  merchant?: string;
  date: string;
  isImpulse?: boolean;
  tags?: string[];
}

export interface Category {
  id: string;
  name: TransactionCategory;
  icon: string;
  color: string;
  budget?: number;
  spent: number;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  status: GoalStatus;
  emoji: string;
  createdAt: string;
}

export interface Insight {
  id: string;
  userId: string;
  type: InsightType;
  title: string;
  body: string;
  data?: Record<string, unknown>;
  month: string;
  createdAt: string;
}

export interface MoneyStoryCard {
  id: string;
  type: 'INTRO' | 'SPENDING' | 'PATTERN' | 'WARNING' | 'WIN' | 'ADVICE' | 'OUTRO';
  title: string;
  body: string;
  stat?: string;
  statLabel?: string;
  emoji?: string;
  color?: string;
  gradient?: string;
}

export interface SpendingByCategory {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  count: number;
  trend: 'UP' | 'DOWN' | 'STABLE';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  insights?: string[];
}

export interface SavingsProjection {
  month: number;
  label: string;
  amount: number;
  withOptimization: number;
}

export interface DashboardData {
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  savingsRate: number;
  topCategories: SpendingByCategory[];
  recentTransactions: Transaction[];
  insights: Insight[];
  weeklyTrend: { day: string; amount: number }[];
}
