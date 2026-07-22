export interface ProjectUnderstanding {
  name: string;
  description: string;
  purpose: string;
  features: string[];
  entryPoints: string[];
  structure: string;
}

export interface AnalyzedFile {
  path: string;
  extension: string;
  language: string;
  totalLines: number;
  codeLines: number;
  commentLines: number;
  blankLines: number;
  functions: number;
  classes: number;
  functionNames: string[];
  classNames: string[];
  imports: string[];
  isTest: boolean;
  isConfig: boolean;
  isMain: boolean;
  size: number;
  maxNestingDepth: number;
}

export interface CodeAnalysisResult {
  files: AnalyzedFile[];
  totalFiles: number;
  totalLines: number;
  totalCodeLines: number;
  totalCommentLines: number;
  totalBlankLines: number;
  languages: { name: string; files: number; lines: number; extension: string }[];
  testFileCount: number;
  configFileCount: number;
  functionCount: number;
  classCount: number;
  detectedFrameworks: string[];
  detectedTechStack: string[];
  hasPackageJson: boolean;
  hasReadme: boolean;
  hasLicense: boolean;
  hasCiConfig: boolean;
  hasDockerfile: boolean;
  hasTests: boolean;
  hasTypeScript: boolean;
  hasLinter: boolean;
  avgFileSize: number;
  commentRatio: number;
  functionDensity: number;
  readmeContent: string;
  projectName: string;
  projectDescription: string;
  dependencies: string[];
  keyFeatures: string[];
  entryPoints: string[];
  topLevelFolders: string[];
  understanding: ProjectUnderstanding;
}

const extensionMap: Record<string, string> = {
  ts: 'TypeScript', tsx: 'TypeScript React', js: 'JavaScript', jsx: 'JavaScript React',
  py: 'Python', rs: 'Rust', go: 'Go', java: 'Java', rb: 'Ruby', php: 'PHP',
  c: 'C', cpp: 'C++', h: 'C/C++ Header', hpp: 'C++ Header', cs: 'C#',
  swift: 'Swift', kt: 'Kotlin', scala: 'Scala', dart: 'Dart',
  vue: 'Vue', svelte: 'Svelte', css: 'CSS', scss: 'SCSS', less: 'Less',
  html: 'HTML', json: 'JSON', yaml: 'YAML', yml: 'YAML', md: 'Markdown',
  toml: 'TOML', xml: 'XML', sql: 'SQL', sh: 'Shell', bash: 'Shell',
  dockerfile: 'Dockerfile', makefile: 'Makefile', tf: 'Terraform',
  gradle: 'Gradle', lock: 'Lockfile', prisma: 'Prisma', graphql: 'GraphQL',
};

const codeExtensions = new Set([
  'ts', 'tsx', 'js', 'jsx', 'py', 'rs', 'go', 'java', 'rb', 'php',
  'c', 'cpp', 'h', 'hpp', 'cs', 'swift', 'kt', 'scala', 'dart',
  'vue', 'svelte', 'css', 'scss', 'less',
]);

function detectLanguage(fileName: string): string {
  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  const name = fileName.toLowerCase();
  if (name === 'dockerfile') return 'Dockerfile';
  if (name === 'makefile') return 'Makefile';
  if (name.startsWith('dockerfile.')) return 'Dockerfile';
  return extensionMap[ext] || ext.toUpperCase() || 'Unknown';
}

function countOccurrences(content: string, patterns: RegExp[]): number {
  let count = 0;
  for (const p of patterns) {
    const matches = content.match(p);
    if (matches) count += matches.length;
  }
  return count;
}

function isTestFile(fileName: string): boolean {
  const name = fileName.toLowerCase();
  return name.includes('.test.') || name.includes('.spec.') || name.includes('_test.')
    || name.includes('test_') || name.endsWith('.test.ts') || name.endsWith('.test.tsx')
    || name.endsWith('.test.js') || name.endsWith('.test.jsx') || name.endsWith('_test.go')
    || name.includes('__tests__');
}

function isMainEntry(fileName: string): boolean {
  const name = fileName.toLowerCase();
  return ['main.ts', 'main.js', 'main.py', 'main.rs', 'main.go', 'index.ts', 'index.js',
    'index.tsx', 'index.jsx', 'app.ts', 'app.js', 'app.tsx', 'app.jsx', 'server.ts',
    'server.js', 'server.py', 'server.go', 'cli.ts', 'cli.js', 'cli.py', 'cmd.go',
    'main.dart', 'run.py', 'manage.py', 'start.py'].includes(name);
}

