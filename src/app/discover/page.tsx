'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import { communities } from '@/lib/data';
import ProjectCard from '@/components/feed/ProjectCard';
import GlassCard from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const categories = ['All', 'AI', 'Web App', 'Game', 'Library', 'DevOps'];
const difficulties = ['all', 'beginner', 'intermediate', 'advanced'];

export default function DiscoverPage() {
  const { projects } = useProjects();
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('all');
  const [sort, setSort] = useState('trending');

  const filtered = useMemo(() => {
    let result = [...projects];
    if (category !== 'All') result = result.filter(p => p.category === category);
    if (difficulty !== 'all') result = result.filter(p => p.difficulty === difficulty);
    if (sort === 'trending') result = result.filter(p => p.trending);
    else if (sort === 'stars') result.sort((a, b) => b.stars - a.stars);
    else if (sort === 'newest') result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    else if (sort === 'innovation') result.sort((a, b) => b.algorithmicAnalysis.innovationScore - a.algorithmicAnalysis.innovationScore);
    return result;
  }, [category, difficulty, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Discover <span className="gradient-text">Projects</span>
        </h1>
        <p className="text-surface-400">Find your next inspiration.</p>
      </motion.div>

      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
                category === c
                  ? 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-200'
                  : 'bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover'
              )}
            >
              {c === 'All' ? '✨ All' : c}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {difficulties.map(d => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all capitalize',
                difficulty === d
                  ? 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-200'
                  : 'bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover'
              )}
            >
              {d === 'all' ? 'All Levels' : d}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-4 py-2 rounded-xl text-sm bg-glass border border-glass-border text-surface-200 focus:outline-none focus:border-violet-500/50"
        >
          <option value="trending">🔥 Trending</option>
          <option value="stars">★ Most Stars</option>
          <option value="newest">✨ Newest</option>
          <option value="innovation">💡 Most Innovative</option>
        </select>
      </div>

      <div className="space-y-6">
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-surface-400">No projects match these filters.</p>
          </div>
        )}
      </div>

      <div className="mt-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Communities</h2>
          <p className="text-surface-400">Find your people.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {communities.slice(0, 9).map((community) => (
            <Link key={community.id} href={`/community/${community.id}`}>
              <GlassCard className="p-5 hover:border-glass-border-hover transition-all group cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{community.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">{community.name}</h3>
                    <p className="text-xs text-surface-500">{community.members.toLocaleString()} members</p>
                  </div>
                </div>
                <p className="text-xs text-surface-400 line-clamp-2">{community.description}</p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
