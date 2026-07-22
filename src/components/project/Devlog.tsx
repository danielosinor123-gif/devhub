'use client';

import { motion } from 'framer-motion';
import { DevlogEntry } from '@/lib/types';
import GlassCard from '@/components/ui/GlassCard';
import { formatDate } from '@/lib/utils';

interface DevlogProps {
  entries: DevlogEntry[];
}

export default function Devlog({ entries }: DevlogProps) {
  if (entries.length === 0) {
    return (
      <GlassCard className="p-6 text-center">
        <p className="text-surface-400 text-sm">No devlog entries yet.</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Development Diary</h3>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-blue-500/30 to-transparent" />
        <div className="space-y-6">
          {entries.map((entry, i) => (
            <motion.div
              key={entry.day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-10"
            >
              <div className="absolute left-2.5 top-1 w-3 h-3 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 border-2 border-surface-950" />
              <div className="glass p-4 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-violet-400">Day {entry.day}</span>
                  <span className="text-xs text-surface-500">{formatDate(entry.date)}</span>
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">{entry.title}</h4>
                <p className="text-sm text-surface-400 leading-relaxed">{entry.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
