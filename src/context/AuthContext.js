import * as SecureStore from 'expo-secure-store';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiDeleteAccount, apiLogin, apiMe, apiRegister, AuthError } from '../api/iskraApi';

const TOKEN_KEY = 'authToken';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const saved = await SecureStore.getItemAsync(TOKEN_KEY);
        if (!saved) return;
        setToken(saved);
        try {
          const { user: me } = await apiMe(saved);
          setUser(me);
        } catch (e) {
          if (e instanceof AuthError) {
            await SecureStore.deleteItemAsync(TOKEN_KEY);
            setToken(null);
            setUser(null);
          }
        }
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const persist = useCallback(async (newToken, newUser) => {
    await SecureStore.setItemAsync(TOKEN_KEY, newToken);
    setToken(newToken);
    setUser(newUser);
  }, []);

  const login = useCallback(async (loginValue, password) => {
    const { token: t, user: u } = await apiLogin(loginValue, password);
    await persist(t, u);
    return u;
  }, [persist]);

  const register = useCallback(async (loginValue, password) => {
    const { token: t, user: u } = await apiRegister(loginValue, password);
    await persist(t, u);
    return u;
  }, [persist]);

  const logout = useCallback(async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const deleteAccount = useCallback(async () => {
    if (!token) return;
    await apiDeleteAccount(token);
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, user, ready, login, register, logout, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}