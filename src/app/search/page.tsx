'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import ProjectCard from '@/components/feed/ProjectCard';
import GlassCard from '@/components/ui/GlassCard';

const suggestions = [
  'React dashboards',
  'Machine learning projects',
  'Beautiful login pages',
  'Portfolio websites',
  'Django SaaS',
  'AI startup',
  '3D websites',
  'Games made in Unity',
  'Python API projects',
  'Rust CLI tools',
];

export default function SearchPage() {
  const { projects } = useProjects();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [searched, setSearched] = useState(!!initialQuery);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return projects.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.technologies.some(t => t.toLowerCase().includes(q)) ||
      p.creator.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Smart <span className="gradient-text">Search</span>
        </h1>
        <p className="text-surface-400">Search naturally. We understand intent.</p>
      </motion.div>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative max-w-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: 'React dashboards', 'AI projects', 'Games in the browser'..."
            className="w-full px-5 py-4 pr-12 rounded-2xl bg-glass border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all text-sm"
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 transition-all">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
        </div>
      </form>

      {!searched && (
        <div>
          <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-3">Suggestions</h3>
          <div className="flex flex-wrap gap-2">
            {suggestions.map(s => (
              <button
                key={s}
                onClick={() => { setQuery(s); setSearched(true); }}
                className="px-4 py-2 rounded-xl text-sm bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {searched && (
        <div>
          <p className="text-sm text-surface-400 mb-6">
            Found {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
          </p>
          <div className="space-y-6">
            {results.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
            {results.length === 0 && (
              <GlassCard className="p-8 text-center">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="text-lg font-semibold text-white mb-1">No results found</h3>
                <p className="text-sm text-surface-400">Try a different search term.</p>
              </GlassCard>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
