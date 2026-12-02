import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 03: STUDENT WORKSPACE
// State Management with useState, batching, and immutable updates.
// ============================================================================

interface BusState {
  passengers: number;
  capacity: number;
  stopsCompleted: number;
}

const colors = {
  slate900: '#0f172a',
  slate700: '#334155',
  slate500: '#64748b',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  white: '#ffffff',
  amber: '#f59e0b',
  blue: '#2563eb',
  green: '#16a34a',
  red: '#dc2626',
  emerald100: '#dcfce7',
  emerald700: '#15803d',
  rose100: '#ffe4e6',
  rose700: '#be123c'
};

const actionBase: React.CSSProperties = {
  padding: '10px 14px',
  borderRadius: '10px',
  border: 'none',
  color: colors.white,
  fontWeight: 700,
  fontSize: '13px',
  cursor: 'pointer'
};

const metricCardBase: React.CSSProperties = {
  border: `1px solid ${colors.slate200}`,
  borderRadius: '10px',
  backgroundColor: colors.white,
  padding: '10px 12px'
};

const Mod03_StudentWorkspace: React.FC = () => {
  const [bus, setBus] = useState<BusState>({
    passengers: 18,
    capacity: 50,
    stopsCompleted: 3
  });

  const [routeLog, setRouteLog] = useState<string[]>([
    'Route 07 Live: Departed Kengeri Satellite Town Stop'
  ]);

  const addLog = (text: string) => {
    setRouteLog((prev) => [text, ...prev.slice(0, 5)]);
  };

  const handleSingleBoard = () => {
    if (bus.passengers >= bus.capacity) return;

    setBus((prev) => {
      if (prev.passengers >= prev.capacity) return prev;
      return {
        ...prev,
        passengers: prev.passengers + 1
      };
    });
    addLog('🎒 +1 Student boarded at Stop');
  };

  // Demonstrates the batching pitfall with direct snapshot updates.
  const handleBuggyGroupBatch = () => {
    if (bus.passengers >= bus.capacity) return;

    setBus({ ...bus, passengers: Math.min(bus.capacity, bus.passengers + 1) });
    setBus({ ...bus, passengers: Math.min(bus.capacity, bus.passengers + 1) });
    setBus({ ...bus, passengers: Math.min(bus.capacity, bus.passengers + 1) });
    addLog('⚠️ Buggy +3 Batch clicked: Snapshot stayed frozen, only +1 boarded!');
  };

  const handleFixedGroupBatch = () => {
    if (bus.passengers >= bus.capacity) return;

    const boardOne = (prev: BusState): BusState =>
      prev.passengers < prev.capacity
        ? { ...prev, passengers: prev.passengers + 1 }
        : prev;

    setBus(boardOne);
    setBus(boardOne);
    setBus((prev) => {
      const updated = boardOne(prev);
      return { ...updated, stopsCompleted: updated.stopsCompleted + 1 };
    });

    addLog('✅ Functional (prev => ...) +3 Batch: Group of 3 boarded (+3)!');
  };

  const handleAlight = () => {
    if (bus.passengers <= 0) return;

    setBus((prev) => {
      if (prev.passengers <= 0) return prev;
      return {
        ...prev,
        passengers: prev.passengers - 1,
        stopsCompleted: prev.stopsCompleted + 1
      };
    });
    addLog('🚏 -1 Student got off at Campus Gate');
  };

  const handleReset = () => {
    setBus({ passengers: 0, capacity: 50, stopsCompleted: 0 });
    setRouteLog(['Route Reset: Empty bus parked at SJBIT Depot (0/50)']);
  };

  const seatsAvailable = bus.capacity - bus.passengers;
  const isFull = bus.passengers >= bus.capacity;
  const occupancyPercent = Math.min(100, Math.round((bus.passengers / bus.capacity) * 100));

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        background: 'linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)',
        border: `1px solid ${colors.slate200}`,
        borderRadius: '16px',
        padding: '16px'
      }}
    >
      <div
        style={{
          backgroundColor: colors.slate900,
          color: colors.white,
          borderRadius: '14px',
          padding: '16px 18px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
          border: `1px solid ${colors.slate700}`
        }}
      >
        <div>
          <div style={{ fontSize: '11px', color: '#fcd34d', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            SJBIT Shuttle Tracker
          </div>
          <div style={{ fontSize: '30px', fontWeight: 800, marginTop: '4px', lineHeight: 1.1 }}>
            {bus.passengers}{' '}
            <span style={{ fontSize: '17px', color: '#cbd5e1' }}>/ {bus.capacity} seats</span>
          </div>
          <div style={{ marginTop: '8px', fontSize: '12px', color: '#93c5fd' }}>
            Live occupancy: {occupancyPercent}%
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
          <div style={{ fontSize: '12px', color: '#cbd5e1' }}>
            Stops completed: <strong style={{ color: colors.white }}>{bus.stopsCompleted}</strong>
          </div>
          <div
            style={{
              fontSize: '18px',
              fontWeight: 800,
              color: isFull ? '#fca5a5' : '#86efac'
            }}
          >
            {isFull ? 'Bus Full' : `${seatsAvailable} seats free`}
          </div>
          <div
            style={{
              height: '10px',
              borderRadius: '999px',
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                width: `${occupancyPercent}%`,
                height: '100%',
                background: isFull
                  ? 'linear-gradient(90deg, #fb7185 0%, #f43f5e 100%)'
                  : 'linear-gradient(90deg, #34d399 0%, #22c55e 100%)',
                transition: 'width 220ms ease'
              }}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '10px'
        }}
      >
        <button
          onClick={handleSingleBoard}
          disabled={isFull}
          style={{
            ...actionBase,
            backgroundColor: isFull ? '#cbd5e1' : colors.blue,
            color: isFull ? colors.slate500 : colors.white,
            cursor: isFull ? 'not-allowed' : 'pointer'
          }}
        >
          🎒 +1 Board
        </button>

        <button
          onClick={handleBuggyGroupBatch}
          disabled={isFull}
          style={{
            ...actionBase,
            backgroundColor: isFull ? '#cbd5e1' : '#ea580c',
            color: isFull ? colors.slate500 : colors.white,
            cursor: isFull ? 'not-allowed' : 'pointer'
          }}
        >
          ⚠️ Buggy +3 Batch (Direct x3)
        </button>

        <button
          onClick={handleFixedGroupBatch}
          disabled={isFull}
          style={{
            ...actionBase,
            backgroundColor: isFull ? '#cbd5e1' : colors.green,
            color: isFull ? colors.slate500 : colors.white,
            cursor: isFull ? 'not-allowed' : 'pointer'
          }}
        >
          ✅ Fixed +3 Batch (Functional x3)
        </button>

        <button
          onClick={handleAlight}
          disabled={bus.passengers <= 0}
          style={{
            ...actionBase,
            backgroundColor: bus.passengers <= 0 ? '#cbd5e1' : colors.red,
            color: bus.passengers <= 0 ? colors.slate500 : colors.white,
            cursor: bus.passengers <= 0 ? 'not-allowed' : 'pointer'
          }}
        >
          🚏 -1 Alight
        </button>

        <button
          onClick={handleReset}
          style={{
            ...actionBase,
            border: `1px solid ${colors.slate200}`,
            backgroundColor: colors.white,
            color: colors.slate700,
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          🔄 Reset Route
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '8px'
        }}
      >
        <div style={metricCardBase}>
          <div style={{ fontSize: '11px', color: colors.slate500, textTransform: 'uppercase', fontWeight: 700 }}>
            Occupancy
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: colors.slate900 }}>{occupancyPercent}%</div>
        </div>
        <div style={metricCardBase}>
          <div style={{ fontSize: '11px', color: colors.slate500, textTransform: 'uppercase', fontWeight: 700 }}>
            Seats Free
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: colors.slate900 }}>{seatsAvailable}</div>
        </div>
        <div style={metricCardBase}>
          <div style={{ fontSize: '11px', color: colors.slate500, textTransform: 'uppercase', fontWeight: 700 }}>
            Stops
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: colors.slate900 }}>{bus.stopsCompleted}</div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: colors.slate100,
          border: `1px solid ${colors.slate200}`,
          borderRadius: '12px',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 800, color: colors.slate700 }}>
          📡 Live Stop-by-Stop Log
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {routeLog.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: '13px',
                color: colors.slate900,
                backgroundColor: colors.white,
                padding: '6px 10px',
                borderRadius: '6px',
                border: `1px solid ${colors.slate200}`
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: '2px',
            borderRadius: '8px',
            padding: '8px 10px',
            fontSize: '12px',
            fontWeight: 700,
            backgroundColor: isFull ? colors.rose100 : colors.emerald100,
            color: isFull ? colors.rose700 : colors.emerald700,
            border: `1px solid ${isFull ? '#fecdd3' : '#bbf7d0'}`
          }}
        >
          {isFull
            ? 'Capacity reached. Use "-1 Alight" before adding more.'
            : 'Fleet status healthy. You can board more students safely.'}
        </div>
      </div>
    </div>
  );
};

export default Mod03_StudentWorkspace;
