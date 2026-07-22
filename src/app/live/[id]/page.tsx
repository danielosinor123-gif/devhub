'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';

export default function LivePreviewPage() {
  const params = useParams();
  const { projects } = useProjects();
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-white mb-2">Not Found</h1>
        <p className="text-surface-400">This project doesn&apos;t exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">▶ Live Preview</h1>
            <p className="text-surface-400">{project.title}</p>
          </div>
          <div className="flex gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="primary">Open in new tab ↗</Button>
              </a>
            )}
          </div>
        </div>

        <GlassCard className="overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-surface-900 border-b border-glass-border">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="ml-4 text-sm text-surface-400">{project.liveUrl || 'No live URL available'}</span>
          </div>
          <div className="aspect-video bg-gradient-to-br from-surface-800 via-surface-900 to-surface-950 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4 opacity-30 select-none">
                {project.category === 'AI' ? '🤖' :
                 project.category === 'Game' ? '🎮' :
                 project.category === 'Library' ? '📚' :
                 project.category === 'DevOps' ? '⚡' : '💻'}
              </div>
              <h3 className="text-xl font-semibold text-white/30">{project.title}</h3>
              <p className="text-sm text-white/10 mt-1">Live Preview Environment</p>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all"
                >
                  Launch {project.category === 'Game' ? 'Game' : 'Demo'} ↗
                </a>
              )}
            </div>
          </div>
        </GlassCard>

        {project.screenshots.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-white mb-4">Screenshots</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.screenshots.map((s, i) => (
                <div key={i} className="aspect-video rounded-xl bg-gradient-to-br from-surface-800 to-surface-900 border border-glass-border flex items-center justify-center">
                  <span className="text-surface-500 text-sm">Screenshot {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
