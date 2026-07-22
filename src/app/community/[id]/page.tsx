'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import { communities } from '@/lib/data';
import ProjectCard from '@/components/feed/ProjectCard';
import GlassCard from '@/components/ui/GlassCard';

export default function CommunityPage() {
  const params = useParams();
  const { projects } = useProjects();
  const community = communities.find(c => c.id === params.id);

  if (!community) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-white mb-2">Community Not Found</h1>
        <p className="text-surface-400">This community doesn&apos;t exist yet.</p>
      </div>
    );
  }

  const communityProjects = projects.filter(p =>
    p.technologies.some(t => t.toLowerCase().includes(community.id)) ||
    p.category.toLowerCase().includes(community.name)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <GlassCard className="p-8 mb-8" glow>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{community.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-white">{community.name}</h1>
              <p className="text-surface-400 mt-1">{community.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="text-surface-300"><strong className="text-white">{community.members.toLocaleString()}</strong> members</span>
            <span className="text-surface-300"><strong className="text-white">{community.projects.toLocaleString()}</strong> projects</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {community.tags.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full text-xs bg-glass border border-glass-border text-surface-300">
                #{tag.replace(/\s+/g, '')}
              </span>
            ))}
          </div>
        </GlassCard>

        <h2 className="text-xl font-bold text-white mb-4">Projects ({communityProjects.length})</h2>
        <div className="space-y-6">
          {communityProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
          {communityProjects.length === 0 && (
            <GlassCard className="p-8 text-center">
              <p className="text-surface-400">No projects in this community yet.</p>
            </GlassCard>
          )}
        </div>
      </motion.div>
    </div>
  );
}
