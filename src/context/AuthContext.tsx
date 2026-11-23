import { createContext, useContext, useState, type ReactNode } from 'react';

export type Role = 'client' | 'admin';

interface AuthState {
  role: Role | null;
  login: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);
const KEY = 'cl-demo-role';

const read = (): Role | null => {
  try {
    const v = sessionStorage.getItem(KEY);
    return v === 'client' || v === 'admin' ? v : null;
  } catch {
    return null;
  }
};

/** Mock auth: no credentials, just picks which demo area you can enter. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(read);
  const persist = (r: Role | null) => {
    setRole(r);
    try {
      if (r) sessionStorage.setItem(KEY, r);
      else sessionStorage.removeItem(KEY);
    } catch {
      /* storage unavailable – keep in memory */
    }
  };
  return <AuthContext.Provider value={{ role, login: persist, logout: () => persist(null) }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
