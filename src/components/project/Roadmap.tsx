'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import { RoadmapItem } from '@/lib/types';
import { cn } from '@/lib/utils';

interface RoadmapProps {
  items: RoadmapItem[];
}

const statusConfig = {
  planned: { label: 'Planned', color: 'text-surface-400', bg: 'bg-surface-700/50' },
  in_progress: { label: 'In Progress', color: 'text-violet-400', bg: 'bg-violet-500/20' },
  completed: { label: 'Completed', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
};

export default function Roadmap({ items }: RoadmapProps) {
  if (items.length === 0) return null;

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Roadmap</h3>
      <div className="space-y-3">
        {items.map((item, i) => {
          const config = statusConfig[item.status];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                'p-4 rounded-xl border transition-all',
                item.status === 'completed'
                  ? 'bg-emerald-500/5 border-emerald-500/20'
                  : 'bg-glass border-glass-border'
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <h4 className={cn(
                  'text-sm font-semibold',
                  item.status === 'completed' ? 'text-emerald-300' : 'text-white'
                )}>
                  {item.title}
                </h4>
                <span className={cn('px-2 py-0.5 rounded text-xs font-medium', config.bg, config.color)}>
                  {config.label}
                </span>
              </div>
              <p className="text-sm text-surface-400">{item.description}</p>
              {item.date && (
                <p className="text-xs text-surface-500 mt-1">Completed: {new Date(item.date).toLocaleDateString()}</p>
              )}
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
