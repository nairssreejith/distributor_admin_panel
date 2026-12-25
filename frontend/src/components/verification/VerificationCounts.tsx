import type { StatusSummary, VerificationStatus } from '@/types';
import { StatCard } from '@/components/common/StatCard';
import { VERIFICATION_STATUS_META } from '@/utils/status';

interface VerificationCountsProps {
  summary: StatusSummary;
  active: VerificationStatus | 'all';
  onSelect: (status: VerificationStatus | 'all') => void;
}

export const VerificationCounts = ({ summary, active, onSelect }: VerificationCountsProps) => {
  const cards: { status: VerificationStatus; value: number }[] = [
    { status: 'pending', value: summary.pending },
    { status: 'verified', value: summary.verified },
    { status: 'not_submitted', value: summary.notSubmitted },
  ];
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4" data-testid="verification-counts">
      {cards.map(({ status, value }) => (
        <StatCard
          key={status}
          label={VERIFICATION_STATUS_META[status].label}
          value={value}
          dotClass={VERIFICATION_STATUS_META[status].dotClass}
          active={active === status}
          onClick={() => onSelect(active === status ? 'all' : status)}
          testId={`verification-count-${status}`}
        />
      ))}
    </div>
  );
};
