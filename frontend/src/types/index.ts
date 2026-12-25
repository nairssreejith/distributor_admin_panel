export type VerificationStatus = 'verified' | 'pending' | 'not_submitted';

export interface Outlet {
  id: string;
  outletCode: string;
  outletName: string;
  customerHierarchy: string;
  channelName: string;
  subChannelName: string;
  salesmanName: string;
  routeName: string;
  ownerName: string;
  ownerPhone: string;
  photoUrl: string | null;
  status: VerificationStatus;
  emirate: string;
  lastUpdated: string;
  submittedAt: string | null;
  verifiedAt: string | null;
  verifiedBy: string | null;
}

export type ImportStatus = 'completed' | 'partial' | 'failed';

export interface ImportRecord {
  id: string;
  fileName: string;
  importedAt: string;
  importedBy: string;
  totalRecords: number;
  inserted: number;
  updated: number;
  skipped: number;
  failed: number;
  status: ImportStatus;
}

export type ActivityAction = 'submitted' | 'verified' | 'updated' | 'imported';

export interface OutletActivity {
  id: string;
  outletCode: string;
  outletName: string;
  action: ActivityAction;
  actor: string;
  timestamp: string;
}

export interface StatusSummary {
  total: number;
  verified: number;
  pending: number;
  notSubmitted: number;
}

export interface AgencyInfo {
  agencyName: string;
  legalName: string;
  tradeLicense: string;
  email: string;
  phone: string;
  address: string;
  emirate: string;
}

export interface AdminProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  isActive: boolean;
}

export type SortDirection = 'asc' | 'desc';
export type OutletSortKey = 'outletCode' | 'outletName' | 'salesmanName' | 'routeName' | 'status' | 'lastUpdated';

export interface SortState {
  key: OutletSortKey;
  direction: SortDirection;
}

export interface OutletFilters {
  search: string;
  status: VerificationStatus | 'all';
  channel: string;
  route: string;
  salesman: string;
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface OutletFilterOptions {
  channels: FilterOption[];
  routes: FilterOption[];
  salesmen: FilterOption[];
}

export interface FileValidationResult {
  valid: boolean;
  error: string | null;
}
