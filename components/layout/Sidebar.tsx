'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  MessageCircle,
  BookOpen,
  Target,
  TrendingUp,
  Upload,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { href: '/chat', label: 'AI Chat', icon: MessageCircle, badge: 'AI' },
  { href: '/story', label: 'Money Story', icon: BookOpen, badge: 'New' },
  { href: '/goals', label: 'Goals', icon: Target, badge: null },
];

const quickStats = [
  { label: 'Savings Rate', value: '14%', color: '#F59E0B' },
  { label: 'This Month', value: '-₹73K', color: '#FF5757' },
  { label: 'Invested', value: '₹8K', color: '#00E5CC' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed left-0 top-0 h-screen w-64 flex flex-col z-40"
      style={{
        background: 'rgba(3, 6, 15, 0.8)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(24px)',
      }}
    >
      {/* Logo */}
      <div className="px-6 pt-8 pb-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg relative"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #00E5CC)' }}
          >
            <span>₹</span>
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(0,229,204,0.5))' }}
            />
          </div>
          <div>
            <div className="font-display font-bold text-base" style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}>
              MunimJi
            </div>
            <div className="text-xs" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>AI Money OS</div>
          </div>
        </Link>
      </div>

      {/* User pill */}
      <div className="px-4 mb-6">
        <div
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)' }}
          >
            R
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate" style={{ color: '#F0F4FF', fontFamily: 'DM Sans, sans-serif' }}>Rahul Sharma</div>
            <div className="text-xs truncate" style={{ color: '#475569' }}>March 2025</div>
          </div>
          <Sparkles size={14} style={{ color: '#00E5CC' }} />
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 flex-1">
        <div className="text-xs font-semibold uppercase tracking-widest mb-3 px-3" style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}>
          Menu
        </div>
        {navItems.map((item, i) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 group relative',
                  'transition-all duration-200'
                )}
                style={{
                  background: isActive ? 'rgba(0,229,204,0.1)' : 'transparent',
                  border: isActive ? '1px solid rgba(0,229,204,0.2)' : '1px solid transparent',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: 'rgba(0,229,204,0.06)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  size={18}
                  className="relative z-10 transition-colors"
                  style={{ color: isActive ? '#00E5CC' : '#475569' }}
                />
                <span
                  className="flex-1 text-sm font-medium relative z-10"
                  style={{
                    color: isActive ? '#F0F4FF' : '#64748B',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-md font-medium relative z-10"
                    style={{
                      background: item.badge === 'AI' ? 'rgba(124,58,237,0.2)' : 'rgba(245,158,11,0.2)',
                      color: item.badge === 'AI' ? '#A78BFA' : '#FCD34D',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight size={14} className="relative z-10" style={{ color: '#00E5CC' }} />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Quick Stats */}
      <div className="px-4 mb-4">
        <div className="text-xs font-semibold uppercase tracking-widest mb-3 px-1" style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}>
          Quick Stats
        </div>
        <div
          className="rounded-xl p-3 space-y-2.5"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
        >
          {quickStats.map((stat) => (
            <div key={stat.label} className="flex items-center justify-between">
              <span className="text-xs" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>{stat.label}</span>
              <span className="text-xs font-semibold font-mono" style={{ color: stat.color }}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Upload CTA */}
      <div className="px-4 pb-6">
        <Link href="/goals">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(0,229,204,0.1))',
              border: '1px solid rgba(124,58,237,0.3)',
            }}
          >
            <Upload size={14} style={{ color: '#A78BFA' }} />
            <span className="text-xs font-medium" style={{ color: '#A78BFA', fontFamily: 'DM Sans, sans-serif' }}>
              Upload Statement
            </span>
          </motion.div>
        </Link>
      </div>
    </motion.aside>
  );
}
