'use client';

import { useState } from 'react';
import { DocPage } from '@/lib/types';
import GlassCard from '@/components/ui/GlassCard';

export default function Documentation({ docs }: { docs: DocPage[] }) {
  const [active, setActive] = useState(0);

  if (!docs?.length) return null;

  const current = docs[active];

  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">📖</span>
        <h3 className="text-lg font-semibold text-white">Documentation</h3>
      </div>
      <div className="flex gap-4">
        <div className="flex-shrink-0 w-40 space-y-1">
          {docs.map((doc, i) => (
            <button
              key={doc.id}
              onClick={() => setActive(i)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all ${
                i === active
                  ? 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-200'
                  : 'text-surface-400 hover:text-white hover:bg-glass-hover'
              }`}
            >
              {doc.title}
            </button>
          ))}
        </div>
        <div className="flex-1 min-w-0 p-4 rounded-xl bg-surface-900/40 border border-glass-border">
          <h4 className="text-sm font-semibold text-white mb-3">{current.title}</h4>
          <div className="text-sm text-surface-300 leading-relaxed whitespace-pre-wrap">
            {current.content}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
