import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'teal' | 'violet' | 'amber' | 'coral' | 'emerald' | 'default';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
  const variants = {
    teal: 'bg-[rgba(0,229,204,0.12)] text-[#00E5CC] border border-[rgba(0,229,204,0.2)]',
    violet: 'bg-[rgba(124,58,237,0.12)] text-[#A78BFA] border border-[rgba(124,58,237,0.2)]',
    amber: 'bg-[rgba(245,158,11,0.12)] text-[#FCD34D] border border-[rgba(245,158,11,0.2)]',
    coral: 'bg-[rgba(255,87,87,0.12)] text-[#FF8080] border border-[rgba(255,87,87,0.2)]',
    emerald: 'bg-[rgba(16,185,129,0.12)] text-[#6EE7B7] border border-[rgba(16,185,129,0.2)]',
    default: 'bg-[rgba(255,255,255,0.08)] text-[#94A3B8] border border-[rgba(255,255,255,0.08)]',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
  };

  return (
    <span className={cn('inline-flex items-center rounded-full font-medium', variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
}
