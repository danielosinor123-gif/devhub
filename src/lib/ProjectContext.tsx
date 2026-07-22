'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { Project } from '@/lib/types';
import { fetchProjects, createProject as apiCreateProject } from '@/lib/api';

interface ProjectContextValue {
  projects: Project[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  addProject: (data: Partial<Project>) => Promise<Project>;
}

const ProjectContext = createContext<ProjectContextValue | null>(null);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProjects();
      setProjects(data);
    } catch (err) {
      setError('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const addProject = useCallback(async (data: Partial<Project>): Promise<Project> => {
    const created = await apiCreateProject(data);
    setProjects(prev => [...prev, created]);
    return created;
  }, []);

  return (
    <ProjectContext.Provider value={{ projects, loading, error, refetch, addProject }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjects(): ProjectContextValue {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProjects must be used within a ProjectProvider');
  return ctx;
}
