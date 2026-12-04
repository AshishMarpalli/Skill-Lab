/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 08: Data Visualization: Dynamic SVG Charts & KPI Widgets
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'ChartDataPoint' - A strict contract declaring the required data fields and types.
export interface ChartDataPoint {
  label: string;
  value: number;
}

// [Step 8]: Declares React Functional Component 'SvgBarChart' with typed props.
export const SvgBarChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value), 100);
  const barWidth = 36;
  const gap = 16;

  // [Step 13]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
      <svg viewBox={`0 0 ${data.length * (barWidth + gap)} 160`} style={{ width: '100%', height: '160px' }}>
        {data.map((d, i) => {
          const barHeight = (d.value / maxValue) * 120;
          const x = i * (barWidth + gap);
          const y = 140 - barHeight;
          // [Step 20]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
          return (
            <g key={i}>
              <rect x={x} y={y} width={barWidth} height={barHeight} fill="#2563eb" rx="4" />
              <text x={x + barWidth / 2} y="155" textAnchor="middle" fontSize="10" fill="#64748b">{d.label}</text>
              <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fontSize="10" fill="#1e293b" fontWeight="bold">{d.value}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};