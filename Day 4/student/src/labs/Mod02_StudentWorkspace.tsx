// ============================================================================
// DAY 4 • MODULE 02 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod02_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Font Size Context" (Small / Large) with 3 levels (Top -> Middle -> Deep Child)
// where Middle receives ZERO props!
//
// FOLLOW THESE 4 STEPS:
// 1. Create `const FontContext = createContext(...)` holding `size` ('14px' | '20px') and `toggleSize`.
// 2. Wrap your UI in `<FontContext.Provider value={{ size, toggleSize }}>`.
// 3. Create a `<MiddleBox />` that takes NO props and renders `<DeepReader />`.
// 4. Inside `<DeepReader />`, call `useContext(FontContext)` to read `size` and toggle it!
// ============================================================================

import React, { createContext, useContext, useState } from 'react';

// Define the shape of the Font Size Context
interface FontContextValue {
  size: '14px' | '20px';
  toggleSize: () => void;
}

// 1. Create FontContext holding `size` ('14px' | '20px') and `toggleSize`
const FontContext = createContext<FontContextValue>({
  size: '14px',
  toggleSize: () => {}
});

// 4. Deep Child Component — calls useContext(FontContext) directly
const DeepReader: React.FC = () => {
  const { size, toggleSize } = useContext(FontContext);
  const isLarge = size === '20px';

  return (
    <div
      style={{
        padding: '16px',
        borderRadius: '10px',
        backgroundColor: '#eff6ff',
        color: '#0f172a',
        border: '1px solid #93c5fd'
      }}
    >
      <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', marginBottom: '6px' }}>
        📖 DeepReader (Level 3 — Reads FontContext Directly!)
      </div>
      <p style={{ fontSize: size, margin: '0 0 12px 0', transition: 'font-size 0.2s ease' }}>
        This study note is currently rendered at <strong>{size}</strong> ({isLarge ? 'Large' : 'Small'} Mode) with ZERO prop drilling!
      </p>
      <button
        onClick={toggleSize}
        style={{
          padding: '7px 14px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: '#2563eb',
          color: '#fff',
          fontWeight: 700,
          cursor: 'pointer'
        }}
      >
        Switch to {isLarge ? 'Small (14px)' : 'Large (20px)'}
      </button>
    </div>
  );
};

// 3. Middle Component — takes ZERO props and renders <DeepReader />
const MiddleBox: React.FC = () => (
  <div
    style={{
      border: '2px dashed #cbd5e1',
      borderRadius: '10px',
      padding: '14px',
      backgroundColor: '#f8fafc'
    }}
  >
    <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', marginBottom: '10px' }}>
      📦 MiddleBox (Level 2 — Receives ZERO props!)
    </div>
    <DeepReader />
  </div>
);

// 2. Top Parent Component — wraps UI in <FontContext.Provider value={{ size, toggleSize }}>
export const Mod02_StudentWorkspace: React.FC = () => {
  const [size, setSize] = useState<'14px' | '20px'>('14px');

  const toggleSize = () => {
    setSize((prev) => (prev === '14px' ? '20px' : '14px'));
  };

  return (
    <FontContext.Provider value={{ size, toggleSize }}>
      <div
        style={{
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '16px',
          backgroundColor: '#ffffff'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
            flexWrap: 'wrap',
            gap: '8px'
          }}
        >
          <strong>📡 Reader Workspace Root (Level 1 — Broadcasting &quot;{size}&quot;)</strong>
          <button
            onClick={toggleSize}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f1f5f9',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Toggle From Top
          </button>
        </div>
        <MiddleBox />
      </div>
    </FontContext.Provider>
  );
};

export default Mod02_StudentWorkspace;