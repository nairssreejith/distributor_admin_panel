import { LogOut, Menu, Settings } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/hooks/useAuth';
import { APP_CONFIG } from '@/utils/appConfig';
import { getInitials } from '@/utils/format';
import { findNavItem } from './navItems';

interface HeaderProps {
  onOpenMobileNav: () => void;
}

export const Header = ({ onOpenMobileNav }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const current = findNavItem(location.pathname);
  const { user, admin, logout } = useAuth();
  const email = user?.email ?? admin?.email ?? '';
  const displayName = admin?.displayName || 'Administrator';

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch {
      toast.error('Unable to log out. Please try again.');
    }
  };

  return (
    <header className="safe-top sticky top-0 z-20 border-b bg-white" data-testid="top-header">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <Button variant="ghost" size="icon" className="h-10 w-10 lg:hidden" onClick={onOpenMobileNav} aria-label="Open navigation" data-testid="mobile-nav-open-button">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="min-w-0 flex-1">
          <p className="hidden text-xs text-muted-foreground sm:block" data-testid="header-breadcrumb">
            Admin / {current?.label ?? 'Overview'}
          </p>
          <p className="truncate text-sm font-semibold text-foreground sm:text-base">{current?.label ?? 'Overview'}</p>
        </div>
        <span className="hidden items-center rounded-full border bg-slate-50 px-3 py-1 text-xs font-medium text-muted-foreground md:inline-flex" data-testid="header-agency-badge">
          {APP_CONFIG.agencyName} Distribution · {APP_CONFIG.country}
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="Open account menu"
              data-testid="header-user-menu-button"
            >
              {getInitials(admin?.displayName || email || 'Admin')}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <p className="text-sm font-semibold" data-testid="header-user-name">{displayName}</p>
              <p className="truncate text-xs text-muted-foreground" data-testid="header-user-email">{email}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/admin/settings" data-testid="header-settings-link">
                <Settings className="mr-2 h-4 w-4" /> Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={handleLogout} className="text-red-700 focus:text-red-700" data-testid="header-logout-button">
              <LogOut className="mr-2 h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
