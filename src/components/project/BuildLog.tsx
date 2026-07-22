'use client';

import { motion } from 'framer-motion';
import { BuildLogEntry } from '@/lib/types';
import GlassCard from '@/components/ui/GlassCard';

const typeIcons: Record<string, string> = {
  created: '🎉',
  feature: '✨',
  release: '📦',
  milestone: '🏆',
  fix: '🔧',
  improvement: '📈',
  contribution: '🤝',
};

export default function BuildLog({ entries }: { entries: BuildLogEntry[] }) {
  if (!entries?.length) return null;

  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">📜</span>
        <h3 className="text-lg font-semibold text-white">Build Log</h3>
      </div>
      <div className="relative pl-6 border-l-2 border-glass-border">
        {entries.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="relative pb-6 last:pb-0"
          >
            <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-surface-950 border-2 border-violet-500/50 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            </div>
            <div className="flex items-start gap-2">
              <span className="text-sm">{typeIcons[entry.type] || '📌'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">{entry.title}</p>
                {entry.description && <p className="text-xs text-surface-400 mt-0.5">{entry.description}</p>}
                <p className="text-[10px] text-surface-500 mt-1">{entry.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
