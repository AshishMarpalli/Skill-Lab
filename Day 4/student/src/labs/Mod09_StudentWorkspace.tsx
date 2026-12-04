// ============================================================================
// DAY 4 • MODULE 09 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod09_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Live Stock Price Ticker" that auto-updates every 1 second!
//
// FOLLOW THESE 4 STEPS:
// 1. Create `isRunning` (boolean) and `prices` (array of numbers) states.
// 2. Inside `useEffect(..., [isRunning])`, start `setInterval` every 1000ms when `isRunning` is true,
//    adding a new random price and keeping only the latest 5 using `.slice(0, 5)`.
// 3. ALWAYS return `() => clearInterval(id)` from `useEffect`!
// 4. Add a "Pause / Resume" button and display the latest 5 prices!
// ============================================================================

import React, { useState, useEffect } from 'react';

// ============================================================================
// DAY 4 • MODULE 09 STUDENT TASK — LIVE STOCK PRICE TICKER
// File: src/labs/Mod09_StudentWorkspace.tsx
// ============================================================================

export const Mod09_StudentWorkspace: React.FC = () => {
  // 1. State for running toggle (`isRunning`) and latest stock prices (`prices`)
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [prices, setPrices] = useState<number[]>([184.5]);

  // 2. Effect runs whenever `isRunning` changes; starts a 1000ms interval when true
  useEffect(() => {
    if (!isRunning) return;

    const id = window.setInterval(() => {
      // Generate a random stock price between 170.00 and 200.00
      const randomPrice = Number((170 + Math.random() * 30).toFixed(2));

      // Prepend newest price and keep only the latest 5 items
      setPrices((prevPrices) => [randomPrice, ...prevPrices].slice(0, 5));
    }, 1000);

    // 3. Cleanup function always clears the interval when pausing or unmounting
    return () => {
      window.clearInterval(id);
    };
  }, [isRunning]);

  // 4. Pause / Resume toggle + display of the latest 5 prices
  return (
    <div
      style={{
        maxWidth: '480px',
        margin: '0 auto',
        padding: '18px',
        borderRadius: '12px',
        border: '1px solid #cbd5e1',
        backgroundColor: '#ffffff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Header & Controls */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '14px',
        }}
      >
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: isRunning ? '#15803d' : '#b45309' }}>
            {isRunning ? '● LIVE (1s interval)' : '⏸ PAUSED'}
          </div>
          <h3 style={{ margin: '2px 0 0 0', fontSize: '18px', color: '#0f172a' }}>
            Live Stock Price Ticker
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setIsRunning((prev) => !prev)}
          style={{
            padding: '8px 14px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isRunning ? '#d97706' : '#16a34a',
            color: '#ffffff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {isRunning ? 'Pause' : 'Resume'}
        </button>
      </div>

      {/* Latest 5 Prices List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {prices.map((price, index) => (
          <div
            key={`${index}-${price}`}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 12px',
              borderRadius: '8px',
              backgroundColor: index === 0 ? '#eff6ff' : '#f8fafc',
              border: '1px solid #e2e8f0',
              fontSize: '14px',
            }}
          >
            <span style={{ color: '#475569', fontWeight: 600 }}>
              {index === 0 ? 'Latest Price' : `Previous #${index}`}
            </span>
            <span style={{ fontWeight: 800, fontFamily: 'Consolas, monospace', color: '#0f172a' }}>
              ${price.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mod09_StudentWorkspace;