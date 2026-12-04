/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 09: Real-Time Telemetry Simulation & Periodic Polling
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState, useEffect } from 'react';

// [Step 3]: Declares React Functional Component 'TelemetryGauge' with typed props.
export const TelemetryGauge: React.FC = () => {
  // [Step 4]: useState() creates state variable 'reading'. When changed, React automatically re-renders the UI.
  const [reading, setReading] = useState(50);

  // [Step 6]: useEffect() runs side-effects (fetching, timers, local storage) after UI is painted.
  useEffect(() => {
    const interval = setInterval(() => {
      setReading(prev => Math.min(100, Math.max(0, prev + Math.floor(Math.random() * 11) - 5)));
    }, 1500);
    // [Step 10]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
    return () => clearInterval(interval);
  }, []);

  const color = reading > 80 ? '#dc2626' : reading > 60 ? '#ca8a04' : '#16a34a';

  // [Step 15]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '8px', textAlign: 'center' }}>
      <h4>Live Telemetry Feed</h4>
      <div style={{ fontSize: '36px', fontWeight: 'bold', color }}>{reading}%</div>
      <p style={{ color: '#64748b', fontSize: '12px' }}>Auto-refreshing every 1.5s</p>
    </div>
  );
};