import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type AuthUser = {
  sub: string;
  email: string;
  role: string;
  tenantId: string;
};

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  setAuth: (token: string) => void;
  logout: () => void;
};

function parseJwt(token: string): AuthUser | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((char) => '%' + ('00' + char.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );

    return JSON.parse(json);
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token: string) => {
        const user = parseJwt(token);
        set({ token, user });
      },
      logout: () => {
        set({ token: null, user: null });
      },
    }),
    {
      name: 'orderly-auth',
    },
  ),
);
