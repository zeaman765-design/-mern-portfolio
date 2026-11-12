import { Card } from './Card';

export function SkeletonCard() {
  return (
    <Card variant="glass" padding="none" className="overflow-hidden" aria-hidden="true">
      <div className="h-48 w-full animate-pulse bg-slate-200 dark:bg-slate-800/80" />
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="h-6 w-2/3 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-6 w-20 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-6 w-18 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </Card>
  );
}

