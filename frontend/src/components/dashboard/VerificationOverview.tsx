import { Link } from 'react-router-dom';
import type { StatusSummary, VerificationStatus } from '@/types';
import { SectionCard } from '@/components/common/SectionCard';
import { VERIFICATION_STATUS_META } from '@/utils/status';
import { formatNumber, percentOf } from '@/utils/format';

const ROWS: { status: VerificationStatus; key: keyof StatusSummary }[] = [
  { status: 'verified', key: 'verified' },
  { status: 'pending', key: 'pending' },
  { status: 'not_submitted', key: 'notSubmitted' },
];

export const VerificationOverview = ({ summary }: { summary: StatusSummary }) => (
  <SectionCard
    title="Verification overview"
    description="Share of outlets by status"
    testId="verification-overview"
    actions={
      <Link to="/admin/verification" className="text-sm font-medium text-primary hover:underline" data-testid="verification-overview-link">
        Open queue
      </Link>
    }
  >
    <div className="flex items-baseline gap-2">
      <span className="tabular text-3xl font-semibold" data-testid="verification-overview-percent">
        {percentOf(summary.verified, summary.total)}%
      </span>
      <span className="text-sm text-muted-foreground">verified</span>
    </div>
    <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label="Verification distribution">
      {ROWS.map(({ status, key }) => (
        <div key={status} className={VERIFICATION_STATUS_META[status].barClass} style={{ width: `${percentOf(summary[key], summary.total)}%` }} />
      ))}
    </div>
    <ul className="mt-5 space-y-3">
      {ROWS.map(({ status, key }) => (
        <li key={status} className="flex items-center justify-between text-sm" data-testid={`verification-overview-${status}`}>
          <span className="flex items-center gap-2 text-muted-foreground">
            <span className={`h-2 w-2 rounded-full ${VERIFICATION_STATUS_META[status].dotClass}`} />
            {VERIFICATION_STATUS_META[status].label}
          </span>
          <span className="tabular font-medium text-foreground">
            {formatNumber(summary[key])} <span className="text-muted-foreground">· {percentOf(summary[key], summary.total)}%</span>
          </span>
        </li>
      ))}
    </ul>
  </SectionCard>
);
