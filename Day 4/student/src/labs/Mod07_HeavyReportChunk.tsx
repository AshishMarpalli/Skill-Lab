// This heavy report file is ONLY downloaded when the user clicks "Load Heavy Reports (Lazy)"!
import React, { useState } from 'react';

const PLACEMENT_DATA = [
  { branch: 'CSE', students: 180, placed: 164, avgPkg: '₹7.8 LPA', topPkg: '₹24.0 LPA' },
  { branch: 'ISE', students: 120, placed: 106, avgPkg: '₹7.1 LPA', topPkg: '₹19.5 LPA' },
  { branch: 'AI & ML', students: 60, placed: 54, avgPkg: '₹7.5 LPA', topPkg: '₹21.0 LPA' },
  { branch: 'ECE', students: 120, placed: 88, avgPkg: '₹5.6 LPA', topPkg: '₹14.0 LPA' }
];

const Mod07_HeavyReportChunk: React.FC = () => {
  const [selectedBranch, setSelectedBranch] = useState<string>('ALL');

  const rows = selectedBranch === 'ALL' ? PLACEMENT_DATA : PLACEMENT_DATA.filter((r) => r.branch === selectedBranch);
  const totalPlaced = rows.reduce((s, r) => s + r.placed, 0);
  const totalStudents = rows.reduce((s, r) => s + r.students, 0);
  const rate = Math.round((totalPlaced / totalStudents) * 100);

  return (
    <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #86efac', borderRadius: '12px', padding: '18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <div>
          <h4 style={{ margin: '0 0 2px 0', color: '#15803d', fontSize: '16px' }}>📊 SJBIT Placement &amp; Analytics Report (Lazy Chunk Loaded!)</h4>
          <div style={{ fontSize: '12px', color: '#166534' }}>Downloaded on demand only when you opened this tab!</div>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['ALL', 'CSE', 'ISE', 'AI & ML', 'ECE'].map((b) => (
            <button
              key={b}
              onClick={() => setSelectedBranch(b)}
              style={{
                padding: '5px 10px',
                borderRadius: '6px',
                border: '1px solid #86efac',
                backgroundColor: selectedBranch === b ? '#16a34a' : '#ffffff',
                color: selectedBranch === b ? '#ffffff' : '#15803d',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Real KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px', marginBottom: '14px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '10px 14px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>TOTAL PLACED</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>{totalPlaced} / {totalStudents}</div>
        </div>
        <div style={{ backgroundColor: '#ffffff', padding: '10px 14px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>PLACEMENT RATE</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#16a34a' }}>{rate}%</div>
        </div>
        <div style={{ backgroundColor: '#ffffff', padding: '10px 14px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>TOP RECRUITERS</div>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>TCS • Infosys • Zoho</div>
        </div>
      </div>

      {/* Department Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#dcfce7', color: '#14532d', textAlign: 'left' }}>
              <th style={{ padding: '8px 12px' }}>Branch</th>
              <th style={{ padding: '8px 12px' }}>Placed</th>
              <th style={{ padding: '8px 12px' }}>Avg Package</th>
              <th style={{ padding: '8px 12px' }}>Highest</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.branch} style={{ borderTop: '1px solid #e2e8f0' }}>
                <td style={{ padding: '8px 12px', fontWeight: 800 }}>{r.branch}</td>
                <td style={{ padding: '8px 12px' }}>{r.placed} / {r.students}</td>
                <td style={{ padding: '8px 12px', color: '#16a34a', fontWeight: 700 }}>{r.avgPkg}</td>
                <td style={{ padding: '8px 12px', fontWeight: 700 }}>{r.topPkg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Mod07_HeavyReportChunk;
