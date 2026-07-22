'use client';

import { motion } from 'framer-motion';
import { FeatureHighlight } from '@/lib/types';
import GlassCard from '@/components/ui/GlassCard';

const statusColors: Record<string, string> = {
  completed: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  in_progress: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  planned: 'bg-surface-500/20 text-surface-300 border-surface-500/30',
};

export default function FeatureShowcase({ features }: { features: FeatureHighlight[] }) {
  if (!features?.length) return null;

  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">⭐</span>
        <h3 className="text-lg font-semibold text-white">Feature Highlights</h3>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {features.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-4 rounded-xl bg-glass border border-glass-border hover:bg-glass-hover hover:border-glass-border-hover transition-all"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <h4 className="text-sm font-semibold text-white">{f.title}</h4>
              <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${statusColors[f.status] || statusColors.planned}`}>
                {f.status.replace('_', ' ')}
              </span>
            </div>
            <p className="text-xs text-surface-400">{f.description}</p>
            {f.media?.url && (
              <div className="mt-3 aspect-video rounded-lg bg-surface-800 border border-glass-border flex items-center justify-center text-surface-500 text-xs">
                {f.media.type === 'video' ? '🎬' : '📷'} Media
              </div>
            )}
            {f.codeSnippet && (
              <pre className="mt-3 p-3 rounded-lg bg-surface-900 text-[10px] text-surface-300 overflow-x-auto border border-glass-border">
                <code>{f.codeSnippet.slice(0, 200)}</code>
              </pre>
            )}
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
