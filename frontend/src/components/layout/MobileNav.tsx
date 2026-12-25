import { NavLink } from 'react-router-dom';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { BrandMark } from '@/components/common/BrandMark';
import { APP_CONFIG } from '@/utils/appConfig';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from './navItems';
import { NavLinks } from './NavLinks';

interface MobileNavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MobileNavDrawer = ({ open, onOpenChange }: MobileNavDrawerProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent side="left" className="w-72 p-0" data-testid="mobile-nav-drawer">
      <SheetHeader className="safe-top flex flex-row items-center gap-3 space-y-0 border-b px-4 py-4 text-left">
        <BrandMark />
        <div>
          <SheetTitle className="text-sm">{APP_CONFIG.agencyName} Distribution</SheetTitle>
          <SheetDescription className="text-xs">Outlet management</SheetDescription>
        </div>
      </SheetHeader>
      <div className="p-3">
        <NavLinks onNavigate={() => onOpenChange(false)} testIdPrefix="drawer-link" />
      </div>
    </SheetContent>
  </Sheet>
);

export const MobileBottomNav = () => (
  <nav
    className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t bg-white lg:hidden"
    aria-label="Quick navigation"
    data-testid="mobile-bottom-nav"
  >
    <div className="grid grid-cols-5">
      {NAV_ITEMS.filter((item) => item.inBottomNav).map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          data-testid={`bottom-nav-${item.path.split('/').pop()}`}
          className={({ isActive }) =>
            cn(
              'flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors duration-150',
              isActive ? 'text-primary' : 'text-muted-foreground',
            )
          }
        >
          <item.icon className="h-5 w-5" />
          {item.shortLabel}
        </NavLink>
      ))}
    </div>
  </nav>
);
