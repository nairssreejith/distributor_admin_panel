import { simulateLatency } from './delay';

const SESSION_KEY = 'outlet_admin_session';

// PLACEHOLDER: any valid email/password opens the panel. Replace with Firebase Auth later.
export const authService = {
  async login(email: string, _password: string): Promise<void> {
    await simulateLatency(700);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email: email.trim().toLowerCase() }));
  },

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
  },

  isAuthenticated(): boolean {
    return sessionStorage.getItem(SESSION_KEY) !== null;
  },

  getSessionEmail(): string {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return '';
    try {
      return (JSON.parse(raw) as { email?: string }).email ?? '';
    } catch {
      return '';
    }
  },
};
