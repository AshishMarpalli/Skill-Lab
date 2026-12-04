// 1. Import React and useState
import React, { useState } from 'react';

interface BranchMetric {
  name: string;
  rate: number; // Placement % (0 to 100)
  color: string;
}

export const Mod08_SvgChartsApp: React.FC = () => {
  // 2. Real SJBIT department placement percentages in state
  const [branches, setBranches] = useState<BranchMetric[]>([
    { name: 'CSE', rate: 91, color: '#2563eb' },
    { name: 'ISE', rate: 88, color: '#16a34a' },
    { name: 'AI&ML', rate: 90, color: '#7c3aed' },
    { name: 'ECE', rate: 74, color: '#ea580c' }
  ]);

  // 3. Calculate KPI stats directly from state
  const avg = Math.round(branches.reduce((sum, s) => sum + s.rate, 0) / branches.length);
  const highest = Math.max(...branches.map((s) => s.rate));

  // 4. Update one branch's percentage safely between 10 and 100
  const adjustRate = (idx: number, delta: number) => {
    setBranches((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, rate: Math.min(100, Math.max(10, s.rate + delta)) } : s))
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* 5. KPI Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
        <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#1d4ed8' }}>AVG PLACEMENT %</div>
          <div style={{ fontSize: '22px', fontWeight: 800 }}>{avg}%</div>
        </div>
        <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>TOP BRANCH %</div>
          <div style={{ fontSize: '22px', fontWeight: 800 }}>{highest}%</div>
        </div>
      </div>

      {/* 6. Live SVG Bar Chart */}
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
        <svg width="100%" height="180" viewBox="0 0 400 180" style={{ display: 'block' }}>
          {branches.map((s, idx) => {
            const barHeight = (s.rate / 100) * 120;
            const x = 35 + idx * 90;
            const y = 140 - barHeight;
            return (
              <g key={s.name}>
                <text x={x + 25} y={y - 6} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0f172a">
                  {s.rate}%
                </text>
                <rect x={x} y={y} width="50" height={barHeight} rx="6" fill={s.color} style={{ transition: 'all 0.2s ease' }} />
                <text x={x + 25} y="165" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#334155">
                  {s.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 7. Interactive +/- Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '8px' }}>
        {branches.map((s, idx) => (
          <div key={s.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }}>
            <strong>{s.name}</strong>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button onClick={() => adjustRate(idx, -5)} style={{ padding: '3px 9px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer', fontWeight: 700 }}>-5</button>
              <button onClick={() => adjustRate(idx, 5)} style={{ padding: '3px 9px', borderRadius: '6px', border: 'none', backgroundColor: s.color, color: '#fff', cursor: 'pointer', fontWeight: 700 }}>+5</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
