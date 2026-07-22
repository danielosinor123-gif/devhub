'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useProjects } from '@/lib/ProjectContext';
import { feedTabs } from '@/lib/data';
import { FeedTab } from '@/lib/types';
import ProjectCard from '@/components/feed/ProjectCard';
import TrendingBar from '@/components/feed/TrendingBar';
import FeedTabs from '@/components/feed/FeedTabs';
import Sidebar from '@/components/layout/Sidebar';
import GlassCard from '@/components/ui/GlassCard';
import { formatNumber } from '@/lib/utils';

export default function HomePage() {
  const { projects, loading } = useProjects();
  const [activeTab, setActiveTab] = useState<FeedTab>('trending');

  const featured = useMemo(() => projects.find(p => p.featured) || projects[0], [projects]);

  const filtered = useMemo(() => {
    const f = activeTab === 'trending' ? projects.filter(p => p.trending) :
      activeTab === 'latest' ? [...projects].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) :
      activeTab === 'hidden-gems' ? projects.filter(p => !p.trending && p.algorithmicAnalysis.innovationScore >= 80) :
      activeTab === 'beautiful' ? [...projects].sort((a, b) => b.algorithmicAnalysis.uiScore - a.algorithmicAnalysis.uiScore) :
      activeTab === 'ai-projects' ? projects.filter(p => p.category === 'AI') :
      activeTab === 'creative' ? [...projects].sort((a, b) => b.algorithmicAnalysis.innovationScore - a.algorithmicAnalysis.innovationScore) :
      activeTab === 'open-source' ? projects.filter(p => p.isOpenSource) :
      projects;
    return f;
  }, [projects, activeTab]);

  const stats = useMemo(() => ({
    total: projects.length,
    stars: projects.reduce((s, p) => s + p.stars, 0),
    creators: new Set(projects.map(p => p.creator.id)).size,
  }), [projects]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex gap-8">
          <div className="flex-1 space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="rounded-2xl bg-glass border border-glass-border overflow-hidden animate-pulse">
                <div className="aspect-[16/9] bg-surface-800" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-surface-800 rounded w-2/3" />
                  <div className="h-3 bg-surface-800 rounded w-full" />
                  <div className="h-3 bg-surface-800 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
          <div className="hidden lg:block w-80 space-y-4">
            <div className="h-64 rounded-2xl bg-glass border border-glass-border" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex gap-8">
        <div className="flex-1 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Discover{' '}
                <span className="gradient-text">Projects</span>
              </h1>
              <p className="text-surface-400">Explore incredible software built by developers like you.</p>
            </div>

            <div className="flex gap-4 mb-6 text-sm">
              <div className="px-4 py-2 rounded-xl bg-glass border border-glass-border">
                <span className="text-white font-semibold">{stats.total}</span>
                <span className="text-surface-400 ml-1">projects</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-glass border border-glass-border">
                <span className="text-white font-semibold">{formatNumber(stats.stars)}</span>
                <span className="text-surface-400 ml-1">total stars</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-glass border border-glass-border">
                <span className="text-white font-semibold">{stats.creators}</span>
                <span className="text-surface-400 ml-1">creators</span>
              </div>
            </div>
          </motion.div>

          {featured && activeTab === 'trending' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6"
            >
              <Link href={`/project/${featured.id}`}>
                <GlassCard className="overflow-hidden group" hover={false}>
                  <div className="relative aspect-[21/9] bg-gradient-to-br from-surface-800 via-surface-900 to-surface-950 overflow-hidden">
                    {featured.coverImage ? (
                      <img src={featured.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : null}
                    <div className={`absolute inset-0 ${featured.coverImage ? 'bg-gradient-to-r from-surface-950 via-surface-950/60 to-transparent' : 'bg-gradient-to-br from-violet-500/20 via-transparent to-blue-500/20'}`} />
                    <div className="absolute inset-0 flex items-center">
                      <div className="p-8 max-w-xl">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-violet-500/20 text-violet-300 border border-violet-500/30">Featured</span>
                          <span className="text-xs text-surface-400">🔥 Trending Project</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{featured.title}</h2>
                        <p className="text-sm text-surface-300 line-clamp-2">{featured.tagline}</p>
                        <div className="flex items-center gap-4 mt-4 text-sm text-surface-400">
                          <span>★ {formatNumber(featured.stars)}</span>
                          <span>👁 {formatNumber(featured.views)}</span>
                          <span className="flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-[8px] font-bold">
                              {featured.creator.name.charAt(0)}
                            </span>
                            {featured.creator.name}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          )}

          <TrendingBar />
          <FeedTabs tabs={feedTabs} active={activeTab} onTabChange={setActiveTab} />

          <div className="space-y-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
            {filtered.length === 0 && (
              <GlassCard className="p-12 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-white mb-1">No projects found</h3>
                <p className="text-sm text-surface-400">Try a different tab or upload a project.</p>
              </GlassCard>
            )}
          </div>
        </div>

        <Sidebar />
      </div>
    </div>
  );
}
