import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  testId?: string;
  className?: string;
}

export const SectionCard = ({ title, description, actions, children, testId, className }: SectionCardProps) => (
  <section className={`rounded-lg border bg-card ${className ?? ''}`} data-testid={testId}>
    <header className="flex items-start justify-between gap-3 border-b px-4 py-3 sm:px-5">
      <div>
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions}
    </header>
    <div className="p-4 sm:p-5">{children}</div>
  </section>
);
