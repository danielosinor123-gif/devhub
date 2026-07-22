import fs from 'fs';
import path from 'path';
import { Project } from './types';

const DATA_DIR = path.join(process.cwd(), '.data');
const STORE_FILE = path.join(DATA_DIR, 'projects.json');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadUploadedProjects(): Project[] {
  try {
    ensureDir();
    if (!fs.existsSync(STORE_FILE)) return [];
    const raw = fs.readFileSync(STORE_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveUploadedProjects(projects: Project[]): void {
  ensureDir();
  fs.writeFileSync(STORE_FILE, JSON.stringify(projects, null, 2), 'utf-8');
}

export function addUploadedProject(project: Project): Project {
  const projects = loadUploadedProjects();
  projects.push(project);
  saveUploadedProjects(projects);
  return project;
}

export function updateUploadedProject(id: string, updates: Partial<Project>): Project | null {
  const projects = loadUploadedProjects();
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return null;
  projects[idx] = { ...projects[idx], ...updates };
  saveUploadedProjects(projects);
  return projects[idx];
}
