import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';
import { authService } from '../services/authService';
import { dataService, subscribeToData } from '../services/dataService';
import { auth, isFirebaseLive } from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isAdmin: boolean;
  isLoggedIn: boolean;
  isBlocked: boolean;
  login: (email: string, pass: string) => Promise<UserProfile>;
  loginWithGoogle: () => Promise<UserProfile>;
  register: (email: string, pass: string, name: string) => Promise<UserProfile>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<UserProfile>;
  refreshProfile: () => Promise<void>;
  switchDemoAccount: (target: 'admin' | 'user' | 'guest') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const CURRENT_USER_STORAGE_KEY = 'amir_hamza_current_user_uid';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load initial profile
  useEffect(() => {
    let unsubscribeFirebase: (() => void) | undefined;

    const initAuth = async () => {
      try {
        if (isFirebaseLive && auth) {
          unsubscribeFirebase = onAuthStateChanged(auth, async fbUser => {
            if (fbUser) {
              const profile = await dataService.getUser(fbUser.uid);
              if (profile) {
                setUser(profile);
                localStorage.setItem(CURRENT_USER_STORAGE_KEY, profile.uid);
              }
            } else {
              setUser(null);
              localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
            }
            setIsLoading(false);
          });
        } else {
          // Local persistent session
          const savedUid = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
          if (savedUid) {
            const profile = await dataService.getUser(savedUid);
            if (profile) {
              setUser(profile);
            } else {
              // Default to admin Amir Hamza on first launch so all 18 control tabs are immediately testable
              const defaultAdmin = await dataService.getUser('admin-amir-hamza');
              if (defaultAdmin) {
                setUser(defaultAdmin);
                localStorage.setItem(CURRENT_USER_STORAGE_KEY, defaultAdmin.uid);
              }
            }
          } else {
            // First time demo: auto-assign admin Amir Hamza
            const defaultAdmin = await dataService.getUser('admin-amir-hamza');
            if (defaultAdmin) {
              setUser(defaultAdmin);
              localStorage.setItem(CURRENT_USER_STORAGE_KEY, defaultAdmin.uid);
            }
          }
          setIsLoading(false);
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
        setIsLoading(false);
      }
    };

    initAuth();

    // Listen to user updates (e.g. if admin blocks or edits this user)
    const unsubData = subscribeToData('users', async () => {
      if (user?.uid) {
        const refreshed = await dataService.getUser(user.uid);
        if (refreshed) {
          setUser(refreshed);
        }
      }
    });

    return () => {
      if (unsubscribeFirebase) unsubscribeFirebase();
      unsubData();
    };
  }, []);

  const login = async (email: string, pass: string): Promise<UserProfile> => {
    setIsLoading(true);
    try {
      const profile = await authService.loginWithEmail(email, pass);
      setUser(profile);
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, profile.uid);
      return profile;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<UserProfile> => {
    setIsLoading(true);
    try {
      const profile = await authService.loginWithGoogle();
      setUser(profile);
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, profile.uid);
      return profile;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, pass: string, name: string): Promise<UserProfile> => {
    setIsLoading(true);
    try {
      const profile = await authService.registerWithEmail(email, pass, name);
      setUser(profile);
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, profile.uid);
      return profile;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    await authService.logout();
    setUser(null);
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
  };

  const updateProfile = async (updates: Partial<UserProfile>): Promise<UserProfile> => {
    if (!user) throw new Error('No active user session');
    const updated = await dataService.saveUserProfile({ ...user, ...updates, uid: user.uid });
    setUser(updated);
    return updated;
  };

  const refreshProfile = async (): Promise<void> => {
    if (user?.uid) {
      const refreshed = await dataService.getUser(user.uid);
      if (refreshed) setUser(refreshed);
    }
  };

  const switchDemoAccount = async (target: 'admin' | 'user' | 'guest') => {
    setIsLoading(true);
    try {
      if (target === 'guest') {
        await logout();
      } else if (target === 'admin') {
        const admin = await dataService.getUser('admin-amir-hamza');
        if (admin) {
          setUser(admin);
          localStorage.setItem(CURRENT_USER_STORAGE_KEY, admin.uid);
        }
      } else if (target === 'user') {
        const normalUser = await dataService.getUser('user-sarah-rahman');
        if (normalUser) {
          setUser(normalUser);
          localStorage.setItem(CURRENT_USER_STORAGE_KEY, normalUser.uid);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isAdmin = user?.role === 'admin' && user?.status === 'active';
  const isBlocked = user?.status === 'suspended';
  const isLoggedIn = Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAdmin,
        isLoggedIn,
        isBlocked,
        login,
        loginWithGoogle,
        register,
        logout,
        updateProfile,
        refreshProfile,
        switchDemoAccount
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
