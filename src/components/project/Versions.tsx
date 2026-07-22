'use client';

import GlassCard from '@/components/ui/GlassCard';
import { Version } from '@/lib/types';

interface VersionsProps {
  versions: Version[];
}

export default function Versions({ versions }: VersionsProps) {
  if (versions.length === 0) {
    return (
      <GlassCard className="p-6 text-center">
        <p className="text-surface-400 text-sm">No version history available.</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Version History</h3>
      <div className="space-y-4">
        {versions.map((v, i) => (
          <div key={v.version} className="p-4 rounded-xl bg-glass border border-glass-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-violet-500/20 text-violet-300 border border-violet-500/20">
                  v{v.version}
                </span>
              </div>
              <span className="text-xs text-surface-500">{new Date(v.date).toLocaleDateString()}</span>
            </div>
            <ul className="space-y-1">
              {v.changes.map((change, j) => (
                <li key={j} className="text-sm text-surface-400 flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">+</span>
                  {change}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
