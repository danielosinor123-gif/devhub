'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useProjects } from '@/lib/ProjectContext';
import ProjectHero from '@/components/project/ProjectHero';
import TechStack from '@/components/project/TechStack';
import AlgorithmicAnalysisBlock from '@/components/project/AlgorithmicAnalysis';
import Devlog from '@/components/project/Devlog';
import Reviews from '@/components/project/Reviews';
import Contributors from '@/components/project/Contributors';
import Roadmap from '@/components/project/Roadmap';
import Versions from '@/components/project/Versions';
import SeriesBrowser from '@/components/project/SeriesBrowser';
import Documentation from '@/components/project/Documentation';
import FeatureShowcase from '@/components/project/FeatureShowcase';
import BuildLog from '@/components/project/BuildLog';
import Sidebar from '@/components/layout/Sidebar';
import GlassCard from '@/components/ui/GlassCard';
import { formatNumber } from '@/lib/utils';

function DemoEmbed({ url, type }: { url: string; type: string }) {
  const isYoutube = url.includes('youtube.com/watch') || url.includes('youtu.be');
  const isVimeo = url.includes('vimeo.com');
  const isMp4 = url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.mov');

  if (isYoutube) {
    const id = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/)?.[1];
    if (id) return <iframe src={`https://www.youtube.com/embed/${id}`} className="absolute inset-0 w-full h-full" allowFullScreen />;
  }
  if (isVimeo) {
    const id = url.match(/vimeo\.com\/(\d+)/)?.[1];
    if (id) return <iframe src={`https://player.vimeo.com/video/${id}`} className="absolute inset-0 w-full h-full" allowFullScreen />;
  }
  if (isMp4) return <video src={url} className="absolute inset-0 w-full h-full" controls autoPlay loop muted />;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20">
      ▶ Watch Demo
    </a>
  );
}

export default function ProjectPage() {
  const params = useParams();
  const { projects } = useProjects();
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-white mb-2">Project Not Found</h1>
        <p className="text-surface-400">This project does not exist or has been removed.</p>
      </div>
    );
  }

  const hasVideo = project.demoVideo || project.heroShowcase?.url;

  return (
    <>
      <ProjectHero project={project} />

      {hasVideo && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-7xl mx-auto px-4 mb-8"
        >
          <GlassCard className="overflow-hidden" hover={false} glow>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-surface-900 border-b border-glass-border">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-3 text-xs text-surface-400">▶ Demo</span>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="ml-auto text-xs text-violet-400 hover:text-violet-300 transition-colors">
                  Live Demo ↗
                </a>
              )}
            </div>
            <div className="aspect-video bg-surface-950 relative flex items-center justify-center">
              {project.demoVideo ? (
                project.demoVideo.endsWith('.mp4') || project.demoVideo.endsWith('.webm') || project.demoVideo.endsWith('.mov') ? (
                  <video src={project.demoVideo} className="absolute inset-0 w-full h-full" controls autoPlay loop muted />
                ) : (
                  <DemoEmbed url={project.demoVideo} type="video" />
                )
              ) : project.heroShowcase ? (
                <DemoEmbed url={project.heroShowcase.url} type={project.heroShowcase.type} />
              ) : (
                <div className="text-center">
                  <div className="text-7xl mb-4 opacity-20">🎬</div>
                  <p className="text-surface-500">No preview available</p>
                </div>
              )}
            </div>
          </GlassCard>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="flex gap-8">
          <div className="flex-1 min-w-0 space-y-6">
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">About</h3>
              <p className="text-surface-300 leading-relaxed">{project.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-glass-border">
                <div>
                  <p className="text-xs text-surface-500 mb-1">Created</p>
                  <p className="text-sm text-surface-200">{new Date(project.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-500 mb-1">Updated</p>
                  <p className="text-sm text-surface-200">{new Date(project.updatedAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-500 mb-1">Category</p>
                  <p className="text-sm text-surface-200">{project.category}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-500 mb-1">Difficulty</p>
                  <p className="text-sm text-surface-200 capitalize">{project.difficulty}</p>
                </div>
              </div>
            </GlassCard>

            <TechStack technologies={project.technologies} />

            {project.algorithmicAnalysis && project.algorithmicAnalysis.summary && (
              <AlgorithmicAnalysisBlock analysis={project.algorithmicAnalysis} />
            )}

            <GlassCard className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">💬</span>
                <h3 className="text-lg font-semibold text-white">Community</h3>
              </div>
              <div className="flex items-center justify-around py-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{formatNumber(project.stars)}</p>
                  <p className="text-xs text-surface-400">Stars</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{formatNumber(project.forks)}</p>
                  <p className="text-xs text-surface-400">Forks</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{formatNumber(project.bookmarks)}</p>
                  <p className="text-xs text-surface-400">Bookmarks</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{formatNumber(project.comments)}</p>
                  <p className="text-xs text-surface-400">Comments</p>
                </div>
              </div>
            </GlassCard>

            <SeriesBrowser series={project.series || []} />
            <FeatureShowcase features={project.features || []} />
            <BuildLog entries={project.buildLog || []} />
            <Documentation docs={project.documentation || []} />

            <Reviews reviews={project.reviews} />
            <Devlog entries={project.devlogs} />
            <Contributors contributors={project.contributors} />
            <Roadmap items={project.roadmap} />
            <Versions versions={project.versions} />
          </div>

          <Sidebar />
        </div>
      </div>
    </>
  );
}
