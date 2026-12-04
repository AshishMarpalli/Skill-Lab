/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 06: Referential Equality: useMemo & useCallback Hooks
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState, useMemo, useCallback } from 'react';

// [Step 3]: Declares React Functional Component 'StatisticsEngine' with typed props.
export const StatisticsEngine: React.FC = () => {
  // [Step 4]: useState() creates state variable 'numbers] = useState<number'. When changed, React automatically re-renders the UI.
  const [numbers] = useState<number[]>([12, 45, 67, 89, 23, 90, 54, 31, 78]);
  // [Step 5]: useState() creates state variable 'dark'. When changed, React automatically re-renders the UI.
  const [dark, setDark] = useState(false);

  // Memoized expensive calculation
  const average = useMemo(() => {
    // [Step 9]: Console Log - Prints execution milestones to developer tools for verification.
    console.log('[Calc] Calculating mathematical average...');
    return numbers.reduce((a, b) => a + b, 0) / numbers.length;
  }, [numbers]);

  // Memoized callback function
  // [Step 14]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleAlert = useCallback(() => {
    alert(`Computed Average is: ${average}`);
  }, [average]);

  // [Step 18]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div>
      // [Step 20]: Interactive Button - Clicking triggers the specified onClick handler function.
      <button onClick={() => setDark(d => !d)}>Toggle Theme</button>
      <p>Average: {average.toFixed(2)}</p>
      // [Step 22]: Interactive Button - Clicking triggers the specified onClick handler function.
      <button onClick={handleAlert}>Alert Average</button>
    </div>
  );
};