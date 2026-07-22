import { AlgorithmicAnalysis, Project } from './types';

const difficultyWeight: Record<string, number> = {
  beginner: 30,
  intermediate: 55,
  advanced: 85,
};

const complexityMap: Record<string, number> = {
  Rust: 90, WebAssembly: 88, WebGL: 85, Threejs: 80, PyTorch: 85,
  TensorFlow: 82, Go: 60, Kubernetes: 78, Docker: 65, Redis: 55,
  WebSocket: 55, D3js: 60, Stripe: 50, PostgreSQL: 55, Firebase: 35,
  Nodejs: 40, Python: 45, TypeScript: 35, React: 30, Nextjs: 35,
  Flutter: 45, Dart: 40, Figma: 15, Storybook: 25, TRPC: 45,
  Prisma: 40, TensorFlowjs: 75, Tokio: 80, Libp2p: 90,
};

const innovationMap: Record<string, number> = {
  WebAssembly: 85, WebGL: 80, D3js: 65, PyTorch: 75, TensorFlow: 72,
  Rust: 70, Threejs: 78, WebSocket: 55, Go: 50, Redis: 45,
};

const learningMap: Record<string, string> = {
  Rust: 'Advanced — memory management, ownership, lifetimes',
  WebAssembly: 'Advanced — low-level memory model, browser integration',
  WebGL: 'Advanced — graphics pipeline, shaders, linear algebra',
  Threejs: 'Intermediate — 3D math, scene graph, animation',
  PyTorch: 'Advanced — deep learning concepts, GPU programming',
  Go: 'Intermediate — goroutines, channels, interfaces',
  Kubernetes: 'Advanced — container orchestration, cluster management',
  Docker: 'Intermediate — containerization, networking',
  Redis: 'Intermediate — in-memory data structures, caching patterns',
  WebSocket: 'Intermediate — real-time protocols, connection management',
  D3js: 'Intermediate — data binding, SVG, visualization theory',
  Stripe: 'Beginner — payment processing, webhooks',
  PostgreSQL: 'Intermediate — relational databases, query optimization',
  Firebase: 'Beginner — NoSQL, real-time database',
  Nodejs: 'Intermediate — event loop, async patterns',
  Python: 'Beginner — scripting, data structures',
  TypeScript: 'Intermediate — type system, generics, advanced types',
  React: 'Intermediate — components, state management, hooks',
  Nextjs: 'Intermediate — SSR, routing, server components',
  Flutter: 'Intermediate — widget tree, state management, Dart',
};

const timeMap: Record<string, { min: number; max: number }> = {
  beginner: { min: 1, max: 3 },
  intermediate: { min: 2, max: 5 },
  advanced: { min: 4, max: 10 },
};

function analyzeComplexity(technologies: string[], difficulty: string, category: string): number {
  let base = difficultyWeight[difficulty] || 50;
  const techBonus = technologies.reduce((acc, t) => {
    const clean = t.replace(/[\s.-]/g, '');
    for (const [key, val] of Object.entries(complexityMap)) {
      if (clean.toLowerCase().includes(key.toLowerCase())) return acc + val * 0.12;
    }
    return acc;
  }, 0);
  base += techBonus;
  if (category === 'AI') base += 10;
  if (category === 'Game') base += 8;
  if (category === 'DevOps') base += 5;
  return Math.min(99, Math.max(1, Math.round(base)));
}

function analyzeInnovation(technologies: string[], category: string): number {
  let score = 50;
  const techBonus = technologies.reduce((acc, t) => {
    const clean = t.replace(/[\s.-]/g, '');
    for (const [key, val] of Object.entries(innovationMap)) {
      if (clean.toLowerCase().includes(key.toLowerCase())) return acc + val * 0.1;
    }
    return acc;
  }, 0);
  score += techBonus;
  if (category === 'AI') score += 15;
  if (category === 'Game') score += 10;
  if (technologies.length >= 6) score += 5;
  return Math.min(99, Math.max(1, Math.round(score)));
}

function analyzeUI(technologies: string[], description: string): number {
  let score = 60;
  const uiTechs = ['React', 'Figma', 'Three.js', 'D3.js', 'Tailwind CSS', 'Flutter', 'Radix UI', 'Storybook', 'Framer'];
  const uiBonus = technologies.reduce((acc, t) => {
    const clean = t.replace(/[\s.-]/g, '');
    for (const key of uiTechs) {
      if (clean.toLowerCase().includes(key.toLowerCase())) return acc + 6;
    }
    return acc;
  }, 0);
  score += uiBonus;
  const keywords = ['beautiful', 'dashboard', 'design', 'ui', 'animation', '3d', 'visualization', 'landing', 'portfolio'];
  for (const kw of keywords) {
    if (description.toLowerCase().includes(kw)) score += 2;
  }
  return Math.min(99, Math.max(1, Math.round(score)));
}

