import { Skeleton } from '@/components/ui/skeleton';

interface LoadingStateProps {
  rows?: number;
  label?: string;
}

export const LoadingState = ({ rows = 5, label = 'Loading' }: LoadingStateProps) => (
  <div className="space-y-3 rounded-lg border bg-card p-4" data-testid="loading-state" aria-busy="true" aria-label={label}>
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 shrink-0 rounded-md" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
    ))}
  </div>
);

export const PageLoader = () => (
  <div className="flex min-h-[40vh] items-center justify-center" data-testid="page-loader">
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  </div>
);
