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

    const liked = user.likedProjects ?? [];
    const alreadyLiked = liked.includes(projectId);
    const updatedLiked = alreadyLiked
      ? liked.filter(id => id !== projectId)
      : [...liked, projectId];

    const updatedUser = updateUser(payload.userId, { likedProjects: updatedLiked });

    const allProjects = [...rawProjects, ...loadUploadedProjects()];
    const project = allProjects.find(p => p.id === projectId);
    if (project) {
      const isUploaded = loadUploadedProjects().some(p => p.id === projectId);
      if (isUploaded) {
        updateUploadedProject(projectId, {
          stars: Math.max(0, (project.stars ?? 0) + (alreadyLiked ? -1 : 1)),
        });
      }
    }

    return NextResponse.json({
      likedProjects: updatedUser?.likedProjects ?? updatedLiked,
      liked: !alreadyLiked,
    });
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