function extractFunctionNames(content: string, ext: string): string[] {
  const names: string[] = [];
  let m: RegExpExecArray | null;
  if (['ts', 'tsx', 'js', 'jsx'].includes(ext)) {
    const funcRegex = /(?:export\s+)?(?:async\s+)?function\s+(\w+)/g;
    while ((m = funcRegex.exec(content)) !== null) names.push(m[1]);
    const arrowRegex = /(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s*)?\(/g;
    while ((m = arrowRegex.exec(content)) !== null) names.push(m[1]);
    const methodRegex = /(\w+)\s*\(\s*[^)]*\s*\)\s*{/g;
    while ((m = methodRegex.exec(content)) !== null) {
      if (!['if', 'for', 'while', 'switch', 'catch', 'then'].includes(m[1])) names.push(m[1]);
    }
  } else if (ext === 'py') {
    const defRegex = /def\s+(\w+)/g;
    while ((m = defRegex.exec(content)) !== null) names.push(m[1]);
    const classMethodRegex = /async\s+def\s+(\w+)/g;
    while ((m = classMethodRegex.exec(content)) !== null) names.push(m[1]);
  } else if (ext === 'rs') {
    const fnRegex = /fn\s+(\w+)/g;
    while ((m = fnRegex.exec(content)) !== null) names.push(m[1]);
  } else if (ext === 'go') {
    const funcRegex = /func\s+(?:\([^)]*\)\s+)?(\w+)/g;
    while ((m = funcRegex.exec(content)) !== null) names.push(m[1]);
  }
  return names.filter(n => n.length > 1);
}

function extractClassNames(content: string, ext: string): string[] {
  const names: string[] = [];
  let m: RegExpExecArray | null;
  if (['ts', 'tsx', 'js', 'jsx'].includes(ext)) {
    const classRegex = /(?:export\s+)?(?:default\s+)?class\s+(\w+)/g;
    while ((m = classRegex.exec(content)) !== null) names.push(m[1]);
    const interfaceRegex = /(?:export\s+)?interface\s+(\w+)/g;
    while ((m = interfaceRegex.exec(content)) !== null) names.push(m[1]);
  } else if (ext === 'py') {
    const classRegex = /class\s+(\w+)/g;
    while ((m = classRegex.exec(content)) !== null) names.push(m[1]);
  } else if (ext === 'rs') {
    const structRegex = /struct\s+(\w+)/g;
    while ((m = structRegex.exec(content)) !== null) names.push(m[1]);
    const implRegex = /impl\s+(\w+)/g;
    while ((m = implRegex.exec(content)) !== null) names.push(m[1]);
  } else if (ext === 'go') {
    const structRegex = /type\s+(\w+)\s+struct/g;
    while ((m = structRegex.exec(content)) !== null) names.push(m[1]);
  }
  return names.filter(n => n.length > 1);
}

function isConfigFile(fileName: string): boolean {
  const name = fileName.toLowerCase();
  return name.endsWith('.config.js') || name.endsWith('.config.ts') || name.endsWith('.config.json')
    || name.endsWith('.eslintrc.js') || name.endsWith('.eslintrc.json') || name.endsWith('.eslintrc')
    || name === 'tsconfig.json' || name === 'package.json' || name === '.env'
    || name === '.env.example' || name === '.gitignore' || name === 'dockerfile'
    || name === 'makefile' || name === '.dockerignore' || name === '.prettierrc'
    || name === '.prettierrc.json' || name.endsWith('.prettierrc.js')
    || name === 'babel.config.js' || name === 'babel.config.json'
    || name === 'jest.config.js' || name === 'jest.config.ts' || name === 'jest.config.json'
    || name === 'next.config.js' || name === 'next.config.ts'
    || name === 'tailwind.config.js' || name === 'tailwind.config.ts'
    || name === 'postcss.config.js' || name === 'postcss.config.mjs'
    || name === 'eslint.config.js' || name === 'eslint.config.mjs'
    || name.startsWith('.env');
}

