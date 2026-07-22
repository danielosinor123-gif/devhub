'use client';

import { motion } from 'framer-motion';
import { ProjectSeries } from '@/lib/types';
import GlassCard from '@/components/ui/GlassCard';

export default function SeriesBrowser({ series }: { series: ProjectSeries[] }) {
  if (!series?.length) return null;

  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">🎬</span>
        <h3 className="text-lg font-semibold text-white">Development Series</h3>
        <span className="text-xs text-surface-500 ml-auto">{series.length} episodes</span>
      </div>
      <div className="space-y-3">
        {series.map((ep, i) => (
          <motion.div
            key={ep.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex gap-4 p-4 rounded-xl bg-glass border border-glass-border hover:bg-glass-hover hover:border-glass-border-hover transition-all group"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-violet-500/20 flex items-center justify-center text-sm font-bold text-violet-300">
              {ep.episode}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">{ep.title}</h4>
                {ep.duration && <span className="text-xs text-surface-500 flex-shrink-0">{ep.duration}</span>}
              </div>
              <p className="text-xs text-surface-400 mt-1 line-clamp-2">{ep.description || ep.content}</p>
              <p className="text-xs text-surface-500 mt-1">{ep.date}</p>
            </div>
            {ep.video && (
              <a href={ep.video} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 self-center w-8 h-8 rounded-full bg-glass border border-glass-border flex items-center justify-center text-surface-400 hover:text-white hover:bg-glass-hover transition-all">
                ▶
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
