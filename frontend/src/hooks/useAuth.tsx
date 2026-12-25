import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import type { AdminDocument } from '@/types/firestore';
import { authService } from '@/services/authService';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthState {
  status: AuthStatus;
  user: User | null;
  admin: AdminDocument | null;
}

interface AuthContextValue extends AuthState {
  accessError: string | null;
  clearAccessError: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({ status: 'loading', user: null, admin: null });
  const [accessError, setAccessError] = useState<string | null>(null);
  const latestCheck = useRef(0);

  useEffect(() => {
    return authService.onAuthChange(async (user) => {
      const check = ++latestCheck.current;
      if (!user) {
        setState({ status: 'unauthenticated', user: null, admin: null });
        return;
      }
      setState((prev) => ({ ...prev, status: 'loading' }));
      try {
        const session = await authService.resolveAdminSession(user);
        if (check !== latestCheck.current) return;
        setAccessError(null);
        setState({ status: 'authenticated', user: session.user, admin: session.admin });
      } catch (error) {
        if (check !== latestCheck.current) return;
        setAccessError((error as Error).message);
        setState({ status: 'unauthenticated', user: null, admin: null });
      }
    });
  }, []);

  const clearAccessError = useCallback(() => setAccessError(null), []);
  const logout = useCallback(() => authService.logout(), []);

  const value = useMemo(
    () => ({ ...state, accessError, clearAccessError, logout }),
    [state, accessError, clearAccessError, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
