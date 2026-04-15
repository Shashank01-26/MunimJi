import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TransactionCategory } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompact(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount}`;
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

export function formatShortDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(date));
}

export const CATEGORY_META: Record<TransactionCategory, { icon: string; color: string; label: string; gradient: string }> = {
  FOOD: { icon: '🍜', color: '#FF7B7B', label: 'Food & Dining', gradient: 'from-orange-500 to-red-500' },
  TRANSPORT: { icon: '🚗', color: '#60A5FA', label: 'Transport', gradient: 'from-blue-400 to-cyan-500' },
  ENTERTAINMENT: { icon: '🎬', color: '#A78BFA', label: 'Entertainment', gradient: 'from-violet-500 to-purple-600' },
  SHOPPING: { icon: '🛍️', color: '#F472B6', label: 'Shopping', gradient: 'from-pink-400 to-rose-500' },
  HEALTHCARE: { icon: '💊', color: '#34D399', label: 'Healthcare', gradient: 'from-emerald-400 to-teal-500' },
  UTILITIES: { icon: '⚡', color: '#FCD34D', label: 'Utilities', gradient: 'from-yellow-400 to-amber-500' },
  RENT: { icon: '🏠', color: '#6EE7B7', label: 'Rent & Housing', gradient: 'from-teal-300 to-emerald-500' },
  SALARY: { icon: '💰', color: '#00E5CC', label: 'Salary', gradient: 'from-teal-400 to-cyan-500' },
  INVESTMENT: { icon: '📈', color: '#818CF8', label: 'Investment', gradient: 'from-indigo-400 to-violet-500' },
  SUBSCRIPTION: { icon: '📱', color: '#FB923C', label: 'Subscriptions', gradient: 'from-orange-400 to-amber-500' },
  TRAVEL: { icon: '✈️', color: '#38BDF8', label: 'Travel', gradient: 'from-sky-400 to-blue-500' },
  EDUCATION: { icon: '📚', color: '#4ADE80', label: 'Education', gradient: 'from-green-400 to-emerald-500' },
  OTHER: { icon: '💫', color: '#94A3B8', label: 'Other', gradient: 'from-slate-400 to-slate-500' },
};

export function getCategoryMeta(category: TransactionCategory) {
  return CATEGORY_META[category] || CATEGORY_META.OTHER;
}

export function calculateSavingsRate(income: number, expenses: number): number {
  if (income === 0) return 0;
  return Math.round(((income - expenses) / income) * 100);
}

export function getSpendingGrade(savingsRate: number): { grade: string; label: string; color: string } {
  if (savingsRate >= 30) return { grade: 'A', label: 'Excellent', color: '#10B981' };
  if (savingsRate >= 20) return { grade: 'B', label: 'Good', color: '#00E5CC' };
  if (savingsRate >= 10) return { grade: 'C', label: 'Fair', color: '#F59E0B' };
  if (savingsRate >= 0) return { grade: 'D', label: 'Needs Work', color: '#FF5757' };
  return { grade: 'F', label: 'Overspending', color: '#EF4444' };
}

export function generateMonthlyProjections(
  monthlySavings: number,
  months = 12
): { month: number; label: string; amount: number; withOptimization: number }[] {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonth = new Date().getMonth();

  return Array.from({ length: months }, (_, i) => ({
    month: i + 1,
    label: labels[(currentMonth + i) % 12],
    amount: monthlySavings * (i + 1),
    withOptimization: monthlySavings * 1.2 * (i + 1),
  }));
}
