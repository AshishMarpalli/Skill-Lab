// 1. Import React, useState, and useRef (useRef counts renders without triggering extra renders)
import React, { useState, useRef } from 'react';

// 2. NORMAL CHILD (NO React.memo): Re-draws EVERY time the parent updates!
const NormalCard: React.FC<{ route: string; fare: number }> = ({ route, fare }) => {
  const renders = useRef(0);
  renders.current += 1;

  return (
    <div style={{ border: '1px solid #fca5a5', backgroundColor: '#fef2f2', borderRadius: '10px', padding: '14px' }}>
      <div style={{ fontSize: '11px', fontWeight: 800, color: '#b91c1c' }}>❌ WITHOUT React.memo</div>
      <h4 style={{ margin: '6px 0 2px 0' }}>🚌 {route}</h4>
      <div style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}>Bus Fare: ₹{fare} • 18 Seats Left</div>
      <div style={{ fontWeight: 800, color: '#dc2626' }}>Re-rendered: {renders.current} time(s)</div>
    </div>
  );
};

// 3. MEMOIZED CHILD (WITH React.memo): Skips re-drawing unless `route` or `fare` actually changes!
const MemoCard: React.FC<{ route: string; fare: number }> = React.memo(({ route, fare }) => {
  const renders = useRef(0);
  renders.current += 1;

  return (
    <div style={{ border: '1px solid #86efac', backgroundColor: '#f0fdf4', borderRadius: '10px', padding: '14px' }}>
      <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>✅ WITH React.memo</div>
      <h4 style={{ margin: '6px 0 2px 0' }}>🚌 {route}</h4>
      <div style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}>Bus Fare: ₹{fare} • 18 Seats Left</div>
      <div style={{ fontWeight: 800, color: '#16a34a' }}>Re-rendered: {renders.current} time(s)</div>
    </div>
  );
});

export const Mod05_ReactMemoApp: React.FC = () => {
  // 4. Parent-only passenger name input (does NOT change bus route or fare!)
  const [passenger, setPassenger] = useState('');
  const [fare, setFare] = useState(240);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* 5. Typing passenger name ONLY updates parent state */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={passenger}
          onChange={(e) => setPassenger(e.target.value)}
          placeholder="Type Passenger Name (watch render counts below)..."
          style={{ flex: 1, minWidth: '220px', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
        />
        <button
          onClick={() => setFare((f) => (f === 240 ? 290 : 240))}
          style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          Change Bus Fare (₹{fare})
        </button>
      </div>

      {/* 6. Side-by-side comparison */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        <NormalCard route="Bengaluru → Mysuru Express" fare={fare} />
        <MemoCard route="Bengaluru → Mysuru Express" fare={fare} />
      </div>
    </div>
  );
};
