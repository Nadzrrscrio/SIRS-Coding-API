/**
 * Utilities & Exception Handling for Admin Authentication
 * Option 1 (Demo / Internship Presentation on Vercel):
 * - Validates strictly against VITE_SIRS_ADMIN_TOKEN if configured in environment
 * - Falls back to default dev token 'sirs_admin_2026' only when env var is unset
 * - Stores active session in sessionStorage (auto-clears on tab/browser close)
 */

import { AdminLoginFormErrors, AdminLoginFormValues } from '../types/login';
import { setAdminSession } from '../../auth/session';

export class AuthException extends Error {
  code: string;
  constructor(message: string, code = 'AUTH_ERROR') {
    super(message);
    this.name = 'AuthException';
    this.code = code;
  }
}

export class NetworkException extends AuthException {
  constructor(message = 'Koneksi jaringan terputus atau server tidak merespons.') {
    super(message, 'NETWORK_ERROR');
    this.name = 'NetworkException';
  }
}

export class ValidationException extends AuthException {
  errors: AdminLoginFormErrors;
  constructor(errors: AdminLoginFormErrors) {
    super('Validasi input login gagal.', 'VALIDATION_ERROR');
    this.name = 'ValidationException';
    this.errors = errors;
  }
}

export class RateLimitException extends AuthException {
  remainingSeconds: number;
  constructor(remainingSeconds: number) {
    super(
      `Terlalu banyak percobaan gagal. Silakan coba lagi dalam ${remainingSeconds} detik.`,
      'RATE_LIMIT'
    );
    this.name = 'RateLimitException';
    this.remainingSeconds = remainingSeconds;
  }
}

/**
 * Sanitizes input string to prevent malformed or malicious payloads.
 */
export function sanitizeInput(input: unknown): string {
  try {
    if (typeof input !== 'string') {
      return '';
    }
    return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
  } catch (err) {
    console.error('Error during input sanitization:', err);
    return '';
  }
}

/**
 * Validates login form fields with strict type checks and descriptive errors.
 */
export function validateLoginForm(values: AdminLoginFormValues): AdminLoginFormErrors {
  const errors: AdminLoginFormErrors = {};

  try {
    const username = sanitizeInput(values.username);
    const password = typeof values.password === 'string' ? values.password : '';

    if (!username) {
      errors.username = 'Username wajib diisi';
    } else if (username.length < 3) {
      errors.username = 'Username minimal 3 karakter';
    } else if (username.length > 50) {
      errors.username = 'Username maksimal 50 karakter';
    }

    if (!password) {
      errors.password = 'Password wajib diisi';
    } else if (password.length < 6) {
      errors.password = 'Password minimal 6 karakter';
    } else if (password.length > 128) {
      errors.password = 'Password maksimal 128 karakter';
    }
  } catch (err) {
    console.error('Unexpected exception during form validation:', err);
    errors.general = 'Terjadi kesalahan sistem saat memvalidasi formulir.';
  }

  return errors;
}

/**
 * Safe localStorage wrapper (used for "Remember me" username preference).
 */
export const safeStorage = {
  get(key: string): string | null {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return null;
      return window.localStorage.getItem(key);
    } catch (err) {
      console.warn(`LocalStorage read failed for key "${key}":`, err);
      return null;
    }
  },
  set(key: string, value: string): boolean {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return false;
      window.localStorage.setItem(key, value);
      return true;
    } catch (err) {
      console.warn(`LocalStorage write failed for key "${key}":`, err);
      return false;
    }
  },
  remove(key: string): boolean {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return false;
      window.localStorage.removeItem(key);
      return true;
    } catch (err) {
      console.warn(`LocalStorage remove failed for key "${key}":`, err);
      return false;
    }
  },
};

/**
 * Expected token resolution:
 * 1. If VITE_SIRS_ADMIN_TOKEN is configured (Vercel / .env.local), ONLY that exact token is valid.
 * 2. Otherwise (local dev without .env), falls back to 'sirs_admin_2026'.
 */
export function getExpectedAdminTokens(): string[] {
  try {
    const envToken = import.meta.env?.VITE_SIRS_ADMIN_TOKEN;
    if (envToken && typeof envToken === 'string' && envToken.trim().length > 0) {
      return [envToken.trim()];
    }
    return ['sirs_admin_2026'];
  } catch (err) {
    console.warn('Error reading env admin token:', err);
    return ['sirs_admin_2026'];
  }
}

/**
 * Performs admin authentication with strict token verification.
 */
export async function authenticateAdmin(
  values: AdminLoginFormValues
): Promise<{ success: boolean; token: string }> {
  try {
    // 1. Validation check
    const validationErrors = validateLoginForm(values);
    if (Object.keys(validationErrors).length > 0) {
      throw new ValidationException(validationErrors);
    }

    const username = sanitizeInput(values.username).toLowerCase();
    const password = values.password.trim();

    // 2. Simulate brief network latency
    await new Promise((resolve) => setTimeout(resolve, 350));

    // 3. Offline check
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      throw new NetworkException('Koneksi internet tidak tersedia. Periksa jaringan Anda.');
    }

    // 4. Strict username & token verification
    const validTokens = getExpectedAdminTokens();
    const allowedUsers = ['admin', 'administrator', 'manajer', 'sirs'];
    const isValidAdminUser = allowedUsers.includes(username);
    const isValidToken = validTokens.includes(password);

    if (!isValidAdminUser) {
      throw new AuthException(
        'Username tidak terdaftar sebagai Admin atau Manajer SIRS.',
        'INVALID_USER'
      );
    }

    if (!isValidToken) {
      throw new AuthException(
        'Password salah. Gunakan token admin yang telah dikonfigurasi pada environment.',
        'INVALID_TOKEN'
      );
    }

    // 5. Generate session token and persist in sessionStorage
    const sessionToken = `sirs_session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    setAdminSession(sessionToken, username);

    return {
      success: true,
      token: sessionToken,
    };
  } catch (error) {
    if (error instanceof AuthException) {
      throw error;
    }
    console.error('Unhandled exception during authentication:', error);
    throw new AuthException(
      'Terjadi kesalahan tidak terduga saat memproses autentikasi. Silakan coba kembali.',
      'UNKNOWN_ERROR'
    );
  }
}
