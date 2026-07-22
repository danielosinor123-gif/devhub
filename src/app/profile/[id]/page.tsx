'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import ProjectCard from '@/components/feed/ProjectCard';
import GlassCard from '@/components/ui/GlassCard';
import Badge from '@/components/ui/Badge';
import { formatNumber } from '@/lib/utils';

export default function ProfilePage() {
  const params = useParams();
  const { projects } = useProjects();
  const userProjects = projects.filter(p => p.creator.id === params.id);
  const creator = userProjects[0]?.creator;

  if (!creator) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">👤</div>
        <h1 className="text-2xl font-bold text-white mb-2">Profile Not Found</h1>
        <p className="text-surface-400">This developer hasn&apos;t created an account yet.</p>
      </div>
    );
  }

  const totalStars = userProjects.reduce((s, p) => s + p.stars, 0);
  const totalViews = userProjects.reduce((s, p) => s + p.views, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <GlassCard className="p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
              {creator.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">{creator.name}</h1>
              <p className="text-surface-400 mb-4">{creator.bio}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {creator.technologies.map(t => (
                  <Badge key={t} variant="tech">{t}</Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-6 text-sm">
                <div><span className="text-white font-semibold">{formatNumber(creator.followers)}</span> <span className="text-surface-500">Followers</span></div>
                <div><span className="text-white font-semibold">{userProjects.length}</span> <span className="text-surface-500">Projects</span></div>
                <div><span className="text-white font-semibold">{formatNumber(totalStars)}</span> <span className="text-surface-500">Total Stars</span></div>
                <div><span className="text-white font-semibold">{formatNumber(totalViews)}</span> <span className="text-surface-500">Total Views</span></div>
                <div><span className="text-white font-semibold">Level {creator.level}</span> <span className="text-surface-500">({formatNumber(creator.xp)} XP)</span></div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-glass-border">
            <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-3">Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {creator.achievements.map(a => (
                <Badge key={a} variant="achievement">🏆 {a}</Badge>
              ))}
            </div>
          </div>
        </GlassCard>

        <h2 className="text-xl font-bold text-white mb-4">Projects ({userProjects.length})</h2>
        <div className="space-y-6">
          {userProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
