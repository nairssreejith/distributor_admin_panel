import type { LucideIcon } from 'lucide-react';
import { FileSpreadsheet, History, LayoutDashboard, Settings, ShieldCheck, Store } from 'lucide-react';

export interface NavItem {
  label: string;
  shortLabel: string;
  path: string;
  icon: LucideIcon;
  inBottomNav: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', shortLabel: 'Home', path: '/admin/dashboard', icon: LayoutDashboard, inBottomNav: true },
  { label: 'Shop directory', shortLabel: 'Shops', path: '/admin/shops', icon: Store, inBottomNav: true },
  { label: 'Verification', shortLabel: 'Verify', path: '/admin/verification', icon: ShieldCheck, inBottomNav: true },
  { label: 'Excel import', shortLabel: 'Import', path: '/admin/import', icon: FileSpreadsheet, inBottomNav: true },
  { label: 'Import history', shortLabel: 'History', path: '/admin/import-history', icon: History, inBottomNav: false },
  { label: 'Settings', shortLabel: 'Settings', path: '/admin/settings', icon: Settings, inBottomNav: true },
];

export const findNavItem = (pathname: string): NavItem | undefined =>
  NAV_ITEMS.find((item) => pathname.startsWith(item.path));
