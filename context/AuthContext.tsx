import React, { createContext, useContext, useMemo, useState } from 'react';
import { setAuthToken } from '../services/api';

interface AuthContextValue {
  token?: string;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }): JSX.Element => {
  const [token, setToken] = useState<string>();

  const value = useMemo(
    () => ({
      token,
      login: (next: string) => {
        setToken(next);
        setAuthToken(next);
      },
      logout: () => {
        setToken(undefined);
        setAuthToken(undefined);
      }
    }),
    [token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
