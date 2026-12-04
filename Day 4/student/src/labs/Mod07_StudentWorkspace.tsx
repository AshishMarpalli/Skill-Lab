// ============================================================================
// DAY 4 • MODULE 07 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod07_StudentWorkspace.tsx
//
// YOUR GOAL:
// Lazy-load a heavy component ONLY when the user clicks "Open Settings"!
//
// FOLLOW THESE 4 STEPS:
// 1. Import `{ lazy, Suspense, useState }` from 'react'.
// 2. Use `const LazyPanel = lazy(() => new Promise(res => setTimeout(() => res({ default: () => <div>⚙️ Loaded!</div> }), 600)))`.
// 3. Add a button that sets `showPanel` state to `true`.
// 4. Wrap `<LazyPanel />` inside `<Suspense fallback={<p>⏳ Loading...</p>}>`!
// ============================================================================

// 1. Import React, lazy (for code-splitting), Suspense (for loading fallback), and useState
import React, { lazy, Suspense, useState } from 'react';

// 2. Define LazyPanel outside the component so it is created only once.
// React.lazy expects a promise that resolves to an object with a `default` component.
const LazyPanel = lazy(
  () =>
    new Promise<{ default: React.ComponentType }>((resolve) => {
      // Simulated 600ms delay so the Suspense fallback is visible
      setTimeout(() => {
        resolve({
          default: () => <div>⚙️ Loaded!</div>,
        });
      }, 600);
    })
);

export const Mod07_StudentWorkspace: React.FC = () => {
  // 3. Track whether the user has clicked "Open Settings"
  const [showPanel, setShowPanel] = useState<boolean>(false);

  return (
    <div>
      {/* Button that triggers showing/loading the lazy panel */}
      <button type="button" onClick={() => setShowPanel(true)}>
        Open Settings
      </button>

      {/* 4. Render <LazyPanel /> inside <Suspense> only after showPanel becomes true */}
      {showPanel && (
        <Suspense fallback={<p>⏳ Loading...</p>}>
          <LazyPanel />
        </Suspense>
      )}
    </div>
  );
};

export default Mod07_StudentWorkspace;
