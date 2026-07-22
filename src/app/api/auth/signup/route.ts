import { NextResponse } from 'next/server';
import { hashPassword, signToken, setAuthCookie } from '@/lib/auth';
import { findUserByEmail, addUser } from '@/lib/userStore';

export async function POST(request: Request) {
  try {
    const { email, name, password } = await request.json();

    if (!email || !name || !password) {
      return NextResponse.json({ error: 'Email, name, and password are required' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    if (findUserByEmail(email)) {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);

    const user = addUser({
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      email,
      name,
      passwordHash,
      avatar: `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(email)}`,
      bio: '',
      createdAt: new Date().toISOString(),
      likedProjects: [],
      savedProjects: [],
    });

    const token = signToken({ userId: user.id, email: user.email });
    await setAuthCookie(token);

    return NextResponse.json({
      user: { id: user.id, email: user.email, name: user.name, avatar: user.avatar, bio: user.bio, likedProjects: user.likedProjects, savedProjects: user.savedProjects },
    });
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
