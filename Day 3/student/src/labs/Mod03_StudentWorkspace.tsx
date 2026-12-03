
// ============================================================================
// DAY 3 • MODULE 03 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod03_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Library Admin Frame" where the Left Sidebar stays fixed and ONLY
// the right-side <Outlet /> area changes!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a reusable <AdminLayout> component that accepts:
//    - activeTab ('index' | 'books' | 'members')
//    - onSelect function
//    - children (this acts as your <Outlet /> slot!)
//
// 2. Inside <AdminLayout>, render:
//    - A Top Bar showing the current URL (`/admin`, `/admin/books`, `/admin/members`)
//    - A Left Sidebar with 3 buttons (Overview, Books, Members)
//    - A Right Content Box that renders {children}
//
// 3. In Mod03_StudentWorkspace, keep `activeTab` in useState('index') and wrap
//    your 3 child screens inside <AdminLayout>...</AdminLayout>.
//
// 4. Test clicking the Sidebar buttons: the Sidebar stays in place while the
//    inner screen swaps!
// ============================================================================

// 1. Import React and useState
import React, { useState } from 'react';

// 2. Allowed child tabs inside the Library Admin Frame
type AdminChild = 'index' | 'books' | 'members';

// 3. Outer Layout Frame Component (Top Bar + Sidebar stay fixed; {children} swaps!)
const AdminLayout: React.FC<{
  activeTab: AdminChild; // Which sidebar tab is currently selected
  onSelect: (tab: AdminChild) => void; // Callback to tell parent when a tab is clicked
  children: React.ReactNode; // Acts just like React Router's <Outlet /> slot!
}> = ({ activeTab, onSelect, children }) => {
  // 4. Local state inside the Sidebar (proves Sidebar never resets when inner pages change!)
  const [librarianNote, setLibrarianNote] = useState<string>('Return carts due at 5 PM');

  // 5. Map each tab name to a readable URL string
  const urlMap: Record<AdminChild, string> = {
    index: '/admin',
    books: '/admin/books',
    members: '/admin/members'
  };

  return (
    <div style={{ border: '2px solid #0f172a', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* 6. Shared Top Bar (stays visible on all child pages and displays current URL) */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '10px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div style={{ fontWeight: 800, fontSize: '14px' }}>
          🏛️ Library Admin Frame (&lt;AdminLayout /&gt;) — Always Visible!
        </div>
        <div
          style={{
            fontFamily: 'Consolas, monospace',
            fontSize: '12.5px',
            color: '#38bdf8',
            backgroundColor: '#1e293b',
            padding: '4px 10px',
            borderRadius: '6px'
          }}
        >
          library.app<strong style={{ color: '#fde047' }}>{urlMap[activeTab]}</strong>
        </div>
      </div>

      {/* 7. 2-Column Grid: Left Sidebar (210px) + Right <Outlet /> Slot (1fr) */}
      <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', minHeight: '220px' }}>
        {/* 8. Persistent Left Sidebar */}
        <div
          style={{
            backgroundColor: '#f8fafc',
            borderRight: '1px solid #cbd5e1',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}
        >
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
            Admin Menu
          </div>
          {(
            [
              { id: 'index', label: '🏠 Overview (Index)' },
              { id: 'books', label: '📚 Books' },
              { id: 'members', label: '👥 Members' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)} // Notify parent to swap inner page
              style={{
                textAlign: 'left',
                padding: '8px 10px',
                borderRadius: '8px',
                border: activeTab === item.id ? '2px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: activeTab === item.id ? '#2563eb' : '#ffffff',
                color: activeTab === item.id ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              {item.label}
            </button>
          ))}

          {/* 9. Librarian Desk Note input inside Sidebar to prove it doesn't reset */}
          <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px dashed #cbd5e1' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
              Librarian Desk Note:
            </div>
            <input
              type="text"
              value={librarianNote}
              onChange={(e) => setLibrarianNote(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '5px 8px',
                fontSize: '12px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1'
              }}
            />
          </div>
        </div>

        {/* 10. Right Panel: Renders whichever child component was passed inside <AdminLayout> */}
        <div style={{ padding: '18px', backgroundColor: '#ffffff' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase', marginBottom: '8px' }}>
            📸 Inside &lt;Outlet /&gt; Slot (Only This Area Swaps!)
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

// 11. Main Workspace Component that wraps the active child page inside <AdminLayout>
export const Mod03_StudentWorkspace: React.FC = () => {
  // 12. Starts on 'index' (the default Overview child page)
  const [activeTab, setActiveTab] = useState<AdminChild>('index');

  return (
    <AdminLayout activeTab={activeTab} onSelect={setActiveTab}>
      {/* 13. Each screen below is injected into {children} / <Outlet /> */}
      {activeTab === 'index' && (
        <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>🏠 Library Overview (/admin)</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#334155' }}>
            Total Catalog: <strong>12,480 Books</strong> • Active Borrowers: <strong>1,340 Members</strong>. Try editing the <strong>Librarian Desk Note</strong> on the left and switching tabs—the Sidebar stays untouched!
          </p>
        </div>
      )}

      {activeTab === 'books' && (
        <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>📚 Book Catalog &amp; Inventory (/admin/books)</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#14532d' }}>
            Available on Shelf: <strong>11,920</strong> • Checked Out: <strong>542</strong> • Overdue: <strong>18</strong>
          </p>
        </div>
      )}

      {activeTab === 'members' && (
        <div style={{ backgroundColor: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '10px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>👥 Registered Library Members (/admin/members)</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#4c1d95' }}>
            Student Cards: <strong>1,120 Active</strong> • Faculty Cards: <strong>220 Active</strong>
          </p>
        </div>
      )}
    </AdminLayout>
  );
};

export default Mod03_StudentWorkspace;