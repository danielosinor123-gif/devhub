'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/AuthContext';
import { useProjects } from '@/lib/ProjectContext';
import ProjectCard from '@/components/feed/ProjectCard';
import GlassCard from '@/components/ui/GlassCard';

type SavedTab = 'liked' | 'saved' | 'my-projects';

const tabs: { id: SavedTab; label: string; icon: string }[] = [
  { id: 'liked', label: 'Liked', icon: '❤️' },
  { id: 'saved', label: 'Saved', icon: '🔖' },
  { id: 'my-projects', label: 'My Projects', icon: '📦' },
];

export default function SavedPage() {
  const { user, loading: authLoading } = useAuth();
  const { projects } = useProjects();
  const [activeTab, setActiveTab] = useState<SavedTab>('liked');

  const likedProjects = useMemo(
    () => projects.filter(p => user?.likedProjects?.includes(p.id)),
    [projects, user?.likedProjects]
  );

  const savedProjects = useMemo(
    () => projects.filter(p => user?.savedProjects?.includes(p.id)),
    [projects, user?.savedProjects]
  );

  const myProjects = useMemo(
    () => projects.filter(p => p.creator.id === user?.id),
    [projects, user?.id]
  );

  const currentProjects = activeTab === 'liked' ? likedProjects :
    activeTab === 'saved' ? savedProjects : myProjects;

  if (authLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-surface-800 rounded w-48 mx-auto" />
          <div className="h-4 bg-surface-800 rounded w-64 mx-auto" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🔒</div>
        <h1 className="text-2xl font-bold text-white mb-2">Sign in to view your collection</h1>
        <p className="text-surface-400 mb-6">Like and save projects to see them here.</p>
        <Link
          href="/login"
          className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Your Collection</h1>
          <p className="text-surface-400">Projects you&apos;ve liked, saved, and created.</p>
        </div>

        <div className="flex gap-4 mb-6 text-sm">
          <div className="px-4 py-2 rounded-xl bg-glass border border-glass-border">
            <span className="text-violet-400 font-semibold">{likedProjects.length}</span>
            <span className="text-surface-400 ml-1">liked</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-glass border border-glass-border">
            <span className="text-amber-400 font-semibold">{savedProjects.length}</span>
            <span className="text-surface-400 ml-1">saved</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-glass border border-glass-border">
            <span className="text-emerald-400 font-semibold">{myProjects.length}</span>
            <span className="text-surface-400 ml-1">my projects</span>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none mb-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-200'
                  : 'bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {currentProjects.length === 0 ? (
            <GlassCard className="p-12 text-center">
              <div className="text-5xl mb-4">
                {activeTab === 'liked' ? '❤️' : activeTab === 'saved' ? '🔖' : '📦'}
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">
                {activeTab === 'liked' ? 'No liked projects yet' :
                 activeTab === 'saved' ? 'No saved projects yet' : 'No projects yet'}
              </h3>
              <p className="text-sm text-surface-400 mb-4">
                {activeTab === 'my-projects'
                  ? 'Upload your first project to get started.'
                  : 'Browse the feed to find projects to like and save.'}
              </p>
              <Link
                href={activeTab === 'my-projects' ? '/upload' : '/'}
                className="inline-flex px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20"
              >
                {activeTab === 'my-projects' ? 'Upload Project' : 'Browse Projects'}
              </Link>
            </GlassCard>
          ) : (
            currentProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
