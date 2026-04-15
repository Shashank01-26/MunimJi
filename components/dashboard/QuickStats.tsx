'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { AnimatedGlassCard } from '@/components/ui/GlassCard';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { getSpendingGrade } from '@/lib/utils';

interface QuickStatsProps {
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  savingsRate: number;
}

export function QuickStats({ totalIncome, totalExpenses, netSavings, savingsRate }: QuickStatsProps) {
  const grade = getSpendingGrade(savingsRate);

  const stats = [
    {
      label: 'Total Income',
      value: totalIncome,
      icon: TrendingUp,
      color: '#00E5CC',
      bg: 'rgba(0,229,204,0.1)',
      prefix: '₹',
      formatter: (v: number) => (v / 1000).toFixed(0) + 'K',
      change: '+8.5% vs last month',
      positive: true,
    },
    {
      label: 'Total Expenses',
      value: totalExpenses,
      icon: TrendingDown,
      color: '#FF5757',
      bg: 'rgba(255,87,87,0.1)',
      prefix: '₹',
      formatter: (v: number) => (v / 1000).toFixed(0) + 'K',
      change: '+12% vs last month',
      positive: false,
    },
    {
      label: 'Net Savings',
      value: netSavings,
      icon: PiggyBank,
      color: '#10B981',
      bg: 'rgba(16,185,129,0.1)',
      prefix: '₹',
      formatter: (v: number) => v.toLocaleString('en-IN'),
      change: 'This month',
      positive: true,
    },
    {
      label: 'Savings Rate',
      value: savingsRate,
      icon: Wallet,
      color: grade.color,
      bg: `${grade.color}18`,
      prefix: '',
      formatter: (v: number) => Math.round(v) + '%',
      change: `Grade ${grade.grade} — ${grade.label}`,
      positive: savingsRate >= 20,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <AnimatedGlassCard
            key={stat.label}
            index={i}
            hover
            className="p-5"
            whileHover={{ scale: 1.02, y: -2 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: stat.bg }}
              >
                <Icon size={18} style={{ color: stat.color }} />
              </div>
              <span
                className="text-xs px-2 py-1 rounded-lg font-medium"
                style={{
                  background: stat.positive ? 'rgba(16,185,129,0.1)' : 'rgba(255,87,87,0.1)',
                  color: stat.positive ? '#6EE7B7' : '#FF8080',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {stat.change}
              </span>
            </div>

            <div
              className="text-2xl font-bold mb-1"
              style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}
            >
              {stat.prefix}
              <AnimatedNumber
                value={stat.value}
                formatter={stat.formatter}
                duration={1000}
              />
            </div>

            <div className="text-sm" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
              {stat.label}
            </div>

            {/* Accent bar */}
            <motion.div
              className="mt-3 h-0.5 rounded-full"
              style={{ background: stat.bg }}
              initial={{ scaleX: 0, transformOrigin: 'left' }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: stat.color, width: `${Math.min(100, (stat.value / (i === 3 ? 100 : 100000)) * 100)}%` }}
              />
            </motion.div>
          </AnimatedGlassCard>
        );
      })}
    </div>
  );
}
