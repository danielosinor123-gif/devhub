'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  gradient?: boolean;
  delay?: number;
}

export default function GlassCard({ children, className, hover = true, glow = false, gradient = false, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        'rounded-2xl border border-glass-border transition-all duration-300',
        hover && 'hover:border-glass-border-hover hover:shadow-xl hover:shadow-black/20',
        glow && 'shadow-lg shadow-violet-500/5',
        gradient ? 'bg-gradient-to-br from-glass via-glass to-glass/50' : 'bg-glass',
        gradient && 'gradient-border',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
