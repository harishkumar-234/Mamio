import React, { createContext, useContext, useEffect, useState } from 'react';
import { DemoOrder, ordersService } from '../../services/api';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  defaultAddress: string;
  joinedDate: string;
}

interface AuthContextValue {
  user: DemoUser | null;
  orders: DemoOrder[];
  loginDemo: (email: string, name?: string) => void;
  registerDemo: (payload: { name: string; email: string; phone?: string }) => void;
  logoutDemo: () => void;
  placeDemoOrder: (order: Omit<DemoOrder, 'id' | 'createdAt' | 'status'>) => DemoOrder;
}

const USER_STORAGE_KEY = 'mamio_demo_user_v1';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as DemoUser) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<DemoOrder[]>(() => ordersService.getAll());

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const loginDemo = (email: string, name?: string) => {
    const cleanEmail = email.trim() || 'parent.demo@mamio.example';
    const derivedName =
      name?.trim() ||
      cleanEmail
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (l) => l.toUpperCase());

    setUser({
      id: 'demo-user-01',
      name: derivedName,
      email: cleanEmail,
      phone: '+91 98000 00000 (Demo)',
      defaultAddress: '14 Blossom Lane, Mamio Demo Residency, Bengaluru 560001',
      joinedDate: new Date().toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      }),
    });
  };

  const registerDemo = (payload: { name: string; email: string; phone?: string }) => {
    setUser({
      id: `demo-user-${Date.now()}`,
      name: payload.name.trim() || 'Mamio Family Member',
      email: payload.email.trim(),
      phone: payload.phone?.trim() || '+91 98000 00000 (Demo)',
      defaultAddress: 'Add your preferred address at checkout',
      joinedDate: new Date().toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      }),
    });
  };

  const logoutDemo = () => setUser(null);

  const placeDemoOrder = (order: Omit<DemoOrder, 'id' | 'createdAt' | 'status'>) => {
    const created = ordersService.create(order);
    setOrders(ordersService.getAll());
    return created;
  };

  return (
    <AuthContext.Provider
      value={{ user, orders, loginDemo, registerDemo, logoutDemo, placeDemoOrder }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
