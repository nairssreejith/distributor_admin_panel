import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
  testId?: string;
}

export const EmptyState = ({ title, description, icon: Icon = Inbox, action, testId = 'empty-state' }: EmptyStateProps) => (
  <div
    className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-card px-6 py-12 text-center"
    data-testid={testId}
  >
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
      <Icon className="h-5 w-5" />
    </div>
    <p className="text-sm font-semibold text-foreground">{title}</p>
    {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
