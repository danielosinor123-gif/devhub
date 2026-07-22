'use client';

import { motion } from 'framer-motion';
import { Project } from '@/lib/types';
import { formatDate, formatNumber, getGradient } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

interface ProjectHeroProps {
  project: Project;
}

export default function ProjectHero({ project }: ProjectHeroProps) {
  const gradient = getGradient(parseInt(project.id.length.toString()));
  const brandStyle = project.brandColor ? {
    background: `linear-gradient(135deg, ${project.brandColor}15, transparent)`
  } as React.CSSProperties : undefined;

  return (
    <div className="relative">
      {project.coverImage ? (
        <div className="absolute inset-0">
          <img src={project.coverImage} alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/80 to-surface-950/60" />
        </div>
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5 blur-3xl`} />
      )}
      <div className="relative max-w-7xl mx-auto px-4 pt-24 pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="flex items-center gap-3 mb-4">
              {project.logo && (
                <img src={project.logo} alt="" className="w-10 h-10 rounded-xl object-cover border border-glass-border" />
              )}
              <div className="flex flex-wrap gap-2">
                {project.badges.map(badge => (
                  <Badge key={badge} variant="achievement">{badge}</Badge>
                ))}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 text-balance">
              {project.title}
            </h1>

            <p className="text-xl text-surface-300 mb-2">
              {project.tagline}
            </p>

            <div className="flex items-center gap-4 text-sm text-surface-400 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
                  {project.creator.name.charAt(0)}
                </div>
                <span className="text-white font-medium">{project.creator.name}</span>
              </div>
              <span>★ {formatNumber(project.stars)}</span>
              <span>👁 {formatNumber(project.views)}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-wrap gap-2 lg:flex-shrink-0"
          >
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg">🚀 Live Demo</Button>
              </a>
            )}
            {project.sourceUrl && (
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="lg">📦 Source Code</Button>
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
