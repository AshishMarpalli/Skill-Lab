// 1. Import React hooks (Context, Reducer, Memo, Effect)
import React, { createContext, useContext, useReducer, useMemo, useEffect, useState } from 'react';

// 2. Global Theme Context (Mod 2)
const DashThemeContext = createContext<'light' | 'dark'>('light');

interface Reading {
  time: string;
  kw: number;
}

// 3. Reducer State & Actions (Mod 4)
interface DashState {
  readings: Reading[];
  streaming: boolean;
}
type DashAction = { type: 'PUSH_TICK'; reading: Reading } | { type: 'TOGGLE_STREAM' } | { type: 'RESET' };

const INITIAL_READINGS: Reading[] = [
  { time: '09:00', kw: 44 },
  { time: '09:05', kw: 58 },
  { time: '09:10', kw: 66 },
  { time: '09:15', kw: 52 },
  { time: '09:20', kw: 74 },
  { time: '09:25', kw: 61 }
];

function dashReducer(state: DashState, action: DashAction): DashState {
  switch (action.type) {
    case 'PUSH_TICK':
      return { ...state, readings: [...state.readings.slice(-5), action.reading] };
    case 'TOGGLE_STREAM':
      return { ...state, streaming: !state.streaming };
    case 'RESET':
      return { readings: INITIAL_READINGS, streaming: true };
    default:
      return state;
  }
}

// 4. Memoized Atomic KPI Card (Mod 1 + Mod 5)
const KpiCard: React.FC<{ label: string; value: string }> = React.memo(({ label, value }) => {
  const theme = useContext(DashThemeContext);
  const dark = theme === 'dark';
  return (
    <div style={{ padding: '12px 14px', borderRadius: '10px', backgroundColor: dark ? '#1e293b' : '#f8fafc', border: '1px solid #cbd5e1' }}>
      <div style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8' }}>{label}</div>
      <div style={{ fontSize: '20px', fontWeight: 800, color: dark ? '#ffffff' : '#0f172a' }}>{value}</div>
    </div>
  );
});

export const Mod10_Day4CapstoneApp: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [state, dispatch] = useReducer(dashReducer, {
    readings: INITIAL_READINGS,
    streaming: true
  });

  // 5. Real-time campus solar & power stream (Mod 9)
  useEffect(() => {
    if (!state.streaming) return;
    const id = setInterval(() => {
      const now = new Date();
      const time = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      dispatch({
        type: 'PUSH_TICK',
        reading: { time, kw: Math.floor(Math.random() * 60) + 30 }
      });
    }, 1300);
    return () => clearInterval(id);
  }, [state.streaming]);

  // 6. Memoized KPI calculations (Mod 6)
  const { avg, peak } = useMemo(() => {
    const sum = state.readings.reduce((a, b) => a + b.kw, 0);
    return {
      avg: Math.round(sum / state.readings.length),
      peak: Math.max(...state.readings.map((r) => r.kw))
    };
  }, [state.readings]);

  const dark = theme === 'dark';
  const latestKw = state.readings[state.readings.length - 1]?.kw ?? 0;

  return (
    <DashThemeContext.Provider value={theme}>
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: dark ? '#0f172a' : '#ffffff', color: dark ? '#ffffff' : '#0f172a' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <strong>⚡ SJBIT Campus Solar &amp; Power Monitor</strong>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              {dark ? '☀️ Light' : '🌙 Dark'}
            </button>
            <button onClick={() => dispatch({ type: 'TOGGLE_STREAM' })} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', backgroundColor: state.streaming ? '#d97706' : '#16a34a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              {state.streaming ? '⏸️ Pause' : '▶️ Resume'}
            </button>
            <button onClick={() => dispatch({ type: 'RESET' })} style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#0f172a', fontWeight: 700, cursor: 'pointer' }}>
              Reset
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px', marginBottom: '14px' }}>
          <KpiCard label="LIVE POWER" value={`${latestKw} kW`} />
          <KpiCard label="AVERAGE" value={`${avg} kW`} />
          <KpiCard label="PEAK LOAD" value={`${peak} kW`} />
        </div>

        <svg width="100%" height="145" viewBox="0 0 360 145" style={{ backgroundColor: dark ? '#1e293b' : '#f8fafc', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
          {state.readings.map((r, idx) => {
            const h = (r.kw / 100) * 95;
            const x = 20 + idx * 55;
            return (
              <g key={idx}>
                <text x={x + 18} y={110 - h} textAnchor="middle" fontSize="10" fontWeight="bold" fill={dark ? '#e2e8f0' : '#0f172a'}>{r.kw}</text>
                <rect x={x} y={115 - h} width="36" height={h} rx="5" fill={r.kw > 75 ? '#ef4444' : '#38bdf8'} style={{ transition: 'all 0.25s ease' }} />
                <text x={x + 18} y="135" textAnchor="middle" fontSize="10" fill={dark ? '#cbd5e1' : '#334155'}>{r.time}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </DashThemeContext.Provider>
  );
};
