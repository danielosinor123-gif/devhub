import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'tech' | 'difficulty' | 'achievement';
  className?: string;
}

const variants = {
  default: 'bg-glass border border-glass-border text-surface-300',
  tech: 'bg-glass border border-glass-border text-violet-300',
  difficulty: 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/20 text-violet-300',
  achievement: 'bg-amber-500/10 border border-amber-500/20 text-amber-300',
};

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-all', variants[variant], className)}>
      {children}
    </span>
  );
}
