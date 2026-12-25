import type { VerificationStatus } from '@/types';
import { VERIFICATION_STATUS_META } from '@/utils/status';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: VerificationStatus;
  testId?: string;
}

export const StatusBadge = ({ status, testId }: StatusBadgeProps) => {
  const meta = VERIFICATION_STATUS_META[status];
  return (
    <span
      data-testid={testId}
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium',
        meta.badgeClass,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)} />
      {meta.label}
    </span>
  );
};
