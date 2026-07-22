export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  creator: Creator;
  coverImage: string;
  demoVideo?: string;
  screenshots: string[];
  technologies: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  isOpenSource: boolean;
  category: string;
  badges: string[];
  brandColor?: string;
  logo?: string;
  stars: number;
  views: number;
  comments: number;
  bookmarks: number;
  forks: number;
  liveUrl?: string;
  sourceUrl?: string;
  downloadUrl?: string;
  featured: boolean;
  trending: boolean;
  algorithmicAnalysis: AlgorithmicAnalysis;
  devlogs: DevlogEntry[];
  contributors: Contributor[];
  reviews: Review[];
  versions: Version[];
  roadmap: RoadmapItem[];
  createdAt: string;
  updatedAt: string;
  heroShowcase?: HeroShowcase;
  series?: ProjectSeries[];
  mediaGallery?: MediaItem[];
  documentation?: DocPage[];
  features?: FeatureHighlight[];
  buildLog?: BuildLogEntry[];
  discussions?: Discussion[];
}

export interface HeroShowcase {
  type: 'video' | 'demo' | '3d' | 'animated' | 'embed' | 'phone-mockup' | 'image';
  url: string;
  thumbnail?: string;
  title?: string;
}

export interface ProjectSeries {
  id: string;
  episode: number;
  title: string;
  description: string;
  video?: string;
  thumbnail?: string;
  content: string;
  date: string;
  duration?: string;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'gif' | 'diagram' | 'mockup' | 'demo' | '3d-model';
  url: string;
  thumbnail?: string;
  title?: string;
  description?: string;
  width?: number;
  height?: number;
}

export interface DocPage {
  id: string;
  slug: string;
  title: string;
  content: string;
  order: number;
}

export interface FeatureHighlight {
  id: string;
  title: string;
  description: string;
  media?: { type: string; url: string };
  codeSnippet?: string;
  status: 'planned' | 'in_progress' | 'completed';
  version?: string;
}

export interface BuildLogEntry {
  id: string;
  type: 'created' | 'feature' | 'release' | 'milestone' | 'fix' | 'improvement' | 'contribution';
  title: string;
  description?: string;
  date: string;
  icon?: string;
}

export interface Discussion {
  id: string;
  type: 'general' | 'idea' | 'bug' | 'feature-request' | 'qa';
  title: string;
  content: string;
  author: { name: string; avatar: string };
  replies: number;
  date: string;
}

export interface Creator {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  technologies: string[];
  achievements: string[];
  xp: number;
  level: number;
  followers: number;
}

export interface CodeAnalysisData {
  totalFiles: number;
  totalLines: number;
  totalCodeLines: number;
  languages: { name: string; files: number; lines: number; extension: string }[];
  detectedTechStack: string[];
  testFileCount: number;
  functionCount: number;
  classCount: number;
}

export interface AlgorithmicAnalysis {
  summary: string;
  architecture: string;
  complexityScore: number;
  innovationScore: number;
  uiScore: number;
  performanceSuggestions: string[];
  securitySuggestions: string[];
  accessibilityReport: string;
  codeQuality: number;
  scalabilityAnalysis: string;
  learningDifficulty: string;
  timeToBuild: string;
  targetAudience: string[];
  monetization: string[];
  businessPotential: string;
  codeAnalysis?: CodeAnalysisData;
}

export interface DevlogEntry {
  day: number;
  title: string;
  content: string;
  date: string;
}

export interface Contributor {
  id: string;
  name: string;
  avatar: string;
  role: string;
  contributions: number;
}

export interface Review {
  id: string;
  user: { name: string; avatar: string };
  rating: number;
  comment: string;
  date: string;
}

export interface Version {
  version: string;
  date: string;
  changes: string[];
}

export interface RoadmapItem {
  title: string;
  description: string;
  status: 'planned' | 'in_progress' | 'completed';
  date?: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  members: number;
  projects: number;
  tags: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  date?: string;
}

export type FeedTab = 'trending' | 'latest' | 'hidden-gems' | 'beautiful' | 'ai-projects' | 'creative' | 'open-source';
