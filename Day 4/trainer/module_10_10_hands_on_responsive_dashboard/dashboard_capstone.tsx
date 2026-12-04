/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 10: Hands-on Capstone: Production Analytics Dashboard with Context & Charts
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 4 - Module 10: Capstone Responsive Enterprise Dashboard
// [Step 2]: Imports React core library so this file understands JSX syntax and components.
import React, { useState } from 'react';

// [Step 4]: Declares React Functional Component 'EnterpriseDashboard' with typed props.
export const EnterpriseDashboard: React.FC = () => {
  // [Step 5]: useState() creates state variable 'filter'. When changed, React automatically re-renders the UI.
  const [filter, setFilter] = useState<'24h' | '7d' | '30d'>('7d');
  const metrics = [
    { title: 'Total Ingested Telemetry', value: '412,890', change: '+14%' },
    { title: 'System Uptime SLA', value: '99.98%', change: 'Optimal' },
    { title: 'Triage Queue Latency', value: '184ms', change: '-22ms' },
    { title: 'Active Node Clusters', value: '19 / 19', change: '100%' }
  ];

  // [Step 13]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '24px', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: '#0f172a' }}>SJBIT Operations Intelligence</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b' }}>Advanced Frontend Engineering Workshop - ParvaM</p>
        </div>
        <div>
          // [Step 21]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setFilter('24h')} style={{ fontWeight: filter === '24h' ? 'bold' : 'normal' }}>24 Hours</button>
          // [Step 22]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setFilter('7d')} style={{ fontWeight: filter === '7d' ? 'bold' : 'normal', margin: '0 8px' }}>7 Days</button>
          // [Step 23]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setFilter('30d')} style={{ fontWeight: filter === '30d' ? 'bold' : 'normal' }}>30 Days</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {metrics.map((m, idx) => (
          <div key={idx} style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ fontSize: '13px', color: '#64748b' }}>{m.title}</span>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', margin: '8px 0' }}>{m.value}</div>
            <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 'bold' }}>{m.change}</span>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <h4 style={{ margin: '0 0 16px 0' }}>Telemetry Throughput Trend ({filter})</h4>
        <div style={{ height: '160px', display: 'flex', alignItems: 'flex-end', gap: '20px', paddingBottom: '16px', borderBottom: '1px solid #cbd5e1' }}>
          {[60, 85, 45, 95, 110, 75, 130].map((h, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '100%', height: `${h}px`, background: '#2563eb', borderRadius: '4px' }}></div>
              <span style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>Day {i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default EnterpriseDashboard;
