// ============================================================================
// DAY 4 • MODULE 05 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod05_StudentWorkspace.tsx
//
// YOUR GOAL:
// Compare a Normal Child vs a `React.memo(...)` Child while typing in the Parent!
//
// FOLLOW THESE 4 STEPS:
// 1. Create `<NormalBox label="..." />` that counts renders with `useRef(0)`.
// 2. Create `<MemoBox label="..." />` wrapped in `React.memo(...)` that counts renders with `useRef(0)`.
// 3. In the parent, add an `<input>` for `searchText` (unrelated to `label`).
// 4. Type in the input: `<NormalBox>` counter climbs every keystroke, while `<MemoBox>` stays at 1!
// ============================================================================

// 1. Import React hooks needed for state and render counting
import React, { useState, useRef } from 'react';

// Define a reusable props type for both child boxes
interface BoxProps {
  label: string;
}

// Step 1: NormalBox is NOT wrapped in React.memo, so it re-renders whenever the parent re-renders
const NormalBox: React.FC<BoxProps> = ({ label }) => {
  // useRef stores a mutable number across renders without causing extra re-renders
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div
      style={{
        border: '1px solid #fca5a5',
        backgroundColor: '#fef2f2',
        borderRadius: '10px',
        padding: '14px',
      }}
    >
      <div style={{ fontSize: '12px', fontWeight: 700, color: '#b91c1c' }}>
        NormalBox (No React.memo)
      </div>
      <h4 style={{ margin: '6px 0' }}>{label}</h4>
      <div style={{ fontWeight: 700, color: '#dc2626' }}>
        Renders: {renderCount.current}
      </div>
    </div>
  );
};

// Step 2: MemoBox IS wrapped in React.memo, so it skips re-rendering if `label` stays the same
const MemoBox: React.FC<BoxProps> = React.memo(({ label }) => {
  // Tracks how many times MemoBox actually renders
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div
      style={{
        border: '1px solid #86efac',
        backgroundColor: '#f0fdf4',
        borderRadius: '10px',
        padding: '14px',
      }}
    >
      <div style={{ fontSize: '12px', fontWeight: 700, color: '#15803d' }}>
        MemoBox (With React.memo)
      </div>
      <h4 style={{ margin: '6px 0' }}>{label}</h4>
      <div style={{ fontWeight: 700, color: '#16a34a' }}>
        Renders: {renderCount.current}
      </div>
    </div>
  );
});

// Parent component hosting the search input and both child components
export const Mod05_StudentWorkspace: React.FC = () => {
  // Step 3: State for `searchText` (unrelated to the child `label` prop)
  const [searchText, setSearchText] = useState('');

  // Constant label passed to both children so only `searchText` changes on typing
  const boxLabel = 'Static Label Prop';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Controlled input: every keystroke updates `searchText` and re-renders this parent */}
      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Type searchText here and watch the render counts..."
        style={{
          padding: '8px 12px',
          borderRadius: '8px',
          border: '1px solid #cbd5e1',
        }}
      />

      {/* Step 4: Side-by-side comparison — NormalBox increments per keystroke, MemoBox stays at 1 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
        }}
      >
        <NormalBox label={boxLabel} />
        <MemoBox label={boxLabel} />
      </div>
    </div>
  );
};

export default Mod05_StudentWorkspace;
