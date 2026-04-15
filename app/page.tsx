'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Upload, BookOpen, RefreshCw } from 'lucide-react';
import { QuickStats } from '@/components/dashboard/QuickStats';
import { SpendingWheel } from '@/components/dashboard/SpendingWheel';
import { InsightCard } from '@/components/dashboard/InsightCard';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { WeeklySpendChart } from '@/components/dashboard/WeeklySpendChart';
import { DashboardData } from '@/types';
import { SAMPLE_DASHBOARD } from '@/lib/sample-data';

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>(SAMPLE_DASHBOARD);
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/dashboard');
      if (res.ok) setData(await res.json());
    } catch {}
    setLoading(false);
  };

  return (
    <div className="px-8 py-8 max-w-7xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1
            className="text-3xl font-bold leading-tight"
            style={{ fontFamily: 'Syne, sans-serif', color: '#F0F4FF' }}
          >
            Good evening, Rahul
          </h1>
          <p className="text-sm mt-1" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
            March 2025 &nbsp;·&nbsp; Here&apos;s your financial picture
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={refresh}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#94A3B8',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </motion.button>

          <Link href="/story">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
                color: '#fff',
                fontFamily: 'DM Sans, sans-serif',
                boxShadow: '0 4px 15px rgba(124,58,237,0.35)',
              }}
            >
              <BookOpen size={14} />
              View Story
              <ArrowRight size={14} />
            </motion.div>
          </Link>
        </div>
      </motion.div>

      {/* Quick Stats Row */}
      <QuickStats
        totalIncome={data.totalIncome}
        totalExpenses={data.totalExpenses}
        netSavings={data.netSavings}
        savingsRate={data.savingsRate}
      />

      {/* Middle Row: Weekly + Spending Wheel */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mt-4">
        <div className="lg:col-span-2">
          <WeeklySpendChart data={data.weeklyTrend} />
        </div>
        <div className="lg:col-span-3">
          <SpendingWheel categories={data.topCategories} />
        </div>
      </div>

      {/* Bottom Row: Transactions + Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mt-4 pb-8">
        {/* Transactions */}
        <div className="lg:col-span-3">
          <RecentTransactions transactions={data.recentTransactions} />
        </div>

        {/* Insights Panel */}
        <div className="lg:col-span-2 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-between px-1"
          >
            <h3
              className="font-semibold text-base"
              style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}
            >
              AI Insights
            </h3>
            <span
              className="text-xs"
              style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}
            >
              4 this month
            </span>
          </motion.div>

          {data.insights.map((insight, i) => (
            <InsightCard key={insight.id} insight={insight} index={i} />
          ))}

          {/* Upload CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.01 }}
            className="rounded-xl p-4 cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(0,229,204,0.06) 100%)',
              border: '1px dashed rgba(124,58,237,0.3)',
            }}
          >
            <Link href="/goals" className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(124,58,237,0.15)' }}
              >
                <Upload size={16} style={{ color: '#A78BFA' }} />
              </div>
              <div>
                <div
                  className="text-sm font-medium"
                  style={{ color: '#F0F4FF', fontFamily: 'DM Sans, sans-serif' }}
                >
                  Upload Bank Statement
                </div>
                <div
                  className="text-xs"
                  style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}
                >
                  PDF → Auto-categorized insights
                </div>
              </div>
              <ArrowRight size={14} className="ml-auto" style={{ color: '#A78BFA' }} />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
