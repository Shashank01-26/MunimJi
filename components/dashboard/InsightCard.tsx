'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Trophy, Lightbulb, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Insight } from '@/types';

const TYPE_CONFIG = {
  WARNING: { icon: AlertTriangle, color: '#FF5757', bg: 'rgba(255,87,87,0.08)', border: 'rgba(255,87,87,0.2)', label: 'Warning' },
  PATTERN: { icon: Activity, color: '#F59E0B', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', label: 'Pattern' },
  ACHIEVEMENT: { icon: Trophy, color: '#00E5CC', bg: 'rgba(0,229,204,0.08)', border: 'rgba(0,229,204,0.2)', label: 'Win' },
  SUGGESTION: { icon: Lightbulb, color: '#A78BFA', bg: 'rgba(124,58,237,0.08)', border: 'rgba(124,58,237,0.2)', label: 'Tip' },
  SUMMARY: { icon: TrendingUp, color: '#60A5FA', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)', label: 'Summary' },
};

interface InsightCardProps {
  insight: Insight;
  index?: number;
}

export function InsightCard({ insight, index = 0 }: InsightCardProps) {
  const config = TYPE_CONFIG[insight.type] || TYPE_CONFIG.SUMMARY;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ scale: 1.01, y: -1 }}
      className="rounded-xl p-4 cursor-default"
      style={{
        background: config.bg,
        border: `1px solid ${config.border}`,
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ background: `${config.color}18` }}
        >
          <Icon size={15} style={{ color: config.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: config.color, fontFamily: 'DM Sans, sans-serif' }}
            >
              {config.label}
            </span>
          </div>
          <h4
            className="text-sm font-semibold mb-1 leading-snug"
            style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}
          >
            {insight.title}
          </h4>
          <p
            className="text-xs leading-relaxed"
            style={{ color: '#64748B', fontFamily: 'DM Sans, sans-serif' }}
          >
            {insight.body}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
