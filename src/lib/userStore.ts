import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), '.data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

export interface StoredUser {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  avatar: string;
  bio: string;
  createdAt: string;
  likedProjects: string[];
  savedProjects: string[];
}

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadUsers(): StoredUser[] {
  try {
    ensureDir();
    if (!fs.existsSync(USERS_FILE)) return [];
    const raw = fs.readFileSync(USERS_FILE, 'utf-8');
    const users: StoredUser[] = JSON.parse(raw);
    return users.map(u => ({
      ...u,
      likedProjects: u.likedProjects ?? [],
      savedProjects: u.savedProjects ?? [],
    }));
  } catch {
    return [];
  }
}

export function saveUsers(users: StoredUser[]): void {
  ensureDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return loadUsers().find(u => u.email === email);
}

export function findUserById(id: string): StoredUser | undefined {
  return loadUsers().find(u => u.id === id);
}

export function addUser(user: StoredUser): StoredUser {
  const users = loadUsers();
  users.push(user);
  saveUsers(users);
  return user;
}

export function updateUser(id: string, updates: Partial<Pick<StoredUser, 'name' | 'avatar' | 'bio' | 'likedProjects' | 'savedProjects'>>): StoredUser | null {
  const users = loadUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...updates };
  saveUsers(users);
  return users[idx];
}
