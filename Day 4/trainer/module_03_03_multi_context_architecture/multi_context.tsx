/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 03: Production Multi-Context Architecture: Auth & Notification
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { createContext, useContext, useState } from 'react';

// [Step 3]: Interface 'AuthState' - A strict contract declaring the required data fields and types.
export interface AuthState {
  user: string | null;
  role: 'student' | 'faculty' | 'admin' | null;
  login: (name: string, role: AuthState['role']) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

// [Step 12]: Declares React Functional Component 'AuthProvider' with typed props.
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // [Step 13]: useState() creates state variable 'user'. When changed, React automatically re-renders the UI.
  const [user, setUser] = useState<string | null>('Student Demo');
  // [Step 14]: useState() creates state variable 'role'. When changed, React automatically re-renders the UI.
  const [role, setRole] = useState<AuthState['role']>('student');

  // [Step 16]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const login = (name: string, r: AuthState['role']) => { setUser(name); setRole(r); };
  const logout = () => { setUser(null); setRole(null); };

  // [Step 19]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return <AuthContext.Provider value={{ user, role, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth outside provider');
  return ctx;
};