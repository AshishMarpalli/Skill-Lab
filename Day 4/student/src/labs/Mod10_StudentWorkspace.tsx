
// ============================================================================
// DAY 4 • MODULE 10 CAPSTONE TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod10_StudentWorkspace.tsx
//
// YOUR GOAL:
// Combine ALL Day 4 skills into ONE Live Server Monitor Dashboard!
//
// FOLLOW THESE 4 STEPS:
// 1. Add a Theme Context (Light/Dark) with a toggle button.
// 2. Use `useReducer` to manage `metrics: number[]` and `streaming: boolean`.
// 3. Use `useEffect` + `setInterval` (with `clearInterval` cleanup!) to push new ticks.
// 4. Compute Average/Peak with `useMemo` and render a live SVG Bar Chart!
// ============================================================================

import React, { createContext, useContext, useReducer, useEffect, useMemo, useState } from 'react';

// ============================================================================
// STEP 1: Theme Context (Light / Dark)
// ============================================================================
type Theme = 'light' | 'dark';
const ServerThemeContext = createContext<Theme>('light');

// ============================================================================
// STEP 2: Reducer State & Actions (`metrics: number[]` and `streaming: boolean`)
// ============================================================================
interface ServerState {
  metrics: number[];
  streaming: boolean;
}

type ServerAction =
  | { type: 'PUSH_METRIC'; value: number }
  | { type: 'TOGGLE_STREAM' }
  | { type: 'RESET' };

const INITIAL_METRICS = [42, 58, 35, 76, 61, 49];

function serverReducer(state: ServerState, action: ServerAction): ServerState {
  switch (action.type) {
    case 'PUSH_METRIC':
      // Keep the latest 6 CPU/Load readings in a sliding window
      return {
        ...state,
        metrics: [...state.metrics.slice(-5), action.value],
      };
    case 'TOGGLE_STREAM':
      return {
        ...state,
        streaming: !state.streaming,
      };
    case 'RESET':
      return {
        metrics: INITIAL_METRICS,
        streaming: true,
      };
    default:
      return state;
  }
}

// ============================================================================
// Memoized KPI Card consuming Theme Context
// ============================================================================
const MetricCard: React.FC<{ title: string; value: string; accent?: string }> = React.memo(
  ({ title, value, accent = '#38bdf8' }) => {
    const theme = useContext(ServerThemeContext);
    const isDark = theme === 'dark';

    return (
      <div
        style={{
          padding: '12px 16px',
          borderRadius: '10px',
          backgroundColor: isDark ? '#1e293b' : '#f8fafc',
          border: `1px solid ${isDark ? '#334155' : '#cbd5e1'}`,
        }}
      >
        <div style={{ fontSize: '11px', fontWeight: 800, color: accent, letterSpacing: '0.04em' }}>
          {title}
        </div>
        <div style={{ fontSize: '22px', fontWeight: 800, color: isDark ? '#f8fafc' : '#0f172a', marginTop: '4px' }}>
          {value}
        </div>
      </div>
    );
  }
);

