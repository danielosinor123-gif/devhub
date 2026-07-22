import { NextResponse } from 'next/server';
import { Project } from '@/lib/types';
import { rawProjects } from '@/lib/data';
import { analyzeProject } from '@/lib/analysis';
import { loadUploadedProjects, addUploadedProject } from '@/lib/store';

function getAllProjects(): Project[] {
  const uploaded = loadUploadedProjects().map(p => ({
    ...p,
    algorithmicAnalysis: analyzeProject(p),
  }));
  return [...rawProjects, ...uploaded];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  const all = getAllProjects();

  if (id) {
    const project = all.find(p => p.id === id);
    if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    return NextResponse.json(project);
  }

  return NextResponse.json(all);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title || !body.tagline || !body.description) {
      return NextResponse.json({ error: 'Title, tagline, and description are required' }, { status: 400 });
    }

    const now = new Date().toISOString().split('T')[0];

    const newProject: Project = {
      id: body.id || `project-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: body.title,
      tagline: body.tagline,
      description: body.description,
      creator: {
        id: body.creator?.id || `creator-${Date.now()}`,
        name: body.creator?.name || 'Anonymous',
        avatar: body.creator?.avatar || '',
        bio: body.creator?.bio || '',
        technologies: body.creator?.technologies || body.technologies || [],
        achievements: body.creator?.achievements || [],
        xp: body.creator?.xp || 0,
        level: body.creator?.level || 1,
        followers: body.creator?.followers || 0,
      },
      coverImage: body.coverImage || '',
      demoVideo: body.demoVideo || '',
      screenshots: body.screenshots || [],
      technologies: body.technologies || [],
      difficulty: body.difficulty || 'beginner',
      isOpenSource: body.isOpenSource ?? true,
      category: body.category || 'Web App',
      badges: body.badges || [],
      brandColor: body.brandColor || '',
      logo: body.logo || '',
      stars: 0,
      views: 0,
      comments: 0,
      bookmarks: 0,
      forks: 0,
      liveUrl: body.liveUrl || '',
      sourceUrl: body.sourceUrl || '',
      downloadUrl: body.downloadUrl || '',
      featured: false,
      trending: false,
      algorithmicAnalysis: {
        summary: '',
        architecture: '',
        complexityScore: 0,
        innovationScore: 0,
        uiScore: 0,
        performanceSuggestions: [],
        securitySuggestions: [],
        accessibilityReport: '',
        codeQuality: 0,
        scalabilityAnalysis: '',
        learningDifficulty: '',
        timeToBuild: '',
        targetAudience: [],
        monetization: [],
        businessPotential: '',
      },
      devlogs: body.devlogs || [],
      contributors: body.contributors || [],
      reviews: body.reviews || [],
      versions: body.versions || [],
      roadmap: body.roadmap || [],
      heroShowcase: body.heroShowcase || null,
      series: body.series || [],
      mediaGallery: body.mediaGallery || [],
      documentation: body.documentation || [],
      features: body.features || [],
      buildLog: body.buildLog || [],
      discussions: body.discussions || [],
      createdAt: now,
      updatedAt: now,
    };

    addUploadedProject(newProject);
    return NextResponse.json(newProject, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
