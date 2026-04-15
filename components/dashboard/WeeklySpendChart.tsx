'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AnimatedGlassCard } from '@/components/ui/GlassCard';
import { formatCompact } from '@/lib/utils';

interface WeeklySpendChartProps {
  data: { day: string; amount: number }[];
}

const WEEKEND_DAYS = ['Sat', 'Sun'];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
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
      <div style={{ color: '#94A3B8' }}>{label}</div>
      <div className="font-semibold" style={{ color: '#F0F4FF' }}>{formatCompact(payload[0].value)}</div>
    </div>
  );
}

export function WeeklySpendChart({ data }: WeeklySpendChartProps) {
  const maxAmount = Math.max(...data.map((d) => d.amount));

  return (
    <AnimatedGlassCard index={3} className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-base" style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}>
            Daily Spend
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
            Weekends spike 3.2x
          </p>
        </div>
        <div
          className="text-xs px-2 py-1 rounded-lg"
          style={{ background: 'rgba(255,87,87,0.08)', color: '#FF8080', fontFamily: 'DM Sans, sans-serif' }}
        >
          Weekend warning
        </div>
      </div>

      <div style={{ height: 140 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={24} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
            <XAxis
              dataKey="day"
              tick={{ fill: '#475569', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#334155', fontSize: 10, fontFamily: 'DM Sans, sans-serif' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCompact(v)}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="amount" radius={[6, 6, 2, 2]} animationBegin={300} animationDuration={700}>
              {data.map((entry) => (
                <Cell
                  key={entry.day}
                  fill={
                    WEEKEND_DAYS.includes(entry.day)
                      ? '#FF5757'
                      : entry.amount === maxAmount
                      ? '#F59E0B'
                      : 'rgba(0,229,204,0.5)'
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </AnimatedGlassCard>
  );
}