function parseImports(content: string, ext: string): string[] {
  const imports: string[] = [];
  let match: RegExpExecArray | null;

  if (['ts', 'tsx', 'js', 'jsx', 'vue', 'svelte'].includes(ext)) {
    const importRegex = /from\s+['"]([^'"]+)['"]/g;
    while ((match = importRegex.exec(content)) !== null) {
      imports.push(match[1]);
    }
    const requireRegex = /require\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
    while ((match = requireRegex.exec(content)) !== null) {
      imports.push(match[1]);
    }
  } else if (ext === 'py') {
    const importRegex = /^(?:import|from)\s+(\S+)/gm;
    while ((match = importRegex.exec(content)) !== null) {
      imports.push(match[1].split('.')[0]);
    }
  } else if (ext === 'rs') {
    const importRegex = /^use\s+(\S+)/gm;
    while ((match = importRegex.exec(content)) !== null) {
      imports.push(match[1].split('::')[0]);
    }
  } else if (ext === 'go') {
    const importRegex = /"([^"]+)"/g;
    while ((match = importRegex.exec(content)) !== null) {
      if (match[1].includes('/')) imports.push(match[1].split('/')[0]);
    }
  }
  return imports;
}

export function analyzeCode(files: { path: string; content: string }[]): CodeAnalysisResult {
  const analyzedFiles: AnalyzedFile[] = [];
  const langMap = new Map<string, { files: number; lines: number; extension: string }>();
  const allImports: string[] = [];
  const allFunctionNames: string[] = [];
  const allClassNames: string[] = [];
  const topLevelDirs = new Set<string>();
  let totalLines = 0, totalCodeLines = 0, totalCommentLines = 0, totalBlankLines = 0;
  let testCount = 0, configCount = 0, funcCount = 0, classCount = 0;
  let hasPackageJson = false, hasReadme = false, hasLicense = false;
  let hasCiConfig = false, hasDockerfile = false, hasTypeScript = false, hasLinter = false;
  let readmeContent = '';
  let projectName = '';
  let projectDescription = '';
  const dependencies: string[] = [];
  const entryPoints: string[] = [];

  for (const file of files) {
    const lines = file.content.split('\n');
    const ext = file.path.split('.').pop()?.toLowerCase() || '';
    const fileName = file.path.split('/').pop() || file.path.split('\\').pop() || file.path;
    const language = detectLanguage(fileName);
    const isTest = isTestFile(fileName);
    const isConfig = isConfigFile(fileName);

    const parts = file.path.replace(/\\/g, '/').split('/');
    if (parts.length > 1) topLevelDirs.add(parts[0]);

    let codeLines = 0, commentLines = 0, blankLines = 0;
    let inBlockComment = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed === '') { blankLines++; continue; }
      if (['ts', 'tsx', 'js', 'jsx', 'vue', 'svelte', 'css', 'scss', 'less', 'java', 'c', 'cpp', 'cs', 'dart', 'go'].includes(ext)) {
        if (trimmed.startsWith('/*')) { commentLines++; if (!trimmed.endsWith('*/')) inBlockComment = true; continue; }
        if (inBlockComment) { commentLines++; if (trimmed.endsWith('*/')) inBlockComment = false; continue; }
        if (trimmed.startsWith('//') || trimmed.startsWith('*')) { commentLines++; continue; }
      } else if (ext === 'py' || ext === 'rb') {
        if (trimmed.startsWith('#')) { commentLines++; continue; }
      } else if (ext === 'rs') {
        if (trimmed.startsWith('//') || trimmed.startsWith('///')) { commentLines++; continue; }
        if (trimmed.startsWith('/*')) { commentLines++; if (!trimmed.endsWith('*/')) inBlockComment = true; continue; }
        if (inBlockComment) { commentLines++; if (trimmed.endsWith('*/')) inBlockComment = false; continue; }
      } else if (ext === 'html') {
        if (trimmed.startsWith('<!--')) { commentLines++; continue; }
      }
      if (inBlockComment) { commentLines++; continue; }
      codeLines++;
    }

    const functionNames = extractFunctionNames(file.content, ext);
    const classNames = extractClassNames(file.content, ext);
    const functionsFound = functionNames.length;
    const classesFound = classNames.length;
    const imports = parseImports(file.content, ext);
    allImports.push(...imports);
    allFunctionNames.push(...functionNames);
    allClassNames.push(...classNames);
    const isMain = isMainEntry(fileName);

    if (isMain) entryPoints.push(file.path);

    let maxNesting = 0;
    let depth = 0;
    for (const char of file.content) {
      if (char === '{' || char === '(') depth++;
      else if (char === '}' || char === ')') depth--;
      if (depth > maxNesting) maxNesting = depth;
    }

    if (isTest) testCount++;
    if (isConfig) configCount++;
    funcCount += functionsFound;
    classCount += classesFound;

    const lang = language;
    const existing = langMap.get(lang);
    if (existing) { existing.files++; existing.lines += lines.length; }
    else { langMap.set(lang, { files: 1, lines: lines.length, extension: ext }); }

    if (fileName.toLowerCase().startsWith('readme')) {
      hasReadme = true;
      readmeContent = file.content;
      const firstLine = lines.find(l => l.trim() && !l.trim().startsWith('#'));
      if (!projectName) {
        const heading = file.content.match(/^#\s+(.+)/m);
        if (heading) projectName = heading[1].trim();
      }
      if (!projectDescription && firstLine) projectDescription = firstLine.trim();
      const descMatch = file.content.match(/^#{1,2}\s+.*\n\n([^#\n][\s\S]*?)(?:\n##|\n$)/m);
      if (descMatch) projectDescription = descMatch[1].trim().split('\n')[0];
    }

    if (fileName === 'package.json') {
      hasPackageJson = true;
      try {
        const pkg = JSON.parse(file.content);
        if (pkg.name && !projectName) projectName = pkg.name;
        if (pkg.description && !projectDescription) projectDescription = pkg.description;
        if (pkg.dependencies) dependencies.push(...Object.keys(pkg.dependencies));
        if (pkg.devDependencies) dependencies.push(...Object.keys(pkg.devDependencies));
      } catch {}
    }

    if (fileName.toLowerCase() === 'license' || fileName.toLowerCase().startsWith('license.')) hasLicense = true;
    if (['.github', '.gitlab-ci.yml', '.circleci', '.travis.yml'].some(p => file.path.includes(p))) hasCiConfig = true;
    if (fileName.toLowerCase().startsWith('dockerfile')) hasDockerfile = true;
    if (['ts', 'tsx'].includes(ext)) hasTypeScript = true;
    if (['.eslintrc', '.prettierrc', '.stylelintrc'].some(e => file.path.includes(e))) hasLinter = true;

    analyzedFiles.push({
      path: file.path, extension: ext, language,
      totalLines: lines.length, codeLines, commentLines, blankLines,
      functions: functionsFound, classes: classesFound,
      functionNames, classNames, imports,
      isTest, isConfig, isMain, size: file.content.length, maxNestingDepth: maxNesting,
    });

    totalLines += lines.length;
    totalCodeLines += codeLines;
    totalCommentLines += commentLines;
    totalBlankLines += blankLines;
  }

  const detectedFrameworks = new Set<string>();
  const detectedTechStack = new Set<string>();

  const frameworkPatterns: Record<string, string[]> = {
    React: ['react', 'react-dom', 'next/navigation', 'react-router'],
    'Next.js': ['next', 'next/navigation', 'next/link', 'next/image'],
    Vue: ['vue', 'vue-router', 'nuxt'],
    Svelte: ['svelte', 'sveltekit'],
    Express: ['express'],
    Django: ['django'],
    Flask: ['flask'],
    FastAPI: ['fastapi'],
    PyTorch: ['torch', 'pytorch'],
    TensorFlow: ['tensorflow', 'tfjs'],
    TailwindCSS: ['tailwindcss', '@tailwind'],
    Prisma: ['prisma', '@prisma'],
    'React Native': ['react-native'],
    Flutter: ['flutter', 'dart:ui'],
  };

  for (const [framework, patterns] of Object.entries(frameworkPatterns)) {
    for (const imp of allImports) {
      if (patterns.some(p => imp.toLowerCase().includes(p))) {
        detectedFrameworks.add(framework);
        detectedTechStack.add(framework);
        break;
      }
    }
  }

  for (const file of files) {
    const contentLower = file.content.toLowerCase();
    if (contentLower.includes('tailwind')) detectedTechStack.add('TailwindCSS');
    if (contentLower.includes('@prisma/client') || contentLower.includes('prisma')) detectedTechStack.add('Prisma');
    if (file.path.endsWith('.ts') || file.path.endsWith('.tsx')) detectedTechStack.add('TypeScript');
  }

  for (const f of analyzedFiles) {
    if (['py', 'js', 'ts', 'go', 'rs', 'java', 'rb', 'swift', 'kt', 'dart'].includes(f.extension)) {
      detectedTechStack.add(f.language);
    }
  }

  const languages = Array.from(langMap.entries())
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => b.lines - a.lines);

  const topLevelFolders = Array.from(topLevelDirs).filter(d => !d.startsWith('.'));
  const uniqueImports = [...new Set(allImports)];

  const categoryPatterns: Record<string, string[]> = {
    AI: ['pytorch', 'tensorflow', 'ai', 'machine learning', 'neural', 'deep learning', 'nlp', 'transformers', 'llm', 'openai'],
    Game: ['webgl', 'three.js', 'game', 'phaser', 'pixi', 'unity', 'godot', 'babylon'],
    'Web App': ['react', 'vue', 'svelte', 'angular', 'next.js', 'express', 'django', 'flask', 'fastapi'],
    Library: ['lib', 'sdk', 'api', 'npm package', 'pypi'],
    DevOps: ['docker', 'kubernetes', 'terraform', 'ansible', 'ci/cd', 'github actions'],
  };
  let category = 'Web App';
  for (const [cat, keywords] of Object.entries(categoryPatterns)) {
    const match = [...allImports, ...allFunctionNames, ...allClassNames, projectDescription, projectName]
      .some(s => keywords.some(k => s?.toLowerCase().includes(k)));
    if (match) { category = cat; break; }
  }

  const keyFeatureNames = [...new Set(allFunctionNames.filter(fn => !['get', 'set', 'init', 'main', 'run', 'start', 'handle', 'render', 'config', 'setup', 'create', 'update', 'delete', 'find', 'save', 'load', 'fetch', 'parse', 'format', 'validate', 'transform', 'map', 'filter', 'reduce'].includes(fn)))].slice(0, 8);

  const allCodeFiles = analyzedFiles.filter(f => codeExtensions.has(f.extension));
  const entryMain = entryPoints.length > 0 ? entryPoints[0] : allCodeFiles.sort((a, b) => b.codeLines - a.codeLines)[0]?.path || '';

  const purposeKeywords = [...allFunctionNames, ...allClassNames, ...uniqueImports];
  let purpose = 'Project';
  if (purposeKeywords.some(k => ['auth', 'login', 'user', 'oauth'].includes(k.toLowerCase()))) purpose = 'Authentication & User Management';
  if (purposeKeywords.some(k => ['payment', 'stripe', 'checkout', 'billing', 'invoice'].includes(k.toLowerCase()))) purpose = 'Payment Processing';
  if (purposeKeywords.some(k => ['chat', 'message', 'socket', 'realtime', 'realtime'].includes(k.toLowerCase()))) purpose = 'Real-time Communication';
  if (purposeKeywords.some(k => ['dashboard', 'chart', 'graph', 'analytics', 'metric'].includes(k.toLowerCase()))) purpose = 'Data Visualization & Analytics';
  if (purposeKeywords.some(k => ['blog', 'post', 'article', 'content', 'cms'].includes(k.toLowerCase()))) purpose = 'Content Management';
  if (purposeKeywords.some(k => ['api', 'rest', 'graphql', 'endpoint', 'server'].includes(k.toLowerCase()))) purpose = 'API/Backend Service';
  if (purposeKeywords.some(k => ['game', 'player', 'scene', 'sprite', 'animation'].includes(k.toLowerCase()))) purpose = 'Game/Interactive Experience';
  if (purposeKeywords.some(k => ['ml', 'model', 'train', 'predict', 'classify', 'detect'].includes(k.toLowerCase()))) purpose = 'Machine Learning & AI';
  if (purposeKeywords.some(k => ['cli', 'command', 'terminal', 'shell'].includes(k.toLowerCase()))) purpose = 'CLI/Terminal Tool';
  if (purposeKeywords.some(k => ['compiler', 'parser', 'interpreter', 'transpile'].includes(k.toLowerCase()))) purpose = 'Compiler/Interpreter';
  if (purposeKeywords.some(k => ['ui', 'component', 'button', 'modal', 'theme'].includes(k.toLowerCase()))) purpose = 'UI Component Library';

  const understanding: ProjectUnderstanding = {
    name: projectName || 'Untitled Project',
    description: projectDescription || 'No description found in README or package.json.',
    purpose,
    features: keyFeatureNames.length > 0 ? keyFeatureNames : ['Core functionality'],
    entryPoints: entryPoints.length > 0 ? entryPoints : [entryMain].filter(Boolean),
    structure: topLevelFolders.length > 0 ? topLevelFolders.join(', ') : 'flat (single-level)',
  };

  return {
    files: analyzedFiles,
    totalFiles: files.length,
    totalLines,
    totalCodeLines,
    totalCommentLines,
    totalBlankLines,
    languages,
    testFileCount: testCount,
    configFileCount: configCount,
    functionCount: funcCount,
    classCount: classCount,
    detectedFrameworks: Array.from(detectedFrameworks),
    detectedTechStack: Array.from(detectedTechStack),
    hasPackageJson,
    hasReadme,
    hasLicense,
    hasCiConfig,
    hasDockerfile,
    hasTests: testCount > 0,
    hasTypeScript,
    hasLinter,
    avgFileSize: files.length > 0 ? totalLines / files.length : 0,
    commentRatio: totalLines > 0 ? totalCommentLines / totalLines : 0,
    functionDensity: totalCodeLines > 0 ? funcCount / (totalCodeLines / 100) : 0,
    readmeContent,
    projectName: understanding.name,
    projectDescription: understanding.description,
    dependencies,
    keyFeatures: understanding.features,
    entryPoints: understanding.entryPoints,
    topLevelFolders,
    understanding,
  };
}

