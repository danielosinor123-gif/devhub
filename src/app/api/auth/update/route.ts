import { NextResponse } from 'next/server';
import { getAuthToken, verifyToken } from '@/lib/auth';
import { findUserById, updateUser } from '@/lib/userStore';

export async function PATCH(request: Request) {
  try {
    const token = await getAuthToken();
    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const user = findUserById(payload.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { name, avatar, bio } = await request.json();
    const updates: Record<string, string> = {};
    if (typeof name === 'string' && name.trim()) updates.name = name.trim();
    if (typeof avatar === 'string') updates.avatar = avatar;
    if (typeof bio === 'string') updates.bio = bio;

    const updated = updateUser(payload.userId, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Update failed' }, { status: 500 });
    }

    return NextResponse.json({
      user: { id: updated.id, email: updated.email, name: updated.name, avatar: updated.avatar, bio: updated.bio, likedProjects: updated.likedProjects, savedProjects: updated.savedProjects },
    });
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
