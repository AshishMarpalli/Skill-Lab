/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 02: React Context API: Eliminating Prop Drilling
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

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// [Step 12]: Declares React Functional Component 'ThemeProvider' with typed props.
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // [Step 13]: useState() creates state variable 'theme'. When changed, React automatically re-renders the UI.
  const [theme, setTheme] = useState<Theme>('light');
  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
  // [Step 15]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ background: theme === 'light' ? '#fff' : '#0f172a', color: theme === 'light' ? '#000' : '#fff' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};