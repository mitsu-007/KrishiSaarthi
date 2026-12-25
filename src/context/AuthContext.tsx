import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProfile } from '../types';
import { logout as apiLogout } from '../services/authApi';

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  loginUser: (mobileNumber: string) => void;
  logoutUser: () => Promise<void>;
  pendingMobile: string;
  setPendingMobile: (mobile: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'krishisaarthi_user_auth';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore parse errors
    }
    return null;
  });

  const [pendingMobile, setPendingMobile] = useState<string>('');

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const loginUser = (mobileNumber: string) => {
    const formatted = mobileNumber.startsWith('+91') ? mobileNumber : `+91${mobileNumber}`;
    const newUser: UserProfile = {
      mobileNumber: formatted,
      isLoggedIn: true
    };
    setUser(newUser);
    setPendingMobile('');
  };

  const logoutUser = async () => {
    try {
      await apiLogout();
    } catch {
      // Continue cleanup even if network fails
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user?.isLoggedIn,
        loginUser,
        logoutUser,
        pendingMobile,
        setPendingMobile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
