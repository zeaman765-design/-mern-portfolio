import { useCallback, useEffect, useState } from 'react';
import { ApiClientError, fetchProjects } from '../services/api';
import type { Project } from '../types';

export interface UseProjectsResult {
  projects: Project[];
  source: 'database' | 'fallback' | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [source, setSource] = useState<'database' | 'fallback' | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState<number>(0);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchProjects(controller.signal);
        if (controller.signal.aborted) return;

        setProjects(response.data ?? []);
        setSource(response.source ?? null);
      } catch (err) {
        if (err instanceof ApiClientError && err.isCanceled) {
          return;
        }
        const message =
          err instanceof Error ? err.message : 'Failed to load projects from the server.';
        setProjects([]);
        setSource(null);
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadProjects();

    return () => controller.abort();
  }, [reloadTick]);

  return {
    projects,
    source,
    isLoading,
    error,
    refetch,
  };
}

