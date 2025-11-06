
'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';
import { DecodedUser, AuthState } from '../types/user';

interface AuthContextType {
  auth: AuthState;
  login: (data: { token: string }) => void;
  logout: () => void;
}
const initialAuthState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
};
const AuthContext = createContext<AuthContextType>({
  auth: initialAuthState,
  login: () => {},
  logout: () => {},
});

function parseJwt(token: string): DecodedUser {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) throw new Error('Invalid token');
    
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload);

    return {
      id: payload.nameid ? parseInt(payload.nameid, 10) : 0,
      username: payload.unique_name || '',
      role: payload.role || '',
    };
  } catch (e) {
    console.error('JWT decode failed', e);
    return { id: 0, username: '', role: '' };
  }
}
export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>(initialAuthState);
  useEffect(() => {
    const token = typeof window !== 'undefined' 
      ? localStorage.getItem('authToken') 
      : null;

    if (token) {
      try {
        const user = parseJwt(token);
        setAuth({ user, token, isAuthenticated: true });
      } catch (e) {
        localStorage.removeItem('authToken');
      }
    }
  }, []);
  const login = ({ token }: { token: string }) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
    const user = parseJwt(token);
    setAuth({ user, token, isAuthenticated: true });
  };
  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
    setAuth(initialAuthState);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);