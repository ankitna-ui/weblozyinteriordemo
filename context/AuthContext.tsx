import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Auto login for demo purposes if stored (optional, skipping for pure demo feel to show login page first)
  
  const login = (role: Role) => {
    let mockUser: User = { id: 'u1', name: 'Demo User', email: 'demo@divine.com', role: role, avatar: 'https://picsum.photos/100' };
    
    if (role === 'ADMIN') mockUser.name = 'Administrator';
    if (role === 'PROJECT_MANAGER') mockUser.name = 'Rajesh PM';
    if (role === 'CLIENT') mockUser.name = 'Amit Sharma';

    setUser(mockUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
