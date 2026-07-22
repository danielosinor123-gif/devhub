'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useProjects } from '@/lib/ProjectContext';
import { cn } from '@/lib/utils';

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

const categories = ['AI', 'Web App', 'Game', 'Library', 'DevOps'];
const difficulties = ['beginner', 'intermediate', 'advanced'];

const steps = [
  { id: 'basics', label: 'Basics', emoji: '📋' },
  { id: 'media', label: 'Media', emoji: '🎬' },
  { id: 'tech', label: 'Tech Stack', emoji: '⚙️' },
  { id: 'links', label: 'Links', emoji: '🔗' },
  { id: 'content', label: 'Content', emoji: '📝' },
  { id: 'launch', label: 'Launch', emoji: '🚀' },
];

export default function UploadModal({ open, onClose }: UploadModalProps) {
  const router = useRouter();
  const { addProject } = useProjects();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    tagline: '',
    description: '',
    category: 'Web App',
    difficulty: 'beginner',
    technologies: '',
    liveUrl: '',
    sourceUrl: '',
    isOpenSource: true,
    brandColor: '',
    logo: '',
    coverImage: '',
    demoVideoUrl: '',
    heroType: 'image' as 'video' | 'demo' | 'image' | 'animated',
    seriesEnabled: false,
    featuresEnabled: false,
    creatorName: '',
    creatorBio: '',
  });

  const update = (field: string, value: any) => setForm(prev => ({ ...prev, [field]: value }));

  const inputClass = 'w-full px-4 py-3 rounded-xl bg-surface-900/60 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all text-sm';

  const handleNext = () => { setStep(s => Math.min(s + 1, steps.length - 1)); setError(''); };
  const handleBack = () => { setStep(s => Math.max(s - 1, 0)); setError(''); };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.tagline.trim() || !form.description.trim()) {
      setError('Title, tagline, and description are required');
      return;
    }
    setSubmitting(true);
    setError('');

    try {
      const techs = form.technologies.split(',').map(t => t.trim()).filter(Boolean);
      const project = await addProject({
        title: form.title,
        tagline: form.tagline,
        description: form.description,
        category: form.category,
        difficulty: form.difficulty as 'beginner' | 'intermediate' | 'advanced',
        technologies: techs,
        liveUrl: form.liveUrl || undefined,
        sourceUrl: form.sourceUrl || undefined,
        isOpenSource: form.isOpenSource,
        brandColor: form.brandColor || undefined,
        logo: form.logo || undefined,
        coverImage: form.coverImage || '',
        heroShowcase: form.demoVideoUrl ? {
          type: form.heroType,
          url: form.demoVideoUrl,
        } : undefined,
        creator: {
          id: `creator-${Date.now()}`,
          name: form.creatorName || 'Anonymous',
          avatar: '',
          bio: form.creatorBio || '',
          technologies: techs,
          achievements: [],
          xp: 0,
          level: 1,
          followers: 0,
        },
      });
      onClose();
      router.push(`/project/${project.id}`);
    } catch {
      setError('Failed to upload project. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0: return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Project Title *</label>
            <input name="title" value={form.title} onChange={e => update('title', e.target.value)} placeholder="e.g. Neural Canvas" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Tagline *</label>
            <input name="tagline" value={form.tagline} onChange={e => update('tagline', e.target.value)} placeholder="AI-powered art generation" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Description *</label>
            <textarea name="description" value={form.description} onChange={e => update('description', e.target.value)} rows={3} placeholder="Tell the world about your project..." className={`${inputClass} resize-none`} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Category</label>
              <select name="category" value={form.category} onChange={e => update('category', e.target.value)} className={inputClass}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Difficulty</label>
              <select name="difficulty" value={form.difficulty} onChange={e => update('difficulty', e.target.value)} className={inputClass}>
                {difficulties.map(d => <option key={d} value={d} className="capitalize">{d.charAt(0).toUpperCase() + d.slice(1)}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Creator Name</label>
              <input value={form.creatorName} onChange={e => update('creatorName', e.target.value)} placeholder="Your name" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Creator Bio</label>
              <input value={form.creatorBio} onChange={e => update('creatorBio', e.target.value)} placeholder="A short bio" className={inputClass} />
            </div>
          </div>
        </div>
      );

      case 1: return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Cover Image URL</label>
            <input value={form.coverImage} onChange={e => update('coverImage', e.target.value)} placeholder="https://example.com/cover.jpg" className={inputClass} />
            <p className="text-xs text-surface-500 mt-1">A hero image for your project card</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Hero Showcase URL (video/demo)</label>
            <input value={form.demoVideoUrl} onChange={e => update('demoVideoUrl', e.target.value)} placeholder="https://example.com/demo.mp4" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Showcase Type</label>
            <div className="flex gap-2">
              {(['image', 'video', 'demo', 'animated'] as const).map(t => (
                <button key={t} onClick={() => update('heroType', t)}
                  className={cn('px-4 py-2 rounded-xl text-xs font-medium transition-all capitalize', form.heroType === t ? 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-200' : 'bg-glass border border-glass-border text-surface-300 hover:text-white')}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Brand Color</label>
            <div className="flex gap-2">
              {['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1'].map(c => (
                <button key={c} onClick={() => update('brandColor', c)}
                  className={cn('w-8 h-8 rounded-full border-2 transition-all', form.brandColor === c ? 'border-white scale-110' : 'border-transparent')}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Logo URL (optional)</label>
            <input value={form.logo} onChange={e => update('logo', e.target.value)} placeholder="https://example.com/logo.png" className={inputClass} />
          </div>
        </div>
      );

      case 2: return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Technologies</label>
            <input value={form.technologies} onChange={e => update('technologies', e.target.value)} placeholder="React, TypeScript, Python, Docker" className={inputClass} />
            <p className="text-xs text-surface-500 mt-1">Separate with commas</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Suggested Tags</label>
            <div className="flex flex-wrap gap-2">
              {['React', 'Python', 'TypeScript', 'Go', 'Rust', 'Flutter', 'Next.js', 'Docker', 'AI', 'Web3'].map(tag => (
                <button key={tag} onClick={() => {
                  const current = form.technologies.split(',').map(t => t.trim()).filter(Boolean);
                  if (current.includes(tag)) return;
                  update('technologies', [...current, tag].join(', '));
                }}
                  className="px-3 py-1.5 rounded-lg text-xs bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover transition-all">
                  + {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      );

      case 3: return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Live Demo URL</label>
            <input value={form.liveUrl} onChange={e => update('liveUrl', e.target.value)} placeholder="https://your-project.com" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Source Code URL</label>
            <input value={form.sourceUrl} onChange={e => update('sourceUrl', e.target.value)} placeholder="https://github.com/username/repo" className={inputClass} />
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <input type="checkbox" checked={form.isOpenSource} onChange={e => update('isOpenSource', e.target.checked)} className="sr-only peer" />
              <div className="w-10 h-6 rounded-full bg-surface-800 border border-glass-border peer-checked:bg-gradient-to-r peer-checked:from-violet-600 peer-checked:to-blue-600 transition-all peer-checked:border-violet-500/30" />
              <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white peer-checked:translate-x-4 transition-transform shadow-sm" />
            </div>
            <span className="text-sm text-surface-300">Open Source</span>
          </label>
        </div>
      );

      case 4: return (
        <div className="space-y-4">
          <p className="text-sm text-surface-400">Enable extra content sections for your project.</p>
          <label className="flex items-center justify-between p-4 rounded-xl bg-surface-900/40 border border-glass-border cursor-pointer hover:bg-glass-hover transition-all">
            <div>
              <p className="text-sm font-medium text-white">Development Series</p>
              <p className="text-xs text-surface-400">Share episodes of your build journey</p>
            </div>
            <input type="checkbox" checked={form.seriesEnabled} onChange={e => update('seriesEnabled', e.target.checked)} className="w-4 h-4 accent-violet-500" />
          </label>
          <label className="flex items-center justify-between p-4 rounded-xl bg-surface-900/40 border border-glass-border cursor-pointer hover:bg-glass-hover transition-all">
            <div>
              <p className="text-sm font-medium text-white">Feature Highlights</p>
              <p className="text-xs text-surface-400">Showcase individual features with media</p>
            </div>
            <input type="checkbox" checked={form.featuresEnabled} onChange={e => update('featuresEnabled', e.target.checked)} className="w-4 h-4 accent-violet-500" />
          </label>
        </div>
      );

      case 5: return (
        <div className="space-y-4 text-center py-4">
          <div className="text-5xl mb-4">🚀</div>
          <h3 className="text-xl font-bold text-white">Ready to Launch</h3>
          <p className="text-surface-400 text-sm">Your project will be published as a living content hub.</p>
          <div className="bg-glass rounded-xl p-4 border border-glass-border text-left space-y-1">
            <p className="text-sm text-surface-200"><span className="text-violet-400 font-medium">Title:</span> {form.title || '—'}</p>
            <p className="text-sm text-surface-200"><span className="text-violet-400 font-medium">Category:</span> {form.category}</p>
            <p className="text-sm text-surface-200"><span className="text-violet-400 font-medium">Tech:</span> {form.technologies || '—'}</p>
            <p className="text-sm text-surface-200"><span className="text-violet-400 font-medium">Series:</span> {form.seriesEnabled ? '✅ Enabled' : '—'}</p>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
        </div>
      );

      default: return null;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-glass-border bg-surface-950/95 backdrop-blur-2xl shadow-2xl">
              <div className="p-6 border-b border-glass-border flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-white">Create Project</h2>
                  <p className="text-sm text-surface-400 mt-0.5">Step {step + 1} of {steps.length}</p>
                </div>
                <button onClick={onClose} className="w-8 h-8 rounded-lg bg-glass border border-glass-border flex items-center justify-center text-surface-400 hover:text-white hover:bg-glass-hover transition-all">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
              </div>

              <div className="px-6 pt-4">
                <div className="flex gap-1">
                  {steps.map((s, i) => (
                    <div key={s.id} className={cn('flex-1 h-1.5 rounded-full transition-all', i <= step ? 'bg-gradient-to-r from-violet-500 to-blue-500' : 'bg-surface-800')} />
                  ))}
                </div>
                <div className="flex gap-4 mt-3 overflow-x-auto pb-2">
                  {steps.map((s, i) => (
                    <button key={s.id} onClick={() => i < step && setStep(i)}
                      className={cn('flex items-center gap-1.5 text-xs whitespace-nowrap transition-all px-2 py-1 rounded-lg', i === step ? 'text-white bg-glass' : i < step ? 'text-violet-400 cursor-pointer hover:text-white' : 'text-surface-500')}>
                      <span>{s.emoji}</span> {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {renderStep()}
              </div>

              <div className="p-6 pt-0 flex gap-3">
                {step > 0 ? (
                  <button onClick={handleBack} className="flex-1 px-4 py-3 rounded-xl text-sm font-medium bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover transition-all">
                    Back
                  </button>
                ) : (
                  <button onClick={onClose} className="flex-1 px-4 py-3 rounded-xl text-sm font-medium bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover transition-all">
                    Cancel
                  </button>
                )}
                {step < steps.length - 1 ? (
                  <button onClick={handleNext} className="flex-1 px-4 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20">
                    Continue
                  </button>
                ) : (
                  <button onClick={handleSubmit} disabled={submitting}
                    className="flex-1 px-4 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 transition-all disabled:opacity-50 shadow-lg shadow-violet-500/20">
                    {submitting ? 'Publishing...' : 'Publish Project 🚀'}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
