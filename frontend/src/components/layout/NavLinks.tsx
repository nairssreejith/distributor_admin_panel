import { NavLink } from 'react-router-dom';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { NAV_ITEMS, type NavItem } from './navItems';

interface NavLinksProps {
  collapsed?: boolean;
  onNavigate?: () => void;
  testIdPrefix: string;
}

const NavEntry = ({ item, collapsed, onNavigate, testIdPrefix }: { item: NavItem } & NavLinksProps) => {
  const link = (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      data-testid={`${testIdPrefix}-${item.path.split('/').pop()}`}
      className={({ isActive }) =>
        cn(
          'flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-150',
          collapsed && 'justify-center px-0',
          isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-slate-100 hover:text-foreground',
        )
      }
    >
      <item.icon className="h-[18px] w-[18px] shrink-0" />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </NavLink>
  );
  if (!collapsed) return link;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{item.label}</TooltipContent>
    </Tooltip>
  );
};

export const NavLinks = (props: NavLinksProps) => (
  <nav className="flex flex-col gap-1" aria-label="Main navigation">
    {NAV_ITEMS.map((item) => (
      <NavEntry key={item.path} item={item} {...props} />
    ))}
  </nav>
);
