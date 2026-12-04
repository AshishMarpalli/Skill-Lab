// ============================================================================
// DAY 4 • MODULE 03 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod03_StudentWorkspace.tsx
//
// YOUR GOAL:
// Combine TWO Contexts: `UserContext` (who is signed in) + `AlertContext` (show banner)!
//
// FOLLOW THESE 4 STEPS:
// 1. Create `UserContext` (user, login, logout) and `AlertContext` (alertMsg, showAlert).
// 2. Wrap your app in BOTH Providers (`<UserContext.Provider>` + `<AlertContext.Provider>`).
// 3. Build a `<HeaderBar />` that displays the logged-in user and a Logout button.
// 4. Build a `<DashboardActions />` with a Login button & "Save Profile" button that calls `showAlert(...)`!
// ============================================================================


// 1. Import React hooks needed for state and context
import React, { createContext, useContext, useState } from 'react';

// ============================================================================
// STEP 1: Create `UserContext` and `AlertContext`
// ============================================================================

// Context 1: Tracks the currently signed-in user and exposes login/logout functions
const UserContext = createContext<{
  user: string | null;
  login: (username: string) => void;
  logout: () => void;
}>({
  user: null,
  login: () => {},
  logout: () => {}
});

// Context 2: Tracks the current alert banner message and exposes a trigger function
const AlertContext = createContext<{
  alertMsg: string | null;
  showAlert: (message: string) => void;
}>({
  alertMsg: null,
  showAlert: () => {}
});

// Helper custom hooks for cleaner consumption inside child components
const useUser = () => useContext(UserContext);
const useAlert = () => useContext(AlertContext);

// ============================================================================
// STEP 3: Build `<HeaderBar />` (displays logged-in user + Logout button)
// ============================================================================
const HeaderBar: React.FC = () => {
  const { user, logout } = useUser();
  const { showAlert } = useAlert();

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 16px',
        backgroundColor: '#0f172a',
        color: '#ffffff',
        borderRadius: '10px'
      }}
    >
      <strong>
        {user ? `👤 Signed in as: ${user}` : '🔒 Not Signed In (Guest)'}
      </strong>

      {/* Show Logout button only when a user is signed in */}
      {user && (
        <button
          onClick={() => {
            logout(); // Clear user state in UserContext
            showAlert('You have been logged out.'); // Trigger AlertContext banner
          }}
          style={{
            padding: '6px 12px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#dc2626',
            color: '#ffffff',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      )}
    </div>
  );
};

// ============================================================================
// STEP 4: Build `<DashboardActions />` (Login button & "Save Profile" button)
// ============================================================================
const DashboardActions: React.FC = () => {
  const { user, login } = useUser();
  const { showAlert } = useAlert();
  const [inputName, setInputName] = useState('Aarav');

  return (
    <div
      style={{
        padding: '16px',
        border: '1px solid #cbd5e1',
        borderRadius: '10px',
        backgroundColor: '#f8fafc'
      }}
    >
      {!user ? (
        /* Guest View: Input field + Login button */
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Enter your name..."
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1'
            }}
          />
          <button
            onClick={() => {
              const trimmedName = inputName.trim();
              if (!trimmedName) {
                showAlert('⚠️ Please enter a valid name before logging in.');
                return;
              }
              login(trimmedName); // Set active user in UserContext
              showAlert(`✅ Welcome, ${trimmedName}! Login successful.`); // Trigger AlertContext
            }}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Login
          </button>
        </div>
      ) : (
        /* Authenticated View: Save Profile button */
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              showAlert(`💾 Profile changes saved for ${user}!`); // Trigger AlertContext
            }}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Save Profile
          </button>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// STEP 2: Root Component wrapping the app in BOTH Providers
// ============================================================================
export const Mod03_StudentWorkspace: React.FC = () => {
  // State for UserContext
  const [user, setUser] = useState<string | null>(null);

  // State for AlertContext
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Helper to show an alert banner and auto-dismiss it after 3 seconds
  const showAlert = (message: string) => {
    setAlertMsg(message);
    setTimeout(() => {
      setAlertMsg(null);
    }, 3000);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        login: (username) => setUser(username),
        logout: () => setUser(null)
      }}
    >
      <AlertContext.Provider value={{ alertMsg, showAlert }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Global Alert Banner rendered whenever alertMsg is non-null */}
          {alertMsg && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                backgroundColor: '#e0f2fe',
                color: '#0369a1',
                border: '1px solid #7dd3fc'
              }}
            >
              🔔 {alertMsg}
            </div>
          )}

          <HeaderBar />
          <DashboardActions />
        </div>
      </AlertContext.Provider>
    </UserContext.Provider>
  );
};

export default Mod03_StudentWorkspace;