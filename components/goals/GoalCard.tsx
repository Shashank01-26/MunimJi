'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Target } from 'lucide-react';
import { Goal } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';

interface GoalCardProps {
  goal: Goal;
  index: number;
}

export function GoalCard({ goal, index }: GoalCardProps) {
  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const remaining = goal.targetAmount - goal.currentAmount;
  const isCompleted = goal.status === 'COMPLETED' || progress >= 100;

  // Calculate months to complete based on ₹8K monthly savings allocation
  const monthlySavings = 8000;
  const monthsLeft = remaining > 0 ? Math.ceil(remaining / monthlySavings) : 0;

  const progressColor = isCompleted
    ? '#10B981'
    : progress > 60
    ? '#00E5CC'
    : progress > 30
    ? '#F59E0B'
    : '#7C3AED';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ scale: 1.01, y: -2 }}
      className="rounded-2xl p-5"
      style={{
        background: isCompleted
          ? 'rgba(16,185,129,0.06)'
          : 'rgba(255,255,255,0.04)',
        border: `1px solid ${isCompleted ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.08)'}`,
        cursor: 'default',
      }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div
          className="text-3xl w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          {goal.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3
              className="font-semibold text-base truncate"
              style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}
            >
              {goal.title}
            </h3>
            {isCompleted && <CheckCircle size={14} style={{ color: '#10B981', flexShrink: 0 }} />}
          </div>
          {goal.description && (
            <p className="text-xs mt-0.5 truncate" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
              {goal.description}
            </p>
          )}
        </div>
        <div className="text-right flex-shrink-0">
          <div
            className="text-sm font-semibold"
            style={{ color: progressColor, fontFamily: 'JetBrains Mono, monospace' }}
          >
            {progress.toFixed(0)}%
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="h-2 rounded-full mb-3 overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.06)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: isCompleted ? '#10B981' : `linear-gradient(90deg, ${progressColor}99, ${progressColor})` }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>

      {/* Amounts */}
      <div className="flex items-center justify-between">
        <div>
          <span
            className="text-base font-bold"
            style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}
          >
            {formatCurrency(goal.currentAmount)}
          </span>
          <span className="text-sm" style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}>
            {' '}/ {formatCurrency(goal.targetAmount)}
          </span>
        </div>

        <div className="text-right">
          {isCompleted ? (
            <span
              className="text-xs px-2 py-1 rounded-lg font-medium"
              style={{ background: 'rgba(16,185,129,0.12)', color: '#6EE7B7', fontFamily: 'DM Sans, sans-serif' }}
            >
              Achieved 🎉
            </span>
          ) : (
            <div>
              <div className="text-xs" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
                {formatCurrency(remaining)} left
              </div>
              {monthsLeft > 0 && (
                <div className="text-xs" style={{ color: progressColor, fontFamily: 'DM Sans, sans-serif' }}>
                  ~{monthsLeft} months
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Deadline */}
      {goal.deadline && !isCompleted && (
        <div
          className="flex items-center gap-1.5 mt-3 pt-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <Calendar size={11} style={{ color: '#334155' }} />
          <span className="text-xs" style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}>
            Deadline: {formatDate(goal.deadline)}
          </span>
        </div>
      )}
    </motion.div>
  );
}
