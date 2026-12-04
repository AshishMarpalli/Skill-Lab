// 1. Import React, createContext (make channel), useContext (listen to channel), and useState
import React, { createContext, useContext, useState } from 'react';

// 2. Define what our Radio Channel broadcasts (theme + toggle function)
interface ThemeContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// 3. Create the Radio Channel (Context)
const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {}
});

// 4. Deep Child Component (reads Context directly in 1 line — NO props passed through middlemen!)
const DeepChildCard: React.FC = () => {
  // 5. Tune in to the ThemeContext loudspeaker!
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <div
      style={{
        padding: '16px',
        borderRadius: '10px',
        backgroundColor: isDark ? '#0f172a' : '#eff6ff',
        color: isDark ? '#ffffff' : '#0f172a',
        border: '1px solid #93c5fd'
      }}
    >
      <div style={{ fontSize: '12px', fontWeight: 800, color: isDark ? '#38bdf8' : '#2563eb', marginBottom: '4px' }}>
        📻 SJBIT Student ID Card (Level 3 — Reads Context Directly!)
      </div>
      <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '4px' }}>
        Diya Nair • USN: 1SJ24CS014 • 3rd Sem CSE
      </div>
      <p style={{ margin: '0 0 10px 0', fontSize: '13px', opacity: 0.85 }}>
        Mode: <strong>{isDark ? '🌙 Night Study Mode' : '☀️ Day Campus Mode'}</strong> (Received with ZERO prop drilling!)
      </p>
      <button
        onClick={toggleTheme}
        style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
      >
        Switch to {isDark ? '☀️ Day Mode' : '🌙 Night Study Mode'}
      </button>
    </div>
  );
};

// 6. Middle Component (Level 2) — receives ZERO theme props!
const MiddleWrapper: React.FC = () => (
  <div style={{ border: '2px dashed #cbd5e1', borderRadius: '10px', padding: '14px', backgroundColor: '#f8fafc' }}>
    <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', marginBottom: '10px' }}>
      📦 Hostel Portal Wrapper (Level 2) — Passes ZERO props!
    </div>
    <DeepChildCard />
  </div>
);

// 7. Top Parent Component (Level 1) — broadcasts ThemeContext.Provider to everything inside
export const Mod02_ContextThemeApp: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
          <strong>📡 University App Root (Level 1 — Broadcasting &quot;{theme}&quot;)</strong>
          <button
            onClick={toggleTheme}
            style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f1f5f9', fontWeight: 700, cursor: 'pointer' }}
          >
            Toggle From Top
          </button>
        </div>
        <MiddleWrapper />
      </div>
    </ThemeContext.Provider>
  );
};
