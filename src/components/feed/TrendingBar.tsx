'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import Link from 'next/link';
import { formatNumber } from '@/lib/utils';

export default function TrendingBar() {
  const { projects } = useProjects();
  const [imgErrors, setImgErrors] = useState<Set<string>>(new Set());
  const trending = projects.filter(p => p.trending).slice(0, 5);

  if (trending.length === 0) return null;

  return (
    <div className="glass-card p-4 mb-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">🔥</span>
        <h2 className="text-sm font-semibold text-white">Trending Projects</h2>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {trending.map((project, i) => (
          <Link key={project.id} href={`/project/${project.id}`}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-52 rounded-xl overflow-hidden bg-glass border border-glass-border hover:bg-glass-hover hover:border-glass-border-hover transition-all group cursor-pointer"
            >
              <div className="aspect-[16/9] bg-gradient-to-br from-surface-800 to-surface-900 relative overflow-hidden">
                {project.coverImage && !imgErrors.has(project.id) ? (
                  <img
                    src={project.coverImage}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={() => setImgErrors(prev => new Set(prev).add(project.id))}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-30">
                    {project.category === 'AI' ? '🤖' : project.category === 'Game' ? '🎮' : '💻'}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <h4 className="text-sm font-semibold text-white truncate drop-shadow-sm">{project.title}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-surface-300">
                    <span>★ {formatNumber(project.stars)}</span>
                    <span>•</span>
                    <span>👁 {formatNumber(project.views)}</span>
                    <span>•</span>
                    <span className="truncate">{project.creator.name}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
