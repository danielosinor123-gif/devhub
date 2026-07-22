'use client';

import { useState, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeCode, generateProjectAnalysis, CodeAnalysisResult } from '@/lib/codeAnalyzer';
import { useProjects } from '@/lib/ProjectContext';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';

type FileEntry = { path: string; content: string };

export default function UploadPage() {
  const router = useRouter();
  const { user: authUser } = useAuth();
  const { addProject } = useProjects();
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(0);

  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [category, setCategory] = useState('Web App');
  const [difficulty, setDifficulty] = useState('beginner');
  const [creatorName, setCreatorName] = useState('');
  const [creatorBio, setCreatorBio] = useState('');

  const [files, setFiles] = useState<FileEntry[]>([]);
  const [analysis, setAnalysis] = useState<CodeAnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [showCodeSection, setShowCodeSection] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const preview = useMemo(() => {
    if (!analysis) return null;
    return generateProjectAnalysis(analysis, title || 'Untitled', tagline, description);
  }, [analysis, title, tagline, description]);

  const readFile = (file: File): Promise<FileEntry | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      const path = (file as any).webkitRelativePath || file.name;
      reader.onload = () => resolve({ path, content: reader.result as string });
      reader.onerror = () => resolve(null);
      reader.readAsText(file);
    });
  };

  const handleFiles = useCallback(async (fileList: FileList) => {
    setAnalyzing(true);
    try {
      const fileArray = Array.from(fileList);
      const textFiles = fileArray.filter(f => {
        const ext = f.name.split('.').pop()?.toLowerCase();
        const binaryExts = ['png', 'jpg', 'jpeg', 'gif', 'svg', 'ico', 'woff', 'woff2', 'ttf', 'eot', 'mp4', 'webm', 'mp3', 'wav', 'ogg', 'pdf', 'zip', 'tar', 'gz', 'exe', 'dll', 'so', 'dylib', 'bin', 'dat', 'obj', 'o', 'class', 'pyc', 'pyo', 'pyd', 'egg', 'whl'];
        return ext && !binaryExts.includes(ext) && f.size < 5 * 1024 * 1024;
      });
      const results = await Promise.all(textFiles.map(readFile));
      const entries = results.filter((r): r is FileEntry => r !== null);
      if (entries.length === 0) return;
      const result = analyzeCode(entries);
      setFiles(entries);
      setAnalysis(result);
      if (!title) setTitle(result.projectName || '');
      if (!description) setDescription(result.projectDescription || '');
      if (!tagline) setTagline(result.understanding?.purpose || '');
    } catch { } finally { setAnalyzing(false); }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    if (e.dataTransfer.files.length > 0) handleFiles(e.dataTransfer.files);
  }, [handleFiles]);
  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      const techs = analysis?.detectedTechStack || [];
      const algorithmicAnalysis = analysis
        ? generateProjectAnalysis(analysis, title, tagline, description)
        : null;
      await addProject({
        title,
        tagline: tagline || 'A project worth sharing',
        description: description || `Built with ${techs.slice(0, 4).join(', ')}.`,
        technologies: techs,
        difficulty: difficulty as 'beginner' | 'intermediate' | 'advanced',
        category,
        coverImage: coverUrl || '',
        demoVideo: demoUrl || '',
        liveUrl: liveUrl || undefined,
        sourceUrl: sourceUrl || undefined,
        isOpenSource: !!sourceUrl,
        creator: {
          id: authUser?.id || `creator-${Date.now()}`,
          name: creatorName || authUser?.name || 'Anonymous',
          avatar: authUser?.avatar || '',
          bio: creatorBio || authUser?.bio || '',
          technologies: techs,
          achievements: [],
          xp: 0, level: 1, followers: 0,
        },
        algorithmicAnalysis: algorithmicAnalysis || {
          summary: '', architecture: '', complexityScore: 0, innovationScore: 0, uiScore: 0,
          performanceSuggestions: [], securitySuggestions: [], accessibilityReport: '',
          codeQuality: 0, scalabilityAnalysis: '', learningDifficulty: '', timeToBuild: '',
          targetAudience: [], monetization: [], businessPotential: '',
        },
      });
      router.push('/');
    } catch { } finally { setSubmitting(false); }
  };

  const steps = [
    { id: 'demo', label: 'Demo', emoji: '🎬' },
    { id: 'details', label: 'Details', emoji: '📋' },
    { id: 'code', label: 'Code (optional)', emoji: '⚙️' },
    { id: 'publish', label: 'Publish', emoji: '🚀' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Share Your <span className="gradient-text">Project</span>
        </h1>
        <p className="text-surface-400 mb-8">Show what you built — the project is the hero.</p>
      </motion.div>

      <div className="flex gap-1 mb-8">
        {steps.map((s, i) => (
          <div key={s.id} className={`flex-1 h-1.5 rounded-full transition-all ${i <= step ? 'bg-gradient-to-r from-violet-500 to-cyan-500' : 'bg-surface-800'}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="demo" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="rounded-2xl bg-glass border border-glass-border p-8 text-center">
              <div className="text-5xl mb-4">🎬</div>
              <h2 className="text-xl font-semibold text-white mb-2">Show your app in action</h2>
              <p className="text-surface-400 text-sm mb-6">Upload a demo video or link — this is what people see first.</p>
              <div className="max-w-md mx-auto space-y-3">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-900/50 border border-glass-border">
                  <span className="text-surface-400">🔗</span>
                  <input value={demoUrl} onChange={e => setDemoUrl(e.target.value)}
                    placeholder="Paste demo video URL (YouTube, Vimeo, mp4...)"
                    className="flex-1 bg-transparent text-white text-sm placeholder-surface-500 focus:outline-none" />
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-900/50 border border-glass-border">
                  <span className="text-surface-400">🖼️</span>
                  <input value={coverUrl} onChange={e => setCoverUrl(e.target.value)}
                    placeholder="Cover image URL (optional)"
                    className="flex-1 bg-transparent text-white text-sm placeholder-surface-500 focus:outline-none" />
                </div>
              </div>
              {demoUrl && (
                <div className="mt-6 aspect-video rounded-xl overflow-hidden bg-surface-900 border border-glass-border flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl mb-2">▶️</div>
                    <p className="text-sm text-surface-400">Demo preview</p>
                    <p className="text-xs text-surface-500 mt-1 truncate max-w-xs mx-auto">{demoUrl}</p>
                  </div>
                </div>
              )}
            </div>
            <button onClick={() => setStep(1)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity">
              Continue
            </button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="rounded-2xl bg-glass border border-glass-border p-6 space-y-4">
              <h2 className="text-lg font-semibold text-white">Project Details</h2>
              <div>
                <label className="block text-sm text-surface-400 mb-1">Project Title *</label>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Neural Canvas"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-surface-400 mb-1">Tagline</label>
                <input value={tagline} onChange={e => setTagline(e.target.value)} placeholder="AI-powered art generation with real-time collaboration"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-surface-400 mb-1">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3}
                  placeholder="Tell the world what you built..."
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 transition-colors resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-surface-400 mb-1">Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white focus:outline-none focus:border-violet-500/50 transition-colors">
                    {['Web App', 'AI', 'Game', 'Library', 'DevOps'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-surface-400 mb-1">Difficulty</label>
                  <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white focus:outline-none focus:border-violet-500/50 transition-colors">
                    {['beginner', 'intermediate', 'advanced'].map(d => <option key={d} value={d} className="capitalize">{d.charAt(0).toUpperCase() + d.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-surface-400 mb-1">Your Name</label>
                  <input value={creatorName} onChange={e => setCreatorName(e.target.value)} placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm text-surface-400 mb-1">Your Bio</label>
                  <input value={creatorBio} onChange={e => setCreatorBio(e.target.value)} placeholder="A short bio"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-surface-400 mb-1">Live Demo URL</label>
                <input value={liveUrl} onChange={e => setLiveUrl(e.target.value)} placeholder="https://your-project.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-surface-400 mb-1">Source Code URL</label>
                <input value={sourceUrl} onChange={e => setSourceUrl(e.target.value)} placeholder="https://github.com/username/repo"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder-surface-500 focus:outline-none focus:border-violet-500/50 transition-colors" />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(0)}
                className="flex-1 py-3 rounded-xl bg-glass border border-glass-border text-surface-300 hover:text-white transition-all">
                Back
              </button>
              <button onClick={() => setStep(2)}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity">
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="code" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="rounded-2xl bg-glass border border-glass-border p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">Code Analysis</h2>
                  <p className="text-sm text-surface-400">Optional — upload your project folder for automatic code analysis</p>
                </div>
                <button onClick={() => setShowCodeSection(!showCodeSection)}
                  className="px-4 py-2 rounded-xl text-sm bg-surface-800 border border-glass-border text-surface-300 hover:text-white transition-all">
                  {showCodeSection ? 'Hide' : 'Add Code'}
                </button>
              </div>

              <AnimatePresence>
                {showCodeSection && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onClick={() => inputRef.current?.click()}
                      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${dragging ? 'border-violet-500 bg-violet-500/10' : 'border-glass-border hover:border-violet-500/50 bg-surface-900/30'}`}
                    >
                      <input ref={inputRef} type="file" {...{ webkitdirectory: '', directory: '' } as any} multiple className="hidden"
                        onChange={e => e.target.files && handleFiles(e.target.files)} />
                      {analyzing ? (
                        <div className="space-y-3">
                          <div className="w-12 h-12 mx-auto rounded-full border-4 border-violet-500/30 border-t-violet-500 animate-spin" />
                          <p className="text-white text-sm font-medium">Analyzing code...</p>
                        </div>
                      ) : files.length > 0 ? (
                        <div className="space-y-2">
                          <div className="text-4xl">✅</div>
                          <p className="text-white font-medium">{files.length} files loaded</p>
                          <p className="text-surface-400 text-sm">{(analysis?.totalCodeLines || 0).toLocaleString()} lines of code</p>
                          <p className="text-violet-400 text-xs mt-1">Click or drop to reload</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="text-5xl">📁</div>
                          <p className="text-white font-medium">Drop your project folder</p>
                          <p className="text-surface-400 text-sm">or click to browse</p>
                        </div>
                      )}
                    </div>

                    {preview && (
                      <div className="mt-4 space-y-3">
                        <details className="group">
                          <summary className="text-sm text-surface-400 cursor-pointer hover:text-white transition-colors list-none flex items-center gap-2">
                            <span className="text-xs opacity-50 group-open:rotate-90 transition-transform">▶</span>
                            Analysis results ({analysis?.totalFiles || 0} files, {analysis?.totalCodeLines || 0} LOC)
                          </summary>
                          <div className="mt-3 space-y-3 pl-4 border-l border-glass-border">
                            <div className="grid grid-cols-4 gap-2">
                              {[
                                { label: 'Complexity', score: preview.complexityScore, color: preview.complexityScore >= 85 ? '#22c55e' : preview.complexityScore >= 70 ? '#eab308' : '#ef4444' },
                                { label: 'Innovation', score: preview.innovationScore, color: preview.innovationScore >= 85 ? '#22c55e' : preview.innovationScore >= 70 ? '#eab308' : '#ef4444' },
                                { label: 'UI', score: preview.uiScore, color: preview.uiScore >= 85 ? '#22c55e' : preview.uiScore >= 70 ? '#eab308' : '#ef4444' },
                                { label: 'Quality', score: preview.codeQuality, color: preview.codeQuality >= 85 ? '#22c55e' : preview.codeQuality >= 70 ? '#eab308' : '#ef4444' },
                              ].map(stat => (
                                <div key={stat.label} className="flex flex-col items-center p-2 rounded-lg bg-surface-900/30 border border-glass-border">
                                  <span className="text-sm font-bold" style={{ color: stat.color }}>{stat.score}</span>
                                  <span className="text-[10px] text-surface-500">{stat.label}</span>
                                </div>
                              ))}
                            </div>
                            {analysis && (
                              <div>
                                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Languages</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {analysis.languages.map(l => (
                                    <span key={l.name} className="px-2 py-0.5 rounded text-[10px] bg-surface-800 text-surface-300 border border-glass-border">{l.name}</span>
                                  ))}
                                </div>
                              </div>
                            )}
                            {analysis?.detectedFrameworks && analysis.detectedFrameworks.length > 0 && (
                              <div>
                                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Frameworks</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {analysis.detectedFrameworks.map(fw => (
                                    <span key={fw} className="px-2 py-0.5 rounded text-[10px] bg-violet-500/10 text-violet-300 border border-violet-500/20">{fw}</span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </details>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)}
                className="flex-1 py-3 rounded-xl bg-glass border border-glass-border text-surface-300 hover:text-white transition-all">
                Back
              </button>
              <button onClick={() => setStep(3)}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity">
                Review & Publish
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="publish" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="rounded-2xl bg-glass border border-glass-border overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-surface-800 via-surface-900 to-surface-950 flex items-center justify-center">
                {demoUrl ? (
                  <div className="text-center">
                    <div className="text-6xl mb-3">▶️</div>
                    <p className="text-sm text-surface-400">Demo video</p>
                    <p className="text-xs text-surface-500 mt-1 truncate max-w-md mx-auto px-4">{demoUrl}</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="text-6xl mb-3">🎬</div>
                    <p className="text-sm text-surface-400">No demo video</p>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-white">{title || 'Untitled Project'}</h2>
                <p className="text-sm text-surface-300 mt-1">{tagline || 'No tagline'}</p>
                <div className="flex items-center gap-3 mt-3 text-sm text-surface-400">
                  <span className="px-2 py-0.5 rounded bg-surface-800 text-xs">{category}</span>
                  <span className="px-2 py-0.5 rounded bg-surface-800 text-xs capitalize">{difficulty}</span>
                  {sourceUrl && <span className="text-xs text-surface-500">🔗 Source</span>}
                  {liveUrl && <span className="text-xs text-surface-500">🌐 Live</span>}
                </div>
                {description && <p className="text-sm text-surface-300 mt-4">{description}</p>}

                {analysis && (
                  <div className="mt-4 pt-4 border-t border-glass-border">
                    <p className="text-xs text-surface-500 uppercase tracking-wider mb-2">Code Analysis</p>
                    <p className="text-xs text-surface-400">{analysis.totalFiles} files · {analysis.totalCodeLines.toLocaleString()} lines · {analysis.languages.length} languages</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {analysis.detectedTechStack.slice(0, 6).map(t => (
                        <span key={t} className="px-2 py-0.5 rounded text-[10px] bg-surface-800 text-surface-300 border border-glass-border">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {preview && (
                  <div className="mt-4 pt-4 border-t border-glass-border grid grid-cols-4 gap-2">
                    {[
                      { label: 'Complexity', score: preview.complexityScore },
                      { label: 'Innovation', score: preview.innovationScore },
                      { label: 'UI', score: preview.uiScore },
                      { label: 'Quality', score: preview.codeQuality },
                    ].map(stat => (
                      <div key={stat.label} className="text-center">
                        <span className={`text-lg font-bold ${stat.score >= 85 ? 'text-emerald-400' : stat.score >= 70 ? 'text-amber-400' : 'text-red-400'}`}>{stat.score}</span>
                        <p className="text-[10px] text-surface-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button onClick={handleSubmit} disabled={!title.trim() || submitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed">
              {submitting ? 'Publishing...' : 'Publish Project 🚀'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
