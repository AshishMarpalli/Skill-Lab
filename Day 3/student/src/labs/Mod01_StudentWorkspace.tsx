

// ============================================================================
// DAY 3 • MODULE 01 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod01_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a 3-page "Cinema Ticket App" + 1 "404 Wrong Page" screen
// that switches pages WITHOUT reloading the browser.
//
// FOLLOW THESE 4 STEPS:
// 1. Import { useState } from 'react' and create a state:
//    const [page, setPage] = useState<'/' | '/movies' | '/snacks' | '*'>('/');
//
// 2. Show a small Address Bar at the top showing `cinema.app${page}`.
//
// 3. Add 4 Menu Buttons:
//    - "🏠 Home"       -> setPage('/')
//    - "🎬 Movies"     -> setPage('/movies')
//    - "🍿 Snacks"     -> setPage('/snacks')
//    - "❌ Wrong Page" -> setPage('*')
//    (Bonus: highlight the active button in blue '#2563eb'!)
//
// 4. Below the buttons, show ONLY the matching screen:
//    - When page === '/'       -> Welcome message + "Go to Movies" button
//    - When page === '/movies' -> List 2–3 movie names
//    - When page === '/snacks' -> List Popcorn & Cold Drink prices
//    - When page === '*'       -> "404 Page Not Found" + "Go Back Home" button
// ============================================================================
import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 01 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod01_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a 3-page "Cinema Ticket App" + 1 "404 Wrong Page" screen
// that switches pages WITHOUT reloading the browser.
//
// FOLLOW THESE 4 STEPS:
// 1. Import { useState } from 'react' and create a state:
//    const [page, setPage] = useState<'/' | '/movies' | '/snacks' | '*'>('/');
//
// 2. Show a small Address Bar at the top showing `cinema.app${page}`.
//
// 3. Add 4 Menu Buttons:
//    - "🏠 Home"       -> setPage('/')
//    - "🎬 Movies"     -> setPage('/movies')
//    - "🍿 Snacks"     -> setPage('/snacks')
//    - "❌ Wrong Page" -> setPage('*')
//    (Bonus: highlight the active button in blue '#2563eb'!)
//
// 4. Below the buttons, show ONLY the matching screen:
//    - When page === '/'       -> Welcome message + "Go to Movies" button
//    - When page === '/movies' -> List 2–3 movie names
//    - When page === '/snacks' -> List Popcorn & Cold Drink prices
//    - When page === '*'       -> "404 Page Not Found" + "Go Back Home" button
// ============================================================================
type PageAddress = '/' | '/movies' | '/snacks' | '*';

