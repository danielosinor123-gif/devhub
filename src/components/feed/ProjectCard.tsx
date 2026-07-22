'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Project } from '@/lib/types';
import { cn, formatNumber } from '@/lib/utils';
import { useAuth } from '@/lib/AuthContext';
import Badge from '@/components/ui/Badge';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { user, toggleLike, toggleSave } = useAuth();
  const [imgError, setImgError] = useState(false);

  const liked = user?.likedProjects?.includes(project.id) ?? false;
  const saved = user?.savedProjects?.includes(project.id) ?? false;

  const hasCover = project.coverImage && !imgError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -2 }}
    >
      <div className="glass-card overflow-hidden group">
        <Link href={`/project/${project.id}`}>
          <div className="relative aspect-[16/9] bg-gradient-to-br from-surface-800 via-surface-900 to-surface-950 overflow-hidden">
            {hasCover ? (
              <img
                src={project.coverImage}
                alt=""
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={() => setImgError(true)}
              />
            ) : null}
            <div className={`absolute inset-0 ${hasCover ? 'bg-gradient-to-t from-surface-950 via-surface-950/40 to-transparent' : 'bg-gradient-to-br from-violet-500/10 via-transparent to-blue-500/10'}`} />

            {!hasCover && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-3 opacity-30 select-none">
                    {project.category === 'AI' ? '🤖' :
                     project.category === 'Game' ? '🎮' :
                     project.category === 'Library' ? '📚' :
                     project.category === 'DevOps' ? '⚡' : '💻'}
                  </div>
                  <div className="text-lg font-semibold text-white/20">{project.title}</div>
                </div>
              </div>
            )}

            <div className="absolute top-3 left-3 flex gap-2">
              {project.badges.slice(0, 2).map(badge => (
                <Badge key={badge} variant="achievement">{badge}</Badge>
              ))}
              {project.heroShowcase && (
                <span className="px-2 py-1 rounded-md text-xs font-medium bg-amber-500/20 text-amber-300 border border-amber-500/20 backdrop-blur-md flex items-center gap-1">
                  ▶ Trailer
                </span>
              )}
            </div>

            {project.demoVideo && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-2xl">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            )}

            <div className="absolute top-3 right-3 flex gap-1.5">
              <span className={cn(
                'px-2 py-1 rounded-md text-xs font-medium backdrop-blur-md',
                project.difficulty === 'beginner' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/20' :
                project.difficulty === 'intermediate' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/20' :
                'bg-rose-500/20 text-rose-300 border border-rose-500/20'
              )}>
                {project.difficulty}
              </span>
              {project.isOpenSource && (
                <span className="px-2 py-1 rounded-md text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 backdrop-blur-md">
                  Open Source
                </span>
              )}
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                  {project.creator.name.charAt(0)}
                </div>
                <span className="text-sm text-white/90 font-medium drop-shadow-sm">{project.creator.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/70 drop-shadow-sm">★ {formatNumber(project.stars)}</span>
                {project.liveUrl && (
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-medium bg-white/10 text-white backdrop-blur-md border border-white/10">
                    Live ↗
                  </span>
                )}
              </div>
            </div>
          </div>
        </Link>

        <div className="p-5">
          <Link href={`/project/${project.id}`} className="block mb-2 group/title">
            <h3 className="text-lg font-semibold text-white group-hover/title:text-violet-300 transition-colors flex items-center gap-2">
              {project.title}
              {project.brandColor && (
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: project.brandColor }} />
              )}
            </h3>
            <p className="text-sm text-surface-400 mt-1 line-clamp-2">{project.tagline}</p>
          </Link>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.technologies.slice(0, 6).map(tech => (
              <Badge key={tech} variant="tech">{tech}</Badge>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-glass-border">
            <div className="flex items-center gap-3 text-sm text-surface-400">
              <span className="flex items-center gap-1" title="Stars">★ {formatNumber(project.stars)}</span>
              <span className="flex items-center gap-1" title="Views">👁 {formatNumber(project.views)}</span>
              <span className="flex items-center gap-1" title="Comments">💬 {formatNumber(project.comments)}</span>
              <span className="flex items-center gap-1" title="Bookmarks">🔖 {formatNumber(project.bookmarks)}</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => { e.preventDefault(); toggleSave(project.id); }}
                className={cn(
                  'p-2 rounded-lg transition-all',
                  saved ? 'text-amber-400 bg-amber-500/10' : 'text-surface-400 hover:text-surface-200 hover:bg-glass-hover'
                )}
                title="Save"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
                </svg>
              </button>
              <button
                onClick={(e) => { e.preventDefault(); toggleLike(project.id); }}
                className={cn(
                  'p-2 rounded-lg transition-all',
                  liked ? 'text-violet-400 bg-violet-500/10' : 'text-surface-400 hover:text-surface-200 hover:bg-glass-hover'
                )}
                title="Like"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="flex gap-2 mt-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                className="flex-1 px-3 py-2 rounded-xl text-xs font-medium bg-gradient-to-r from-violet-600 to-blue-600 text-white text-center hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20">
                🚀 Live Demo
              </a>
            )}
            {project.sourceUrl ? (
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                className="flex-1 px-3 py-2 rounded-xl text-xs font-medium bg-glass border border-glass-border text-surface-200 text-center hover:bg-glass-hover transition-all">
                📦 Source
              </a>
            ) : null}
            <Link href={`/project/${project.id}`} className="px-3 py-2 rounded-xl text-xs font-medium bg-glass border border-glass-border text-surface-300 text-center hover:bg-glass-hover hover:text-white transition-all">
              🤖 AI
            </Link>
          </div>

          {project.series && project.series.length > 0 && (
            <div className="mt-3 pt-3 border-t border-glass-border flex items-center gap-2 text-xs text-surface-500">
              <span>🎬</span>
              <span>{project.series.length} episode{project.series.length !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
