import { ExternalLink, FolderGit2, Github } from 'lucide-react';
import type { Project, ProjectStatus } from '../../types';
import { Badge, Card, type BadgeVariant } from '../common';

export interface ProjectCardProps {
  project: Project;
}

const statusVariantMap: Record<ProjectStatus, BadgeVariant> = {
  'In Progress': 'warning',
  Completed: 'success',
  Planned: 'info',
};

export function ProjectCard({ project }: ProjectCardProps) {
  const statusVariant = statusVariantMap[project.status] ?? 'default';

  return (
    <Card
      variant="glass"
      padding="none"
      interactive
      className="flex h-full flex-col overflow-hidden"
    >
      {/* Visual Header / Image */}
      <div className="relative h-48 w-full overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-indigo-600/20 via-purple-600/15 to-slate-900/10 dark:border-slate-800/80 dark:from-indigo-600/25 dark:via-purple-700/20 dark:to-slate-900">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
              <FolderGit2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Active Full-Stack Build
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3">
          <Badge variant={statusVariant} size="sm" dot>
            {project.status}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            {project.title}
          </h3>
          {project.isFeatured && (
            <Badge variant="primary" size="sm">
              Featured
            </Badge>
          )}
        </div>

        <p className="mt-2 text-sm font-medium text-indigo-700 dark:text-indigo-300">
          {project.summary}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="default" size="sm">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Verified Action Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Profile</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-white shadow-sm transition-all hover:brightness-110"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

