'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import Devlog from '@/components/project/Devlog';
import GlassCard from '@/components/ui/GlassCard';
import { formatDate } from '@/lib/utils';

export default function DevlogPage() {
  const params = useParams();
  const { projects } = useProjects();
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h1 className="text-2xl font-bold text-white mb-2">Not Found</h1>
        <p className="text-surface-400">This project doesn&apos;t exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">📝 {project.title} DevLog</h1>
          <p className="text-surface-400">Follow the development journey from day one.</p>
        </div>

        <GlassCard className="p-6 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-white">{project.devlogs.length}</p>
              <p className="text-xs text-surface-400">Entries</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{project.devlogs.length > 0 ? `Day ${project.devlogs[project.devlogs.length - 1].day}` : '-'}</p>
              <p className="text-xs text-surface-400">Latest Day</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{formatDate(project.createdAt)}</p>
              <p className="text-xs text-surface-400">Started</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{project.contributors.length}</p>
              <p className="text-xs text-surface-400">Contributors</p>
            </div>
          </div>
        </GlassCard>

        <Devlog entries={project.devlogs} />
      </motion.div>
    </div>
  );
}
