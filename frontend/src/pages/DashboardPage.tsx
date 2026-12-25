import { FileUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/common/PageHeader';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';
import { StatsGrid } from '@/components/dashboard/StatsGrid';
import { VerificationOverview } from '@/components/dashboard/VerificationOverview';
import { RecentUpdates } from '@/components/dashboard/RecentUpdates';
import { RecentImports } from '@/components/dashboard/RecentImports';
import { useAsync } from '@/hooks/useAsync';
import { outletService } from '@/services/outletService';
import { importService } from '@/services/importService';
import { summarizeStatuses } from '@/utils/outletFilters';

const loadDashboard = async () => {
  const [outlets, activity, imports] = await Promise.all([
    outletService.getOutlets(),
    outletService.getRecentActivity(6),
    importService.getImportHistory(),
  ]);
  return { summary: summarizeStatuses(outlets), activity, imports: imports.slice(0, 4) };
};

export default function DashboardPage() {
  const { data, loading, error, reload } = useAsync(loadDashboard);

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      <PageHeader
        title="Dashboard"
        description="Outlet coverage and verification at a glance"
        actions={
          <Button asChild className="h-10" data-testid="dashboard-import-button">
            <Link to="/admin/import"><FileUp className="mr-2 h-4 w-4" /> Import outlets</Link>
          </Button>
        }
      />
      {loading && <LoadingState rows={6} />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {data && (
        <>
          <StatsGrid summary={data.summary} />
          <div className="grid gap-4 lg:grid-cols-3">
            <VerificationOverview summary={data.summary} />
            <div className="lg:col-span-2"><RecentUpdates items={data.activity} /></div>
          </div>
          <RecentImports items={data.imports} />
        </>
      )}
    </div>
  );
}
