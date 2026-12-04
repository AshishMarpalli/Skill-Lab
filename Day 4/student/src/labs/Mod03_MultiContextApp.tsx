// 1. Import React, createContext, useContext, and useState
import React, { createContext, useContext, useState } from 'react';

// 2. CONTEXT 1: AuthContext (tracks who is logged in)
const AuthContext = createContext<{ user: string | null; login: (name: string) => void; logout: () => void }>({
  user: null,
  login: () => {},
  logout: () => {}
});

// 3. CONTEXT 2: ToastContext (pops up green/red notification banners anywhere!)
const ToastContext = createContext<{ showToast: (msg: string, type: 'success' | 'error') => void }>({
  showToast: () => {}
});

// 4. Custom helper hooks so components don't have to import Context objects directly
const useAuth = () => useContext(AuthContext);
const useToast = () => useContext(ToastContext);

// 5. Child Header reading AuthContext
const TopNav: React.FC = () => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', backgroundColor: '#0f172a', color: '#fff', borderRadius: '10px' }}>
      <strong>🔐 {user ? `Logged in as: ${user}` : 'Guest (Not Logged In)'}</strong>
      {user && (
        <button
          onClick={() => {
            logout(); // Clear user in AuthContext
            showToast('Logged out safely!', 'error'); // Trigger ToastContext!
          }}
          style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: '#dc2626', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          Logout
        </button>
      )}
    </div>
  );
};

// 6. Child Action Panel using BOTH AuthContext and ToastContext
const ActionPanel: React.FC = () => {
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState('Aarav');

  return (
    <div style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '10px', backgroundColor: '#f8fafc' }}>
      {!user ? (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name..."
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
          />
          <button
            onClick={() => {
              if (!name.trim()) {
                showToast('Please enter your name first!', 'error');
                return;
              }
              login(name.trim());
              showToast(`Welcome back, ${name.trim()}!`, 'success');
            }}
            style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
          >
            Login Now →
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => showToast('✅ Attendance marked for today!', 'success')}
            style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
          >
            Mark Attendance
          </button>
          <button
            onClick={() => showToast('❌ Server busy — try again!', 'error')}
            style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #fca5a5', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: 700, cursor: 'pointer' }}
          >
            Test Error Toast
          </button>
        </div>
      )}
    </div>
  );
};

// 7. Root Component providing BOTH Contexts
export const Mod03_MultiContextApp: React.FC = () => {
  const [user, setUser] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500); // Auto-hide toast after 2.5 seconds
  };

  return (
    <AuthContext.Provider value={{ user, login: setUser, logout: () => setUser(null) }}>
      <ToastContext.Provider value={{ showToast }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* 8. Global Toast Banner */}
          {toast && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                backgroundColor: toast.type === 'success' ? '#dcfce7' : '#fee2e2',
                color: toast.type === 'success' ? '#15803d' : '#b91c1c',
                border: `1px solid ${toast.type === 'success' ? '#86efac' : '#fca5a5'}`
              }}
            >
              🔔 {toast.msg}
            </div>
          )}
          <TopNav />
          <ActionPanel />
        </div>
      </ToastContext.Provider>
    </AuthContext.Provider>
  );
};
