// ============================================================================
// DAY 4 • MODULE 08 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod08_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a live "Weekly Expenses SVG Bar Chart" + 2 KPI Cards!
//
// FOLLOW THESE 4 STEPS:
// 1. Store 3–4 items in `useState` (e.g. Food: 60, Travel: 40, Books: 80).
// 2. Calculate Total & Highest KPIs and show them in 2 KPI cards at the top.
// 3. Render an `<svg width="100%" height="160" viewBox="0 0 360 160">` with `<rect>` bars
//    whose height comes directly from each item's value!
// 4. Add `+10` / `-10` buttons so clicking them animates the SVG bars live!
// ============================================================================

// 1. Import React and the useState hook for managing reactive component state
import React, { useState } from 'react';

// Define the TypeScript interface for each weekly expense entry
interface ExpenseItem {
  category: string; // Expense label shown on the chart and control card
  amount: number;   // Spend amount used to drive KPIs and SVG bar height
  color: string;    // Hex color for the bar and primary action button
}

// Export the workspace component (verify your starter file's expected export name matches)
export const Mod08_StudentWorkspace: React.FC = () => {
  // Step 1: Store 3–4 expense items in React state
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { category: 'Food', amount: 60, color: '#2563eb' },
    { category: 'Travel', amount: 40, color: '#16a34a' },
    { category: 'Books', amount: 80, color: '#7c3aed' },
    { category: 'Coffee', amount: 30, color: '#ea580c' }
  ]);

  // Step 2: Derive Total and Highest KPI values directly from the expenses array
  const totalSpend = expenses.reduce((sum, item) => sum + item.amount, 0);
  const highestSpend = Math.max(...expenses.map((item) => item.amount));

  // Step 4 helper: Adjust a single item's amount by delta (+10 or -10), clamped to [10, 100]
  const adjustAmount = (idx: number, delta: number) => {
    setExpenses((prev) =>
      prev.map((item, i) =>
        i === idx
          ? { ...item, amount: Math.min(100, Math.max(10, item.amount + delta)) }
          : item
      )
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Step 2: Top KPI summary cards displaying Total Spend and Highest Category */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
        {/* Total Weekly Spend KPI Card */}
        <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#1d4ed8' }}>TOTAL WEEKLY SPEND</div>
          <div style={{ fontSize: '22px', fontWeight: 800 }}>${totalSpend}</div>
        </div>

        {/* Highest Category Spend KPI Card */}
        <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>HIGHEST CATEGORY</div>
          <div style={{ fontSize: '22px', fontWeight: 800 }}>${highestSpend}</div>
        </div>
      </div>

      {/* Step 3: SVG Bar Chart container */}
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
        {/* Responsive SVG canvas with fixed internal coordinate system (360x160) */}
        <svg width="100%" height="160" viewBox="0 0 360 160" style={{ display: 'block' }}>
          {expenses.map((item, idx) => {
            // Bar height maps directly to amount (clamped 10–100 so it fits inside the 160px viewBox)
            const barHeight = item.amount;
            // Space each 50px-wide column horizontally across the chart
            const x = 35 + idx * 80;
            // In SVG, y grows downward, so subtract barHeight from baseline (y = 125) to grow upward
            const y = 125 - barHeight;

            return (
              <g key={item.category}>
                {/* Numeric value label positioned just above the top of each bar */}
                <text x={x + 25} y={y - 6} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0f172a">
                  ${item.amount}
                </text>

                {/* Rectangle bar with CSS transition for smooth height/position animation */}
                <rect
                  x={x}
                  y={y}
                  width="50"
                  height={barHeight}
                  rx="6"
                  fill={item.color}
                  style={{ transition: 'all 0.2s ease' }}
                />

                {/* Category name label centered beneath the baseline */}
                <text x={x + 25} y="148" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#334155">
                  {item.category}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Step 4: Interactive +/- controls for each expense item */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '8px' }}>
        {expenses.map((item, idx) => (
          <div
            key={item.category}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f8fafc'
            }}
          >
            {/* Display category title */}
            <strong>{item.category}</strong>

            {/* Decrement (-10) and increment (+10) action buttons */}
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => adjustAmount(idx, -10)}
                style={{ padding: '3px 9px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer', fontWeight: 700 }}
              >
                -10
              </button>
              <button
                onClick={() => adjustAmount(idx, 10)}
                style={{ padding: '3px 9px', borderRadius: '6px', border: 'none', backgroundColor: item.color, color: '#fff', cursor: 'pointer', fontWeight: 700 }}
              >
                +10
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};