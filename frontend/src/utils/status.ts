import type { ImportStatus, VerificationStatus } from '@/types';

interface StatusMeta {
  label: string;
  badgeClass: string;
  dotClass: string;
  barClass: string;
}

export const VERIFICATION_STATUS_META: Record<VerificationStatus, StatusMeta> = {
  verified: {
    label: 'Verified',
    badgeClass: 'bg-green-50 text-green-800 ring-1 ring-inset ring-green-200',
    dotClass: 'bg-green-600',
    barClass: 'bg-green-600',
  },
  pending: {
    label: 'Pending verification',
    badgeClass: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200',
    dotClass: 'bg-amber-500',
    barClass: 'bg-amber-500',
  },
  not_submitted: {
    label: 'Not submitted',
    badgeClass: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
    dotClass: 'bg-slate-400',
    barClass: 'bg-slate-300',
  },
};

export const STATUS_ORDER: VerificationStatus[] = ['pending', 'not_submitted', 'verified'];

export const IMPORT_STATUS_META: Record<ImportStatus, { label: string; badgeClass: string }> = {
  completed: { label: 'Completed', badgeClass: 'bg-green-50 text-green-800 ring-1 ring-inset ring-green-200' },
  partial: { label: 'Partial', badgeClass: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200' },
  failed: { label: 'Failed', badgeClass: 'bg-red-50 text-red-800 ring-1 ring-inset ring-red-200' },
};
