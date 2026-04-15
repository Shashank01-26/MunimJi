'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { AnimatedGlassCard } from '@/components/ui/GlassCard';
import { formatCompact, formatCurrency } from '@/lib/utils';
import { SavingsProjection } from '@/types';
import { Loader2, TrendingUp } from 'lucide-react';

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-3 py-2 rounded-xl text-sm"
      style={{
        background: 'rgba(10,14,30,0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
        fontFamily: 'DM Sans, sans-serif',
      }}
    >
      <div style={{ color: '#94A3B8', marginBottom: 4 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.name === 'amount' ? '#00E5CC' : '#A78BFA' }}>
          {p.name === 'amount' ? 'Current' : 'Optimized'}: {formatCompact(p.value)}
        </div>
      ))}
    </div>
  );
}

export function SavingsPredictor() {
  const [income, setIncome] = useState(85000);
  const [expenses, setExpenses] = useState(73145);
  const [projections, setProjections] = useState<SavingsProjection[] | null>(null);
  const [advice, setAdvice] = useState<{ headline: string; topRecommendation: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const savings = income - expenses;
  const savingsRate = income > 0 ? Math.round((savings / income) * 100) : 0;

  const calculate = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/savings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ income, expenses }),
      });
      if (res.ok) {
        const data = await res.json();
        setProjections(data.projections);
        setAdvice(data.advice);
      }
    } catch {}
    setLoading(false);
  }, [income, expenses]);

  // Simple local projections while idle
  const localProjections: SavingsProjection[] = Array.from({ length: 12 }, (_, i) => {
    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const currentMonth = new Date().getMonth();
    return {
      month: i + 1,
      label: labels[(currentMonth + i) % 12],
      amount: savings * (i + 1),
      withOptimization: savings * 1.3 * (i + 1),
    };
  });

  const displayProjections = projections || localProjections;

  return (
    <AnimatedGlassCard index={0} className="p-6">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp size={18} style={{ color: '#00E5CC' }} />
        <h3 className="font-semibold text-base" style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}>
          Smart Savings Predictor
        </h3>
      </div>

      {/* Sliders */}
      <div className="space-y-5 mb-6">
        {/* Income slider */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              Monthly Income
            </label>
            <span className="text-sm font-semibold font-mono" style={{ color: '#00E5CC' }}>
              {formatCurrency(income)}
            </span>
          </div>
          <input
            type="range"
            min={20000}
            max={300000}
            step={1000}
            value={income}
            onChange={(e) => setIncome(parseInt(e.target.value))}
            className="w-full"
            style={{ accentColor: '#00E5CC' }}
          />
          <div className="flex justify-between text-xs mt-1" style={{ color: '#334155' }}>
            <span>₹20K</span><span>₹3L</span>
          </div>
        </div>

        {/* Expenses slider */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              Monthly Expenses
            </label>
            <span className="text-sm font-semibold font-mono" style={{ color: '#FF5757' }}>
              {formatCurrency(expenses)}
            </span>
          </div>
          <input
            type="range"
            min={5000}
            max={income}
            step={500}
            value={Math.min(expenses, income)}
            onChange={(e) => setExpenses(parseInt(e.target.value))}
            className="w-full"
            style={{ accentColor: '#FF5757' }}
          />
          <div className="flex justify-between text-xs mt-1" style={{ color: '#334155' }}>
            <span>₹5K</span><span>{formatCompact(income)}</span>
          </div>
        </div>
      </div>

      {/* Live metrics */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Monthly Savings', value: formatCurrency(Math.max(0, savings)), color: savings >= 0 ? '#00E5CC' : '#FF5757' },
          { label: 'Savings Rate', value: `${Math.max(0, savingsRate)}%`, color: savingsRate >= 20 ? '#10B981' : savingsRate >= 10 ? '#F59E0B' : '#FF5757' },
          { label: 'Annual Savings', value: formatCompact(Math.max(0, savings * 12)), color: '#A78BFA' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl p-3 text-center"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="text-base font-bold font-mono" style={{ color: stat.color, fontFamily: 'Syne, sans-serif' }}>
              {stat.value}
            </div>
            <div className="text-xs mt-0.5" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ height: 160 }} className="mb-5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={displayProjections} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00E5CC" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00E5CC" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="violetGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="label" tick={{ fill: '#334155', fontSize: 10, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#334155', fontSize: 10, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCompact(v)} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="withOptimization" stroke="#A78BFA" strokeWidth={1.5} fill="url(#violetGrad)" dot={false} />
            <Area type="monotone" dataKey="amount" stroke="#00E5CC" strokeWidth={2} fill="url(#tealGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* AI Advice */}
      {advice && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl p-4 mb-4"
          style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)' }}
        >
          <div className="text-sm font-medium mb-1" style={{ color: '#C4B5FD', fontFamily: 'DM Sans, sans-serif' }}>
            {advice.headline}
          </div>
          <div className="text-xs" style={{ color: '#6B7280', fontFamily: 'DM Sans, sans-serif' }}>
            💡 {advice.topRecommendation}
          </div>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={calculate}
        disabled={loading}
        className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
        style={{
          background: 'linear-gradient(135deg, #7C3AED, #4F46E5)',
          color: 'white',
          fontFamily: 'DM Sans, sans-serif',
          boxShadow: '0 4px 12px rgba(124,58,237,0.3)',
        }}
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <TrendingUp size={14} />}
        {loading ? 'Calculating…' : 'Get AI Savings Advice'}
      </motion.button>
    </AnimatedGlassCard>
  );
}
