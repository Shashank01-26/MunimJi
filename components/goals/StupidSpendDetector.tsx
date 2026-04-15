'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, AlertTriangle, Loader2 } from 'lucide-react';
import { AnimatedGlassCard } from '@/components/ui/GlassCard';
import { formatCurrency } from '@/lib/utils';

interface StupidSpend {
  description: string;
  amount: number;
  reason: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  alternative: string;
}

const SEVERITY_CONFIG = {
  HIGH: { color: '#FF5757', bg: 'rgba(255,87,87,0.08)', label: '🔥 High', border: 'rgba(255,87,87,0.2)' },
  MEDIUM: { color: '#F59E0B', bg: 'rgba(245,158,11,0.08)', label: '⚠️ Medium', border: 'rgba(245,158,11,0.2)' },
  LOW: { color: '#94A3B8', bg: 'rgba(148,163,184,0.06)', label: 'ℹ️ Low', border: 'rgba(148,163,184,0.15)' },
};

const MOCK_SPENDS: StupidSpend[] = [
  { description: 'Nike Air Max Sneakers', amount: 12999, reason: 'Impulse buy on weekend — you already own 3 pairs. No prior research.', severity: 'HIGH', alternative: 'Wait 48 hours before any purchase over ₹5,000.' },
  { description: 'Zomato + Swiggy (20 orders)', amount: 7700, reason: 'One food delivery order every 1.5 days is a spending leak, not convenience.', severity: 'HIGH', alternative: 'Meal prep Sundays, order max 8x/month. Saves ~₹4K.' },
  { description: 'Weekend entertainment binge', amount: 6800, reason: 'Concerts + movies 2 weekends in a row with no monthly cap.', severity: 'MEDIUM', alternative: 'Set a ₹2,000/weekend entertainment budget.' },
];

export function StupidSpendDetector() {
  const [spends, setSpends] = useState<StupidSpend[]>(MOCK_SPENDS);
  const [roast, setRoast] = useState<string>('You basically donated ₹27K to Nike and food delivery apps this month. Zomato investors thank you.');
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);

  const totalWasted = spends.reduce((s, sp) => s + sp.amount, 0);

  const analyze = async () => {
    setLoading(true);
    setAnalyzed(false);
    try {
      // Simulated API call
      await new Promise((r) => setTimeout(r, 1500));
      setAnalyzed(true);
    } catch {}
    setLoading(false);
  };

  return (
    <AnimatedGlassCard index={1} className="p-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Zap size={18} style={{ color: '#FF5757' }} />
          <h3
            className="font-semibold text-base"
            style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}
          >
            Stupid Spend Detector
          </h3>
        </div>
        <span
          className="text-xs px-2 py-1 rounded-lg font-mono"
          style={{
            background: 'rgba(255,87,87,0.1)',
            color: '#FF8080',
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          {formatCurrency(totalWasted)} wasted
        </span>
      </div>

      {/* Roast line */}
      {analyzed && roast && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl px-4 py-3 mb-4 text-sm italic"
          style={{
            background: 'rgba(255,87,87,0.06)',
            border: '1px solid rgba(255,87,87,0.12)',
            color: '#FF8080',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          &ldquo;{roast}&rdquo;
        </motion.div>
      )}

      {/* Spends list */}
      <AnimatePresence>
        {analyzed && (
          <div className="space-y-3 mb-4">
            {spends.map((spend, i) => {
              const config = SEVERITY_CONFIG[spend.severity];
              return (
                <motion.div
                  key={spend.description}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-xl p-3"
                  style={{ background: config.bg, border: `1px solid ${config.border}` }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium" style={{ color: config.color, fontFamily: 'DM Sans, sans-serif' }}>
                          {config.label}
                        </span>
                      </div>
                      <div
                        className="text-sm font-semibold mt-0.5"
                        style={{ color: '#E2E8F0', fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {spend.description}
                      </div>
                    </div>
                    <div
                      className="text-sm font-semibold font-mono flex-shrink-0"
                      style={{ color: config.color, fontFamily: 'JetBrains Mono, monospace' }}
                    >
                      {formatCurrency(spend.amount)}
                    </div>
                  </div>
                  <p
                    className="text-xs mb-2"
                    style={{ color: '#64748B', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {spend.reason}
                  </p>
                  <div className="flex items-start gap-1.5">
                    <span className="text-xs" style={{ color: '#4ADE80' }}>→</span>
                    <span
                      className="text-xs"
                      style={{ color: '#4ADE80', fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {spend.alternative}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={analyze}
        disabled={loading}
        className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
        style={{
          background: 'rgba(255,87,87,0.12)',
          border: '1px solid rgba(255,87,87,0.25)',
          color: '#FF8080',
          fontFamily: 'DM Sans, sans-serif',
        }}
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <AlertTriangle size={14} />}
        {loading ? 'Analyzing your regrets…' : 'Re-analyze Transactions'}
      </motion.button>
    </AnimatedGlassCard>
  );
}
