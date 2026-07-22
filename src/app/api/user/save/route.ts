import { NextResponse } from 'next/server';
import { getAuthToken, verifyToken } from '@/lib/auth';
import { findUserById, updateUser } from '@/lib/userStore';
import { updateUploadedProject, loadUploadedProjects } from '@/lib/store';
import { rawProjects } from '@/lib/data';

export async function POST(request: Request) {
  try {
    const token = await getAuthToken();
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const payload = verifyToken(token);
    if (!payload) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });

    const user = findUserById(payload.userId);
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const { projectId } = await request.json();
    if (!projectId) return NextResponse.json({ error: 'projectId is required' }, { status: 400 });

    const saved = user.savedProjects ?? [];
    const alreadySaved = saved.includes(projectId);
    const updatedSaved = alreadySaved
      ? saved.filter(id => id !== projectId)
      : [...saved, projectId];

    const updatedUser = updateUser(payload.userId, { savedProjects: updatedSaved });

    const allProjects = [...rawProjects, ...loadUploadedProjects()];
    const project = allProjects.find(p => p.id === projectId);
    if (project) {
      const isUploaded = loadUploadedProjects().some(p => p.id === projectId);
      if (isUploaded) {
        updateUploadedProject(projectId, {
          bookmarks: Math.max(0, (project.bookmarks ?? 0) + (alreadySaved ? -1 : 1)),
        });
      }
    }

    return NextResponse.json({
      savedProjects: updatedUser?.savedProjects ?? updatedSaved,
      saved: !alreadySaved,
    });
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