// 3. Export the main College movie ticket app component
export const Mod01_StudentWorkspace: React.FC = () => {
  // 4. Remember the current page address (starts at '/' Home)
  const [currentPage, setCurrentPage] = useState<PageAddress>('/');
  // 5. Count how many times we switched pages instantly (without browser reload)
  const [instantSwitches, setInstantSwitches] = useState<number>(0);
  // 6. Count how many times an old-style browser reload happened
  const [fullReloads, setFullReloads] = useState<number>(0);

  // 7. Function to switch pages instantly (just like React Router <Link> or navigate())
  const openPage = (page: PageAddress) => {
    // 8. If the user is already on this page, do nothing
    if (page === currentPage) return;
    // 9. Update the page address in memory (no page reload!)
    setCurrentPage(page);
    // 10. Increase the instant switch counter by 1
    setInstantSwitches((count) => count + 1);
  };

  // 11. Function that simulates an old <a href="..."> reload (wipes memory!)
  const testOldSlowReload = () => {
    // 12. Increase the slow reload counter
    setFullReloads((count) => count + 1);
    // 13. Browser reload sends us back to '/' Home
    setCurrentPage('/');
    // 14. Memory gets wiped back to 0!
    setInstantSwitches(0);
  };

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* 16. Top Dark Address Bar (shows current URL & switch counters) */}
      <div
        style={{
          backgroundColor: '#200baaf3',
          color: '#ffffff',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        {/* 17. Displays the current simulated URL */}
        <div
          style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '8px',
            padding: '6px 12px',
            fontFamily: 'Consolas, monospace',
            fontSize: '13px',
            color: '#38bdf8'
          }}
        >
          {/* Base domain text */}
          cinema.app
          {/* Highlighted active route from state */}
          <strong style={{ color: '#fde047' }}>{currentPage}</strong>
        </div>

        {/* 18. Badges showing Instant Switches vs Slow Reloads */}
        <div style={{ display: 'flex', gap: '8px', fontSize: '12px', fontWeight: 700 }}>
          {/* Instant switch counter badge */}
          <span style={{ backgroundColor: '#032711', color: '#86efac', padding: '4px 10px', borderRadius: '999px' }}>
            ⚡ Instant Switches: {instantSwitches}
          </span>
          {/* Full reload counter badge (light text for readability on red) */}
          <span style={{ backgroundColor: '#da1a1a', color: '#fee2e2', padding: '4px 10px', borderRadius: '999px' }}>
            🐌 Slow Reloads: {fullReloads}
          </span>
        </div>
      </div>

      {/* 19. Navigation Menu Bar container */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          padding: '10px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        {/* 20. Loop through all 4 cinema navigation buttons using .map() */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { path: '/' as PageAddress, label: '🏠 Home' },
            { path: '/movies' as PageAddress, label: '🎬 Movies' },
            { path: '/snacks' as PageAddress, label: '🍿 Snacks' },
            { path: '*' as PageAddress, label: '❌ Wrong Page' }
          ].map((btn) => {
            // 21. Check if this button matches the currently active page
            const isActive = currentPage === btn.path;
            return (
              <button
                key={btn.path} // 22. Unique key for React list rendering
                onClick={() => openPage(btn.path)} // 23. Switch page without browser reload
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  border: isActive ? '2px solid #2563eb' : '1px solid #cbd5e1',
                  backgroundColor: isActive ? '#2563eb' : '#ffffff', // 24. Highlight active button in blue
                  color: isActive ? '#ffffff' : '#334155',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* 25. Button to test an old-style full-page reload (resets memory) */}
        <button
          onClick={testOldSlowReload}
          style={{
            padding: '6px 12px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: '#fef2f2',
            color: '#b91c1c',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          ⚠️ Test Old Slow Reload
        </button>
      </div>

      {/* 26. Page Switcher Area: Shows ONLY the screen matching currentPage */}
      <div style={{ padding: '20px' }}>
        {/* 27. Show Home screen when currentPage is '/' */}
        {currentPage === '/' && (
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0' }}>🏠 Welcome to Cinema Ticket App!</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#334155' }}>
              Notice how fast the page changes when you click the buttons above! Your &quot;Instant Switches&quot; counter goes up without resetting to 0.
            </p>
            {/* 28. Button inside the Home page that jumps directly to '/movies' */}
            <button
              onClick={() => openPage('/movies')}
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
              Go to Movies →
            </button>
          </div>
        )}

        {/* 29. Show Movies screen when currentPage is '/movies' */}
        {currentPage === '/movies' && (
          <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 8px 0' }}>🎬 Now Showing</h3>
            {/* List 2–3 movie names as required by Step 4 */}
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#14532d' }}>
              <li>Dune: Part Two — ₹2200</li>
              <li>Pushpa — ₹180</li>
              <li>DOOMS day — ₹2030</li>
            </ul>
          </div>
        )}

        {/* 30. Show Snacks screen when currentPage is '/snacks' */}
        {currentPage === '/snacks' && (
          <div style={{ backgroundColor: '#cdafec', border: '1px solid #710ddb', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 8px 0' }}>🍿 Snacks &amp; Cold Drinks</h3>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#5e2b09' }}>
              <li>Salted Popcorn — ₹1200</li>
              <li>Caramel Popcorn — ₹1590</li>
              <li>Cold Drink — ₹180</li>
            </ul>
          </div>
        )}

        {/* 31. Show 404 screen when user visits a wrong address ('*') */}
        {currentPage === '*' && (
          <div style={{ backgroundColor: '#35101038', border: '1px solid #fecaca', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>❌ 404 Page Not Found</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#dd27e3' }}>
              Nobody built a page for this wrong address. A good app always shows a friendly &quot;Go Back Home&quot; button!
            </p>
            {/* 32. Safety button to return Home */}
            <button
              onClick={() => openPage('/')}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Go Back Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};