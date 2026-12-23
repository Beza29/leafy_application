import { createContext, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';
import { loadProfile, saveProfile } from '../services/profileService';
import { withProfile } from '../utils/profile';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Adds the saved profile (edited name) to the account data.
  const withSavedProfile = async (account) => {
    if (!account) return null;
    return withProfile(account, await loadProfile(account.id));
  };

  useEffect(() => {
    authService
      .restoreSession()
      .then(withSavedProfile)
      .then(setUser)
      .finally(() => setLoading(false));
  }, []);

  async function register(data) {
    const account = await authService.register(data);
    setUser(await withSavedProfile(account));
  }

  async function login(data) {
    const account = await authService.login(data);
    setUser(await withSavedProfile(account));
  }

  async function logout() {
    await authService.logout();
    setUser(null);
  }

  async function updateProfile(changes) {
    const saved = await saveProfile(user.id, changes);
    setUser((current) => withProfile(current, saved));
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
