// ============================================================================
// DAY 3 • MODULE 05 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod05_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Scholarship Notice Viewer" that handles all 4 UI states cleanly!
//
// FOLLOW THESE 4 STEPS:
// 1. Create ONE status state:
//    const [status, setStatus] = useState<'loading' | 'empty' | 'error' | 'success'>('success');
//
// 2. Add 4 test buttons at the top (Loading, Empty, Error, Success).
//
// 3. Render a different screen for each status:
//    - 'loading' -> Show 2–3 grey placeholder skeleton boxes
//    - 'empty'   -> Show "No Scholarships Available Right Now"
//    - 'error'   -> Show red error message + a "Retry" button that sets status to 'loading' then 'success'
//    - 'success' -> Show 2–3 scholarship cards!
//
// 4. Make sure NEVER two states appear at the same time!
// ============================================================================

import React, { useState } from 'react';

type UiStatus = 'loading' | 'empty' | 'error' | 'success';

const SCHOLARSHIPS = [
  {
    id: 1,
    title: 'National Merit STEM Scholarship',
    provider: 'Ministry of Education',
    amount: '₹50,000/yr',
    deadline: 'Dec 20, 2026',
  },
  {
    id: 2,
    title: 'Women in Tech Fellowship',
    provider: 'Infosys Foundation',
    amount: '₹75,000/yr',
    deadline: 'Jan 15, 2027',
  },
  {
    id: 3,
    title: 'First-Generation Scholar Grant',
    provider: 'Tata Trusts',
    amount: '₹60,000/yr',
    deadline: 'Feb 01, 2027',
  },
];

export const Mod05_StudentWorkspace: React.FC = () => {
  // 1. Create ONE status state
  const [status, setStatus] = useState<UiStatus>('success');

  // Helper to simulate loading before showing success data
  const triggerLoadingThenSuccess = () => {
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
      <h3 style={{ margin: '0 0 12px 0', color: '#0f172a' }}>🎓 Scholarship Notice Viewer</h3>

      {/* 2. Add 4 test buttons at the top */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <button
          onClick={() => setStatus('loading')}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: status === 'loading' ? '#2563eb' : '#f8fafc',
            color: status === 'loading' ? '#fff' : '#334155',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          ⏳ Loading
        </button>

        <button
          onClick={() => setStatus('empty')}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: status === 'empty' ? '#7c3aed' : '#f8fafc',
            color: status === 'empty' ? '#fff' : '#334155',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          📭 Empty
        </button>

        <button
          onClick={() => setStatus('error')}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: status === 'error' ? '#dc2626' : '#fef2f2',
            color: status === 'error' ? '#fff' : '#b91c1c',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          ❌ Error
        </button>

        <button
          onClick={triggerLoadingThenSuccess}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #86efac',
            backgroundColor: status === 'success' ? '#16a34a' : '#f0fdf4',
            color: status === 'success' ? '#fff' : '#15803d',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          ✅ Success
        </button>
      </div>

      {/* 3 & 4. Render ONLY ONE screen at a time based on status */}

      {/* LOADING STATE */}
      {status === 'loading' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {[1, 2, 3].map((box) => (
            <div
              key={box}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '14px',
                backgroundColor: '#f8fafc',
              }}
            >
              <div style={{ height: '14px', width: '45%', backgroundColor: '#cbd5e1', borderRadius: '4px', marginBottom: '10px' }} />
              <div style={{ height: '16px', width: '80%', backgroundColor: '#cbd5e1', borderRadius: '4px', marginBottom: '8px' }} />
              <div style={{ height: '12px', width: '60%', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '8px' }} />
              <div style={{ height: '12px', width: '40%', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
            </div>
          ))}
        </div>
      )}

      {/* EMPTY STATE */}
      {status === 'empty' && (
        <div
          style={{
            textAlign: 'center',
            padding: '28px',
            backgroundColor: '#f8fafc',
            border: '1px dashed #cbd5e1',
            borderRadius: '10px',
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>📭</div>
          <h4 style={{ margin: '0 0 6px 0', color: '#1e293b' }}>No Scholarships Available Right Now</h4>
          <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#475569' }}>
            New notices are posted every week. Check back soon or refresh the list.
          </p>
          <button
            onClick={triggerLoadingThenSuccess}
            style={{
              padding: '7px 14px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            🔄 Refresh Notices
          </button>
        </div>
      )}

      {/* ERROR STATE */}
      {status === 'error' && (
        <div
          style={{
            textAlign: 'center',
            padding: '28px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '10px',
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>⚠️</div>
          <h4 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>Failed to Load Scholarship Notices</h4>
          <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
            Unable to connect to the scholarship portal. Please try again.
          </p>
          <button
            onClick={triggerLoadingThenSuccess}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#dc2626',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            🔄 Retry
          </button>
        </div>
      )}

      {/* SUCCESS STATE */}
      {status === 'success' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {SCHOLARSHIPS.map((item) => (
            <div
              key={item.id}
              style={{
                border: '1px solid #bbf7d0',
                borderRadius: '10px',
                padding: '14px',
                backgroundColor: '#f0fdf4',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>ACCEPTING APPLICATIONS</div>
              <div style={{ fontSize: '15px', fontWeight: 800, margin: '4px 0', color: '#0f172a' }}>{item.title}</div>
              <div style={{ fontSize: '13px', color: '#334155' }}>{item.provider}</div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#16a34a', marginTop: '6px' }}>{item.amount}</div>
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Deadline: {item.deadline}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};