function getPerformanceSuggestions(technologies: string[]): string[] {
  const suggestions: string[] = [];
  if (technologies.some(t => t.includes('React'))) suggestions.push('Implement code splitting with React.lazy and Suspense');
  if (technologies.some(t => t.includes('Three.js') || t.includes('WebGL'))) suggestions.push('Use instanced rendering for repeated geometry');
  if (technologies.some(t => t.includes('D3.js'))) suggestions.push('Virtualize large datasets with canvas rendering fallback');
  if (technologies.some(t => t.includes('Python') || t.includes('PyTorch'))) suggestions.push('Optimize model inference with ONNX runtime');
  if (technologies.some(t => t.includes('Firebase'))) suggestions.push('Implement client-side caching to reduce Firestore reads');
  if (technologies.some(t => t.includes('Node.js'))) suggestions.push('Use worker threads for CPU-intensive operations');
  if (technologies.some(t => t.includes('Rust'))) suggestions.push('Profile with perf and optimize hot paths with SIMD');
  suggestions.push('Add CDN caching for static assets and API responses');
  suggestions.push('Implement lazy loading for images and non-critical resources');
  return suggestions.slice(0, 4);
}

function getSecuritySuggestions(technologies: string[]): string[] {
  const suggestions: string[] = [];
  suggestions.push('Implement rate limiting on all API endpoints');
  if (technologies.some(t => t.includes('Python') || t.includes('Django'))) suggestions.push('Ensure CSRF protection and SQL injection prevention');
  if (technologies.some(t => t.includes('Firebase'))) suggestions.push('Configure Firestore security rules strictly');
  if (technologies.some(t => t.includes('WebSocket'))) suggestions.push('Validate and sanitize all WebSocket messages server-side');
  if (technologies.some(t => t.includes('Go'))) suggestions.push('Use constant-time comparison for sensitive data');
  if (technologies.some(t => t.includes('Rust'))) suggestions.push('Audit unsafe code blocks for memory safety');
  suggestions.push('Add Content Security Policy headers');
  suggestions.push('Implement OAuth2 with proper token rotation');
  return suggestions.slice(0, 4);
}

function getAccessibilityReport(technologies: string[], description: string): string {
  const score = analyzeUI(technologies, description);
  if (score >= 85) return 'Good overall accessibility. Consider adding keyboard shortcuts for power users and better screen reader support.';
  if (score >= 65) return 'Adequate accessibility. Audit with axe-core, add ARIA labels, and ensure proper color contrast.';
  return 'Needs improvement. Run an accessibility audit, add semantic HTML, and ensure keyboard navigation works.';
}

function analyzeCodeQuality(technologies: string[]): number {
  let score = 70;
  if (technologies.some(t => t.includes('TypeScript'))) score += 10;
  if (technologies.some(t => t.includes('Rust'))) score += 8;
  if (technologies.some(t => t.includes('Go'))) score += 5;
  if (technologies.some(t => t.includes('React') || t.includes('Next.js'))) score += 5;
  if (technologies.some(t => t.includes('Prisma'))) score += 3;
  if (technologies.some(t => t.includes('Storybook'))) score += 5;
  if (technologies.some(t => t.includes('Testing'))) score += 8;
  if (technologies.length >= 5) score += 5;
  return Math.min(99, Math.max(1, Math.round(score)));
}

function getScalabilityAnalysis(technologies: string[], difficulty: string): string {
  if (technologies.some(t => t.includes('Go') || t.includes('Rust'))) {
    return 'Horizontal scaling well-supported. The compiled backend handles high concurrency efficiently.';
  }
  if (technologies.some(t => t.includes('Firebase'))) {
    return 'Serverless architecture scales automatically but may hit cold starts under burst load.';
  }
  if (technologies.some(t => t.includes('Node.js'))) {
    return 'Single-threaded event loop handles I/O well. Use cluster mode or worker threads for CPU-bound tasks.';
  }
  if (difficulty === 'advanced') return 'Scales horizontally with proper architecture. Consider Kubernetes for orchestration.';
  return 'Scales vertically for moderate load. Consider horizontal scaling for production deployment.';
}

function getLearningDifficulty(technologies: string[]): string {
  const scores = technologies.map(t => {
    const clean = t.replace(/[\s.-]/g, '');
    for (const [key, val] of Object.entries(learningMap)) {
      if (clean.toLowerCase().includes(key.toLowerCase())) return { tech: t, level: val };
    }
    return null;
  }).filter((x): x is { tech: string; level: string } => x !== null);
  if (scores.length === 0) return 'Varies by technology choice';
  const highest = scores.reduce((max, s) => {
    const order = ['Beginner', 'Intermediate', 'Advanced'];
    const idx = order.findIndex(o => s.level.includes(o));
    const maxIdx = order.findIndex(o => max.level.includes(o));
    return idx > maxIdx ? s : max;
  }, scores[0]);
  return `${highest.tech}: ${highest.level}`;
}

