// ============================================================================
// DAY 4 • MODULE 06 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod06_StudentWorkspace.tsx
//
// YOUR GOAL:
// Use `useMemo` to cache a calculation AND `useCallback` to keep a button stable!
//
// FOLLOW THESE 4 STEPS:
// 1. Create `count` state and an unrelated `note` text input state.
// 2. Wrap a calculation `useMemo(() => count * 1000, [count])` so typing in `note` does NOT recompute it.
// 3. Wrap `const addOne = useCallback(() => setCount(c => c + 1), [])`.
// 4. Pass `addOne` into a `React.memo` child button and verify its render count stays at 1 while typing!
// ============================================================================

import React, { useState, useMemo, useCallback, useRef } from 'react';

// Step 4: Memoized child button only re-renders when its props change
const MemoAddButton: React.FC<{ onAdd: () => void }> = React.memo(({ onAdd }) => {
  const buttonRenders = useRef(0);
  buttonRenders.current += 1;

  return (
    <button
      type="button"
      onClick={onAdd}
      style={{
        padding: '8px 14px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#16a34a',
        color: '#ffffff',
        fontWeight: 700,
        cursor: 'pointer',
      }}
    >
      +1 Count (Btn Renders: {buttonRenders.current})
    </button>
  );
});

export const Mod06_StudentWorkspace: React.FC = () => {
  // Step 1: `count` drives the calculation; `note` is unrelated UI state
  const [count, setCount] = useState<number>(1);
  const [note, setNote] = useState<string>('');

  const calcRuns = useRef(0);

  // Step 2: Cache `count * 1000` so typing in `note` does NOT recompute it
  const scaledValue = useMemo(() => {
    calcRuns.current += 1;
    return count * 1000;
  }, [count]);

  // Step 3: Keep `addOne` referentially stable across re-renders
  const addOne = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '16px',
        display: 'grid',
        gap: '12px',
      }}
    >
      <div>
        <label htmlFor="note-input" style={{ display: 'block', fontWeight: 700, marginBottom: '6px' }}>
          Unrelated Note Input (Typing re-renders parent only):
        </label>
        <input
          id="note-input"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Type here and watch counters..."
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: '8px',
            border: '1px solid #94a3b8',
          }}
        />
      </div>

      <div>
        <MemoAddButton onAdd={addOne} />
      </div>

      <div
        style={{
          padding: '12px',
          borderRadius: '10px',
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          fontSize: '14px',
        }}
      >
        <div>
          <strong>Count:</strong> {count} → <strong>Cached Value (count × 1000):</strong> {scaledValue}
        </div>
        <div>
          <strong>useMemo Calculation Runs:</strong> {calcRuns.current}
        </div>
        <div>
          <strong>Current Note:</strong> {note || '(empty)'}
        </div>
      </div>
    </div>
  );
};

export default Mod06_StudentWorkspace;
