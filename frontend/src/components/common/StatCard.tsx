import { cn } from '@/lib/utils';
import { formatNumber } from '@/utils/format';

interface StatCardProps {
  label: string;
  value: number;
  hint?: string;
  dotClass?: string;
  active?: boolean;
  onClick?: () => void;
  testId: string;
}

export const StatCard = ({ label, value, hint, dotClass, active, onClick, testId }: StatCardProps) => {
  const Component = onClick ? 'button' : 'div';
  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-testid={testId}
      aria-pressed={onClick ? active : undefined}
      className={cn(
        'flex w-full flex-col gap-1 rounded-lg border bg-card p-4 text-left transition-colors duration-150',
        onClick && 'hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active && 'border-primary bg-accent hover:bg-accent',
      )}
    >
      <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        {dotClass && <span className={cn('h-2 w-2 rounded-full', dotClass)} />}
        {label}
      </span>
      <span className="tabular text-[26px] font-semibold leading-tight text-foreground" data-testid={`${testId}-value`}>
        {formatNumber(value)}
      </span>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </Component>
  );
};
