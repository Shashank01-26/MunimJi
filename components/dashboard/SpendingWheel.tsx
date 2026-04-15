'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { AnimatedGlassCard } from '@/components/ui/GlassCard';
import { getCategoryMeta, formatCompact } from '@/lib/utils';
import { SpendingByCategory } from '@/types';

interface SpendingWheelProps {
  categories: SpendingByCategory[];
}

const RADIAN = Math.PI / 180;

function CustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }: {
  cx: number; cy: number; midAngle: number;
  innerRadius: number; outerRadius: number; percent: number;
}) {
  if (percent < 0.06) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) {
  if (!active || !payload?.length) return null;
  const meta = getCategoryMeta(payload[0].name as Parameters<typeof getCategoryMeta>[0]);
  return (
    <div
      className="px-3 py-2 rounded-xl text-sm"
      style={{
        background: 'rgba(10,14,30,0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
        fontFamily: 'DM Sans, sans-serif',
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span>{meta.icon}</span>
        <span style={{ color: '#F0F4FF' }}>{meta.label}</span>
      </div>
      <div className="font-semibold" style={{ color: meta.color }}>
        {formatCompact(payload[0].value)}
      </div>
    </div>
  );
}

export function SpendingWheel({ categories }: SpendingWheelProps) {
  const data = categories.map((c) => ({
    name: c.category,
    value: c.amount,
    color: getCategoryMeta(c.category).color,
  }));

  const totalSpend = categories.reduce((s, c) => s + c.amount, 0);

  return (
    <AnimatedGlassCard
      index={4}
      className="p-6"
      style={{ height: '340px' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-base" style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}>
            Spending Breakdown
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
            March 2025
          </p>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold" style={{ color: '#FF5757', fontFamily: 'Syne, sans-serif' }}>
            {formatCompact(totalSpend)}
          </div>
          <div className="text-xs" style={{ color: '#475569' }}>total spent</div>
        </div>
      </div>

      <div className="flex gap-4 h-52">
        {/* Chart */}
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={85}
                paddingAngle={2}
                dataKey="value"
                labelLine={false}
                label={CustomLabel}
                animationBegin={200}
                animationDuration={800}
              >
                {data.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth={1}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="w-36 flex flex-col justify-center space-y-1.5 overflow-y-auto">
          {categories.slice(0, 6).map((cat) => {
            const meta = getCategoryMeta(cat.category);
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: meta.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs truncate" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
                    {meta.label}
                  </div>
                </div>
                <div className="text-xs font-medium flex-shrink-0" style={{ color: meta.color, fontFamily: 'JetBrains Mono, monospace' }}>
                  {cat.percentage.toFixed(0)}%
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedGlassCard>
  );
}
