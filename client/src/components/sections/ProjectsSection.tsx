import { motion } from 'framer-motion';
import { AlertCircle, FolderOpen, RefreshCw } from 'lucide-react';
import { useProjects } from '../../hooks/useProjects';
import { Button, Card, SectionHeading, SkeletonCard } from '../common';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  const { projects, source, isLoading, error, refetch } = useProjects();
  const isSingleProject = projects.length === 1;

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects Showcase"
          title="Current Development Work"
          description="Real full-stack software loaded from the backend API and currently under active development."
        />

        {isLoading && (
          <div
            className="mx-auto mt-12 max-w-2xl"
            role="status"
            aria-label="Loading projects"
          >
            <SkeletonCard />
            <span className="sr-only">Loading projects...</span>
          </div>
        )}

        {!isLoading && error && (
          <div className="mx-auto mt-12 max-w-xl" role="alert">
            <Card
              variant="glass"
              padding="lg"
              className="flex flex-col items-center text-center border-rose-500/30"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <AlertCircle className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Unable to Load Projects
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {error}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={refetch}
                leftIcon={<RefreshCw className="h-4 w-4" />}
                className="mt-5"
              >
                Try Again
              </Button>
            </Card>
          </div>
        )}

        {!isLoading && !error && projects.length === 0 && (
          <div className="mx-auto mt-12 max-w-xl">
            <Card
              variant="glass"
              padding="lg"
              className="flex flex-col items-center text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <FolderOpen className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                No Projects Available
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                The database currently has no published projects. Seed or add projects to display them here.
              </p>
            </Card>
          </div>
        )}

        {!isLoading && !error && projects.length > 0 && (
          <>
            <div
              className={
                isSingleProject ? 'mx-auto mt-12 max-w-2xl' : 'mt-12 grid gap-8 lg:grid-cols-2'
              }
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>

            {source === 'fallback' && (
              <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
                Showing verified server fallback data while MongoDB Atlas is not connected.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