export function generateProjectAnalysis(result: CodeAnalysisResult, title: string, tagline: string, description: string) {
  const techList = result.detectedTechStack;
  const langNames = result.languages.map(l => l.name);
  const allTechs = [...new Set([...techList, ...langNames])];
  const u = result.understanding;

  const codeLines = result.totalCodeLines;
  const techCount = allTechs.length;
  const allFunctionNames = result.files.flatMap(f => f.functionNames);
  const allClassNames = result.files.flatMap(f => f.classNames);

  let complexityScore = 20;
  complexityScore += Math.min(25, codeLines / 40);
  complexityScore += Math.min(20, result.totalFiles * 1.5);
  complexityScore += Math.min(15, result.functionCount * 2);
  const maxDepth = Math.max(...result.files.map(f => f.maxNestingDepth), 0);
  complexityScore += maxDepth > 8 ? 10 : maxDepth > 5 ? 5 : 0;
  complexityScore += result.languages.length > 3 ? 10 : result.languages.length > 1 ? 5 : 0;
  complexityScore = Math.min(99, Math.max(1, Math.round(complexityScore)));

  let innovationScore = 30;
  const innovativeTechs = ['WebAssembly', 'WebGL', 'Three.js', 'PyTorch', 'TensorFlow', 'Rust', 'WebSocket', 'D3.js', 'Go', 'GraphQL'];
  for (const tech of allTechs) {
    if (innovativeTechs.some(t => tech.toLowerCase().includes(t.toLowerCase()))) innovationScore += 7;
  }
  if (techCount >= 5) innovationScore += 8;
  if (techCount >= 3) innovationScore += 5;
  if (result.hasTypeScript) innovationScore += 3;
  innovationScore = Math.min(99, Math.max(1, Math.round(innovationScore)));

  let uiScore = 30;
  const uiTechs = ['React', 'Vue', 'Svelte', 'Angular', 'TailwindCSS', 'Figma', 'CSS', 'SCSS', 'SwiftUI', 'Flutter'];
  for (const tech of allTechs) {
    if (uiTechs.some(t => tech.toLowerCase().includes(t.toLowerCase()))) uiScore += 8;
  }
  if (result.languages.some(l => ['CSS', 'SCSS', 'Less', 'HTML'].includes(l.name))) uiScore += 10;
  const designKeywords = ['beautiful', 'dashboard', 'design', 'ui', 'animation', '3d', 'visualization', 'landing', 'portfolio', 'responsive'];
  for (const kw of designKeywords) {
    if (description.toLowerCase().includes(kw)) uiScore += 3;
  }
  uiScore = Math.min(99, Math.max(1, Math.round(uiScore)));

  let codeQuality = 40;
  if (result.hasTypeScript) codeQuality += 10;
  if (result.hasTests) codeQuality += 12;
  if (result.hasLinter) codeQuality += 8;
  if (result.hasCiConfig) codeQuality += 8;
  if (result.hasDockerfile) codeQuality += 5;
  if (result.hasReadme) codeQuality += 5;
  if (result.hasLicense) codeQuality += 3;
  if (result.commentRatio > 0.1) codeQuality += 5;
  if (codeLines > 100 && codeLines < 100000) codeQuality += 4;
  if (result.functionDensity > 0.5 && result.functionDensity < 5) codeQuality += 5;
  codeQuality = Math.min(99, Math.max(1, Math.round(codeQuality)));

  const primaryLang = result.languages[0]?.name || 'Unknown';
  const hasBothUI = allTechs.some(t => uiTechs.some(u => t.toLowerCase().includes(u.toLowerCase())));
  const hasBackend = allTechs.some(t => ['Python', 'Go', 'Rust', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Java']
    .some(b => t.toLowerCase().includes(b.toLowerCase())));

  let architecture = 'Single-module structure suitable for the project scope.';
  if (result.totalFiles > 20 && result.languages.length > 1) {
    architecture = 'Multi-language project with clear modular boundaries.';
  } else if (result.totalFiles > 10 && hasBothUI && hasBackend) {
    architecture = 'Frontend-backend separation detected. Full-stack structure with clear concerns.';
  } else if (result.totalFiles > 5) {
    architecture = 'Modular structure with multiple components.';
  }
  if (result.topLevelFolders.length > 1) {
    architecture += ` Organized into: ${result.topLevelFolders.join(', ')}.`;
  }

  let purposeDesc = u.purpose;
  if (result.readmeContent) {
    const lines = result.readmeContent.split('\n').filter(l => l.trim() && !l.trim().startsWith('#') && !l.trim().startsWith('!') && !l.trim().startsWith('['));
    const meaningful = lines.filter(l => l.length > 20).slice(0, 3).join(' ');
    if (meaningful) purposeDesc = meaningful;
  }

  const en = result.entryPoints.length > 0 ? result.entryPoints[0] : '';
  const featureList = u.features.slice(0, 5);
  const classList = allClassNames.slice(0, 5);
  const featureDesc = featureList.length > 0 ? ` Key modules include: ${featureList.join(', ')}.` : '';
  const classDesc = classList.length > 0 ? ` Core types: ${classList.join(', ')}.` : '';

  const summary = `${title} is a ${primaryLang} project built with ${allTechs.slice(0, 4).join(', ')}${allTechs.length > 4 ? ', and more' : ''}. ${purposeDesc} The project contains ${result.totalFiles} files and ${codeLines} lines of code across ${result.languages.length} language${result.languages.length > 1 ? 's' : ''}.${featureDesc}${classDesc}${en ? ` Entry point: ${en}.` : ''} ${tagline || u.purpose}.`;

  const performanceSuggestions: string[] = [];
  if (codeLines > 5000) performanceSuggestions.push('Consider code splitting and lazy loading for large modules');
  if (allTechs.some(t => t.toLowerCase().includes('react'))) performanceSuggestions.push('Implement React.memo and useMemo for expensive computations');
  if (result.languages.some(l => l.name === 'Python')) performanceSuggestions.push('Use list comprehensions and vectorized operations for better performance');
  if (result.languages.some(l => l.name === 'Rust' || l.name === 'Go')) performanceSuggestions.push('Profile hot paths and optimize allocations');
  if (result.totalFiles > 50) performanceSuggestions.push('Consider monorepo tooling (Turborepo, Nx) for build performance');
  if (result.totalFiles > 100) performanceSuggestions.push('Implement incremental builds and caching strategies');
  performanceSuggestions.push('Add CDN caching for static assets');
  if (performanceSuggestions.length > 4) performanceSuggestions.length = 4;

  const securitySuggestions: string[] = [];
  securitySuggestions.push('Validate and sanitize all user inputs');
  if (allTechs.some(t => t.toLowerCase().includes('python') || t.toLowerCase().includes('django'))) securitySuggestions.push('Ensure CSRF protection and SQL injection prevention');
  if (allTechs.some(t => t.toLowerCase().includes('firebase'))) securitySuggestions.push('Configure strict security rules for Firestore');
  if (allTechs.some(t => t.toLowerCase().includes('express') || t.toLowerCase().includes('node'))) securitySuggestions.push('Add helmet.js for security headers');
  if (result.languages.some(l => l.name === 'Rust')) securitySuggestions.push('Audit unsafe code blocks for memory safety');
  if (result.totalFiles > 30) securitySuggestions.push('Implement dependency scanning with Dependabot or Snyk');
  securitySuggestions.push('Add Content Security Policy headers');
  if (securitySuggestions.length > 4) securitySuggestions.length = 4;

  const accessibilityScore = uiScore;
  let accessibilityReport = 'Needs improvement. Add semantic HTML and ARIA labels.';
  if (accessibilityScore >= 85) accessibilityReport = 'Good overall accessibility. Consider adding keyboard shortcuts for power users.';
  else if (accessibilityScore >= 65) accessibilityReport = 'Adequate accessibility. Audit with axe-core and ensure proper color contrast.';

  const difficultTechs = ['Rust', 'WebAssembly', 'WebGL', 'PyTorch', 'TensorFlow', 'Kubernetes', 'Three.js', 'Go'];
  const foundDifficult = allTechs.filter(t => difficultTechs.some(d => t.toLowerCase().includes(d.toLowerCase())));
  let learningDifficulty = `Beginner-friendly`;
  if (foundDifficult.length > 0) learningDifficulty = `Intermediate`;
  if (foundDifficult.length > 1 || complexityScore > 75) learningDifficulty = `Advanced`;
  const techStr = foundDifficult.length > 0 ? foundDifficult.slice(0, 2).join(', ') : primaryLang;
  learningDifficulty = `${learningDifficulty} — requires knowledge of ${techStr}`;

  let timeToBuild = '1-3 months for a solo developer';
  if (codeLines > 1000 || result.totalFiles > 20) timeToBuild = '2-4 months for a solo developer';
  if (codeLines > 5000 || result.totalFiles > 50) timeToBuild = '3-6 months for a team of 2-3';
  if (codeLines > 20000 || result.totalFiles > 100) timeToBuild = '6-12 months for a team of 3+';
  if (codeLines > 50000) timeToBuild = '12+ months for a team of 5+';

  const categoryPatterns: Record<string, string[]> = {
    AI: ['AI enthusiasts', 'Data scientists', 'ML engineers'],
    Game: ['Game developers', 'Indie studios', 'Creative coders'],
    'Web App': ['Web developers', 'Product teams', 'Startup founders'],
    Library: ['Software engineers', 'Open source contributors'],
    DevOps: ['DevOps engineers', 'SRE teams', 'Platform engineers'],
  };
  let category = 'Web App';
  if (allTechs.some(t => ['pytorch', 'tensorflow', 'ai', 'machine learning'].some(p => t.toLowerCase().includes(p)))) category = 'AI';
  else if (allTechs.some(t => ['webgl', 'three.js', 'game'].some(p => t.toLowerCase().includes(p)))) category = 'Game';
  else if (allTechs.some(t => ['docker', 'kubernetes', 'terraform'].some(p => t.toLowerCase().includes(p)))) category = 'DevOps';

  const targetAudience = categoryPatterns[category] || ['Developers', 'Tech enthusiasts'];
  if (allTechs.some(t => t.toLowerCase().includes('python'))) targetAudience.push('Python developers');
  if (allTechs.some(t => t.toLowerCase().includes('react'))) targetAudience.push('React developers');

  const monetization: Record<string, string[]> = {
    AI: ['API access tiers', 'Enterprise licensing', 'SaaS subscription'],
    Game: ['In-app purchases', 'Premium levels', 'Marketplace'],
    'Web App': ['SaaS subscription', 'Team features', 'White-label licensing'],
    Library: ['Dual license', 'Enterprise support', 'Consulting'],
    DevOps: ['Enterprise on-premise', 'SaaS hosting', 'Premium support'],
  };

  const highPotential = ['AI', 'Web App'];
  let businessPotential = 'Moderate — further validation needed';
  if (highPotential.includes(category) && techCount >= 4) businessPotential = 'High — growing market with strong monetization potential';
  if (allTechs.some(t => t.toLowerCase().includes('ai'))) businessPotential = 'Very high — AI market experiencing rapid growth';

  let scalabilityAnalysis = 'Scales vertically for moderate load. Consider horizontal scaling for production.';
  if (allTechs.some(t => t.toLowerCase().includes('go') || t.toLowerCase().includes('rust'))) {
    scalabilityAnalysis = 'Horizontal scaling well-supported. The compiled backend handles high concurrency efficiently.';
  } else if (allTechs.some(t => t.toLowerCase().includes('firebase'))) {
    scalabilityAnalysis = 'Serverless architecture scales automatically but may hit cold starts under burst load.';
  } else if (allTechs.some(t => t.toLowerCase().includes('node'))) {
    scalabilityAnalysis = 'Single-threaded event loop handles I/O well. Use cluster mode for CPU-bound tasks.';
  } else if (codeLines > 10000) {
    scalabilityAnalysis = 'Scales horizontally with proper architecture. Consider Kubernetes for orchestration.';
  }

  return {
    summary,
    architecture,
    complexityScore,
    innovationScore,
    uiScore,
    performanceSuggestions,
    securitySuggestions,
    accessibilityReport,
    codeQuality,
    scalabilityAnalysis,
    learningDifficulty,
    timeToBuild,
    targetAudience: [...new Set(targetAudience)].slice(0, 4),
    monetization: monetization[category] || ['SaaS subscription', 'Enterprise licensing'],
    businessPotential,
    codeAnalysis: {
      totalFiles: result.totalFiles,
      totalLines: result.totalLines,
      totalCodeLines: result.totalCodeLines,
      languages: result.languages,
      detectedTechStack: allTechs,
      testFileCount: result.testFileCount,
      functionCount: result.functionCount,
      classCount: result.classCount,
    },
  };
}