function getTimeToBuild(technologies: string[], difficulty: string, devlogs: number): string {
  const range = timeMap[difficulty] || { min: 2, max: 5 };
  const techPenalty = technologies.filter(t => {
    const clean = t.replace(/[\s.-]/g, '');
    return Object.entries(complexityMap).some(([k]) => clean.toLowerCase().includes(k.toLowerCase()) && (complexityMap[k] || 0) > 70);
  }).length * 0.5;
  const totalMin = Math.round(range.min + techPenalty);
  const totalMax = Math.round(range.max + techPenalty);
  const people = devlogs > 3 ? 'a team of 2-3' : 'a solo developer';
  return `${totalMin}-${totalMax} months for ${people}`;
}

function getTargetAudience(category: string, technologies: string[]): string[] {
  const audiences: string[] = [];
  const map: Record<string, string[]> = {
    AI: ['AI enthusiasts', 'Data scientists', 'Developers building intelligent apps'],
    Game: ['Game developers', 'Indie game studios', 'Creative coders'],
    'Web App': ['Web developers', 'Product teams', 'Startup founders'],
    Library: ['Software engineers', 'Systems programmers', 'Open source contributors'],
    DevOps: ['DevOps engineers', 'SRE teams', 'Platform engineers'],
  };
  const matched = map[category] || ['Developers', 'Tech enthusiasts'];
  audiences.push(...matched);
  if (technologies.some(t => t.includes('Python'))) audiences.push('Python developers');
  if (technologies.some(t => t.includes('React'))) audiences.push('React developers');
  return [...new Set(audiences)].slice(0, 4);
}

function getMonetization(category: string): string[] {
  const map: Record<string, string[]> = {
    AI: ['API access tiers', 'Enterprise licensing', 'Custom model training', 'SaaS subscription'],
    Game: ['In-app purchases', 'Skin marketplace', 'Battle pass', 'Premium levels'],
    'Web App': ['SaaS subscription', 'Team features', 'White-label licensing', 'Marketplace commission'],
    Library: ['Dual license (MIT + Commercial)', 'Enterprise support', 'Cloud managed service', 'Consulting'],
    DevOps: ['Enterprise on-premise', 'SaaS hosting', 'Premium support', 'Training courses'],
  };
  return map[category] || ['SaaS subscription', 'Enterprise licensing'];
}

function getBusinessPotential(technologies: string[], category: string): string {
  const highPotential = ['AI', 'Web App'];
  const midPotential = ['Game', 'DevOps'];
  if (highPotential.includes(category) && technologies.length >= 4) return 'High — growing market with strong monetization potential';
  if (midPotential.includes(category)) return 'Moderate — niche market with dedicated audience';
  if (technologies.some(t => t.includes('AI') || t.includes('Machine'))) return 'Very high — AI market experiencing rapid growth';
  return 'Moderate — further validation needed';
}

export function analyzeProject(project: Project): AlgorithmicAnalysis {
  return {
    summary: `${project.title} is a${project.difficulty === 'advanced' ? 'n' : ''} ${project.difficulty} ${project.category.toLowerCase()} project${project.isOpenSource ? ' (open source)' : ''}. It leverages ${project.technologies.slice(0, 3).join(', ')}${project.technologies.length > 3 ? ', and more' : ''} to ${project.tagline.toLowerCase()}.`,
    architecture: project.technologies.length >= 5
      ? 'Modular architecture with clear separation of concerns. The stack suggests a modern, component-driven design.'
      : 'Straightforward architecture appropriate for the project scope. Could benefit from further modularization.',
    complexityScore: analyzeComplexity(project.technologies, project.difficulty, project.category),
    innovationScore: analyzeInnovation(project.technologies, project.category),
    uiScore: analyzeUI(project.technologies, project.description),
    performanceSuggestions: getPerformanceSuggestions(project.technologies),
    securitySuggestions: getSecuritySuggestions(project.technologies),
    accessibilityReport: getAccessibilityReport(project.technologies, project.description),
    codeQuality: analyzeCodeQuality(project.technologies),
    scalabilityAnalysis: getScalabilityAnalysis(project.technologies, project.difficulty),
    learningDifficulty: getLearningDifficulty(project.technologies),
    timeToBuild: getTimeToBuild(project.technologies, project.difficulty, project.devlogs.length),
    targetAudience: getTargetAudience(project.category, project.technologies),
    monetization: getMonetization(project.category),
    businessPotential: getBusinessPotential(project.technologies, project.category),
  };
}

export function analyzeAllProjects(projects: Project[]): Project[] {
  return projects.map(p => ({
    ...p,
    algorithmicAnalysis: analyzeProject(p),
  }));
}