// ============================================================================
// Main Workspace Component
// ============================================================================
export const Mod10_StudentWorkspace: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [state, dispatch] = useReducer(serverReducer, {
    metrics: INITIAL_METRICS,
    streaming: true,
  });

  // ==========================================================================
  // STEP 3: Live Stream with `useEffect` + `setInterval` + `clearInterval`
  // ==========================================================================
  useEffect(() => {
    if (!state.streaming) return;

    const intervalId = setInterval(() => {
      // Simulate server CPU load percentage (20% to 95%)
      const nextCpuLoad = Math.floor(Math.random() * 76) + 20;
      dispatch({ type: 'PUSH_METRIC', value: nextCpuLoad });
    }, 1200);

    // Cleanup prevents duplicate timers when pausing or unmounting
    return () => clearInterval(intervalId);
  }, [state.streaming]);

  // ==========================================================================
  // STEP 4A: Memoized Average & Peak Calculations (`useMemo`)
  // ==========================================================================
  const { average, peak } = useMemo(() => {
    if (state.metrics.length === 0) return { average: 0, peak: 0 };
    const total = state.metrics.reduce((acc, val) => acc + val, 0);
    return {
      average: Math.round(total / state.metrics.length),
      peak: Math.max(...state.metrics),
    };
  }, [state.metrics]);

  const isDark = theme === 'dark';
  const currentLoad = state.metrics[state.metrics.length - 1] ?? 0;

  return (
    <ServerThemeContext.Provider value={theme}>
      <div
        style={{
          padding: '18px',
          borderRadius: '12px',
          border: `1px solid ${isDark ? '#334155' : '#cbd5e1'}`, backgroundColor: isDark ? '#0f172a' : '#ffffff', color: isDark ? '#f8fafc' : '#0f172a', fontFamily: 'system-ui, -apple-system, sans-serif', }} > {/* Header & Controls */} <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px', }} > <div> <strong style={{ fontSize: '16px' }}>🖥️ Live Server Load Monitor</strong> <div style={{ fontSize: '12px', color: isDark ? '#94a3b8' : '#64748b' }}> Status: {state.streaming ? '● Streaming live telemetry' : '○ Stream paused'} </div> </div>  <div style={{ display: 'flex', gap: '8px' }}> <button onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#ffffff', fontWeight: 700, cursor: 'pointer', }} > {isDark ? '☀️ Light' : '🌙 Dark'} </button>  <button onClick={() => dispatch({ type: 'TOGGLE_STREAM' })} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', backgroundColor: state.streaming ? '#d97706' : '#16a34a', color: '#ffffff', fontWeight: 700, cursor: 'pointer', }} > {state.streaming ? '⏸️ Pause' : '▶️ Resume'} </button>  <button onClick={() => dispatch({ type: 'RESET' })} style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#0f172a', fontWeight: 700, cursor: 'pointer', }} > Reset </button> </div> </div>  {/* KPI Summary Row */} <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '16px', }} > <MetricCard title="CURRENT CPU" value={`${currentLoad}%`}
            accent={currentLoad > 80 ? '#ef4444' : '#38bdf8'}
          />
          <MetricCard title="AVERAGE LOAD" value={`${average}\%`} /> <MetricCard title="PEAK LOAD" value={`${peak}%`}
            accent={peak > 80 ? '#ef4444' : '#10b981'}
          />
        </div>

        {/* STEP 4B: Live SVG Bar Chart */}
        <svg
          width="100%"
          height="150"
          viewBox="0 0 360 150"
          style={{
            backgroundColor: isDark ? '#1e293b' : '#f8fafc',
            borderRadius: '10px',
            border: `1px solid ${isDark ? '#334155' : '#cbd5e1'}`,
          }}
        >
          {state.metrics.map((metric, idx) => {
            const barHeight = (metric / 100) * 100;
            const xPos = 22 + idx * 55;
            const isCritical = metric > 80;

            return (
              <g key={idx}>
                {/* Numeric Percentage Label */}
                <text
                  x={xPos + 18}
                  y={114 - barHeight}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="bold"
                  fill={isDark ? '#e2e8f0' : '#0f172a'}
                >
                  {metric}%
                </text>

                {/* Animated Metric Bar */}
                <rect
                  x={xPos}
                  y={120 - barHeight}
                  width="36"
                  height={barHeight}
                  rx="5"
                  fill={isCritical ? '#ef4444' : '#38bdf8'}
                  style={{ transition: 'all 0.25s ease' }}
                />

                {/* Tick Index Label */}
                <text
                  x={xPos + 18}
                  y="138"
                  textAnchor="middle"
                  fontSize="10"
                  fill={isDark ? '#94a3b8' : '#475569'}
                >
                  T-{state.metrics.length - 1 - idx}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </ServerThemeContext.Provider>
  );
};

export default Mod10_StudentWorkspace;
