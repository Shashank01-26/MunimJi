'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  glow?: 'teal' | 'violet' | 'amber' | 'coral' | 'none';
  hover?: boolean;
  elevated?: boolean;
  children: React.ReactNode;
}

export function GlassCard({
  children,
  className,
  glow = 'none',
  hover = false,
  elevated = false,
  ...props
}: GlassCardProps) {
  const glowClass = {
    teal: 'glow-teal',
    violet: 'glow-violet',
    amber: '',
    coral: '',
    none: '',
  }[glow];

  return (
    <motion.div
      className={cn(
        elevated ? 'glass-elevated' : 'glass',
        hover && 'glass-hover cursor-pointer',
        'rounded-2xl',
        glowClass,
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedGlassCard({
  children,
  className,
  index = 0,
  ...props
}: GlassCardProps & { index?: number }) {
  return (
    <GlassCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      {...props}
    >
      {children}
    </GlassCard>
  );
}
