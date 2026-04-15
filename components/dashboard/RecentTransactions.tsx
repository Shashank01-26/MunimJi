'use client';

import { motion } from 'framer-motion';
import { AnimatedGlassCard } from '@/components/ui/GlassCard';
import { getCategoryMeta, formatCurrency, formatShortDate } from '@/lib/utils';
import { Transaction } from '@/types';
import { Zap } from 'lucide-react';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <AnimatedGlassCard index={5} className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3
          className="font-semibold text-base"
          style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}
        >
          Recent Transactions
        </h3>
        <span
          className="text-xs px-2 py-1 rounded-lg"
          style={{
            background: 'rgba(0,229,204,0.08)',
            color: '#00E5CC',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          {transactions.length} this month
        </span>
      </div>

      <div className="space-y-1">
        {transactions.map((tx, i) => {
          const meta = getCategoryMeta(tx.category);
          const isExpense = tx.type === 'EXPENSE';

          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.04 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl group cursor-default"
              style={{ transition: 'background 150ms' }}
              whileHover={{ background: 'rgba(255,255,255,0.03)' }}
            >
              {/* Icon */}
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                style={{ background: `${meta.color}15` }}
              >
                {meta.icon}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className="text-sm font-medium truncate"
                    style={{ color: '#E2E8F0', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {tx.description}
                  </span>
                  {tx.isImpulse && (
                    <Zap size={11} style={{ color: '#F59E0B', flexShrink: 0 }} />
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className="text-xs"
                    style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {tx.merchant || meta.label}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-700 inline-block" />
                  <span
                    className="text-xs"
                    style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {formatShortDate(tx.date)}
                  </span>
                </div>
              </div>

              {/* Amount */}
              <div className="text-right flex-shrink-0">
                <div
                  className="text-sm font-semibold font-mono"
                  style={{
                    color: isExpense ? '#FF8080' : '#6EE7B7',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {isExpense ? '−' : '+'}{formatCurrency(tx.amount)}
                </div>
                <div
                  className="text-xs"
                  style={{ color: meta.color + '99', fontFamily: 'DM Sans, sans-serif' }}
                >
                  {meta.label}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </AnimatedGlassCard>
  );
}
