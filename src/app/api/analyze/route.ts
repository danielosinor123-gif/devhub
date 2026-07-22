import { NextResponse } from 'next/server';
import { analyzeProject } from '@/lib/analysis';
import { rawProjects } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (id) {
    const project = rawProjects.find(p => p.id === id);
    if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    return NextResponse.json(analyzeProject(project));
  }

  return NextResponse.json({ error: 'Provide a project id' }, { status: 400 });
}
