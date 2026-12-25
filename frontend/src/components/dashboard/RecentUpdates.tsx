import type { LucideIcon } from 'lucide-react';
import { CheckCircle2, FileUp, PencilLine, Send } from 'lucide-react';
import type { ActivityAction, OutletActivity } from '@/types';
import { SectionCard } from '@/components/common/SectionCard';
import { EmptyState } from '@/components/common/EmptyState';
import { formatRelativeTime } from '@/utils/format';

const ACTION_META: Record<ActivityAction, { label: string; icon: LucideIcon; className: string }> = {
  verified: { label: 'Verified by', icon: CheckCircle2, className: 'bg-green-50 text-green-700' },
  submitted: { label: 'Submitted by', icon: Send, className: 'bg-amber-50 text-amber-700' },
  updated: { label: 'Updated by', icon: PencilLine, className: 'bg-slate-100 text-slate-600' },
  imported: { label: 'Imported by', icon: FileUp, className: 'bg-blue-50 text-blue-700' },
};

export const RecentUpdates = ({ items }: { items: OutletActivity[] }) => (
  <SectionCard title="Recent outlet updates" description="Latest changes across all routes" testId="recent-updates">
    {items.length === 0 ? (
      <EmptyState title="No updates yet" description="Outlet changes will appear here." />
    ) : (
      <ul className="-my-2 divide-y">
        {items.map((item) => {
          const meta = ACTION_META[item.action];
          return (
            <li key={item.id} className="flex items-start gap-3 py-3" data-testid={`recent-update-${item.id}`}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${meta.className}`}>
                <meta.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{item.outletName}</p>
                <p className="text-xs text-muted-foreground">
                  <span className="tabular">{item.outletCode}</span> · {meta.label} {item.actor}
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground">{formatRelativeTime(item.timestamp)}</span>
            </li>
          );
        })}
      </ul>
    )}
  </SectionCard>
);
