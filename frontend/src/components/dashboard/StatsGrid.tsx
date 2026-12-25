import type { StatusSummary } from '@/types';
import { StatCard } from '@/components/common/StatCard';
import { VERIFICATION_STATUS_META } from '@/utils/status';
import { percentOf } from '@/utils/format';

export const StatsGrid = ({ summary }: { summary: StatusSummary }) => (
  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" data-testid="dashboard-stats-grid">
    <StatCard label="Total outlets" value={summary.total} hint="All registered outlets" dotClass="bg-primary" testId="stat-total-outlets" />
    <StatCard
      label="Verified outlets"
      value={summary.verified}
      hint={`${percentOf(summary.verified, summary.total)}% of total`}
      dotClass={VERIFICATION_STATUS_META.verified.dotClass}
      testId="stat-verified-outlets"
    />
    <StatCard
      label="Pending verification"
      value={summary.pending}
      hint="Submitted, awaiting review"
      dotClass={VERIFICATION_STATUS_META.pending.dotClass}
      testId="stat-pending-verification"
    />
    <StatCard
      label="Not submitted"
      value={summary.notSubmitted}
      hint="No field data yet"
      dotClass={VERIFICATION_STATUS_META.not_submitted.dotClass}
      testId="stat-not-submitted"
    />
  </div>
);
