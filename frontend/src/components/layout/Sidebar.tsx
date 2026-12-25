import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { BrandMark } from '@/components/common/BrandMark';
import { APP_CONFIG } from '@/utils/appConfig';
import { cn } from '@/lib/utils';
import { NavLinks } from './NavLinks';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar = ({ collapsed, onToggle }: SidebarProps) => (
  <aside
    data-testid="desktop-sidebar"
    className={cn(
      'fixed inset-y-0 left-0 z-30 hidden flex-col border-r bg-white transition-[width] duration-200 lg:flex',
      collapsed ? 'w-[68px]' : 'w-60',
    )}
  >
    <div className={cn('flex h-16 items-center gap-3 border-b', collapsed ? 'justify-center px-2' : 'px-4')}>
      <BrandMark />
      {!collapsed && (
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{APP_CONFIG.agencyName} Distribution</p>
          <p className="truncate text-xs text-muted-foreground">Outlet management</p>
        </div>
      )}
    </div>
    <div className={cn('flex-1 overflow-y-auto py-4', collapsed ? 'px-2' : 'px-3')}>
      <NavLinks collapsed={collapsed} testIdPrefix="sidebar-link" />
    </div>
    <div className={cn('border-t py-3', collapsed ? 'px-2' : 'px-3')}>
      <button
        type="button"
        onClick={onToggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        data-testid="sidebar-collapse-toggle"
        className={cn(
          'flex h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-slate-100 hover:text-foreground',
          collapsed && 'justify-center px-0',
        )}
      >
        {collapsed ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <PanelLeftClose className="h-[18px] w-[18px]" />}
        {!collapsed && 'Collapse'}
      </button>
    </div>
  </aside>
);
