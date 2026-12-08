/**
 * Admin authentication session helpers.
 * Uses sessionStorage so closing the browser/tab automatically logs out the admin.
 */

const SESSION_KEY = 'sirs_admin_session';
const USERNAME_KEY = 'sirs_admin_username';

const safeSessionStorage = {
  get(key: string): string | null {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) return null;
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): boolean {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) return false;
      window.sessionStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
  remove(key: string): boolean {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) return false;
      window.sessionStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },
};

export function setAdminSession(token: string, username: string): void {
  safeSessionStorage.set(SESSION_KEY, token);
  safeSessionStorage.set(USERNAME_KEY, username);
}

export function isAdminAuthenticated(): boolean {
  const token = safeSessionStorage.get(SESSION_KEY);
  return Boolean(token && token.trim().length > 0);
}

export function getAdminUsername(): string {
  return safeSessionStorage.get(USERNAME_KEY) || 'admin';
}

export function clearAdminSession(): void {
  safeSessionStorage.remove(SESSION_KEY);
  safeSessionStorage.remove(USERNAME_KEY);
  try {
    // Also clean up any legacy localStorage session keys
    window.localStorage?.removeItem(SESSION_KEY);
    window.localStorage?.removeItem(USERNAME_KEY);
  } catch {
    // ignore storage errors
  }
}
