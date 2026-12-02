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

export const Mod03_StudentWorkspace: React.FC = () => {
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '18px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ fontSize: '12px', color: '#fbbf24', fontWeight: 800, textTransform: 'uppercase' }}>
            🚌 SJBIT Shuttle Tracker - Live Occupancy
          </div>
          <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '4px' }}>
            {bus.passengers}{' '}
            <span style={{ fontSize: '18px', color: '#94a3b8' }}>/ {bus.capacity} Seats</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            Stops: <strong style={{ color: '#fff' }}>{bus.stopsCompleted}</strong>
          </div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: isFull ? '#f87171' : '#4ade80', marginTop: '4px' }}>
            {isFull ? 'BUS FULL' : `${seatsAvailable} Free`}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={handleSingleBoard}
          disabled={isFull}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isFull ? '#cbd5e1' : '#2563eb',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: isFull ? 'not-allowed' : 'pointer'
          }}
        >
          🎒 +1 Board
        </button>

        <button
          onClick={handleBuggyGroupBatch}
          disabled={isFull}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isFull ? '#cbd5e1' : '#ea580c',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: isFull ? 'not-allowed' : 'pointer'
          }}
        >
          ⚠️ Buggy +3 Batch (Direct x3)
        </button>

        <button
          onClick={handleFixedGroupBatch}
          disabled={isFull}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isFull ? '#cbd5e1' : '#16a34a',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: isFull ? 'not-allowed' : 'pointer'
          }}
        >
          ✅ Fixed +3 Batch (Functional x3)
        </button>

        <button
          onClick={handleAlight}
          disabled={bus.passengers <= 0}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: bus.passengers <= 0 ? '#cbd5e1' : '#dc2626',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: bus.passengers <= 0 ? 'not-allowed' : 'pointer'
          }}
        >
          🚏 -1 Alight
        </button>

        <button
          onClick={handleReset}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#fff',
            color: '#334155',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset Route
        </button>
      </div>

      <div
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          padding: '14px 16px'
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 800, color: '#475569', marginBottom: '8px' }}>
          📡 Live Stop-by-Stop Log
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {routeLog.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: '13px',
                color: '#1e293b',
                backgroundColor: '#fff',
                padding: '6px 10px',
                borderRadius: '6px',
                border: '1px solid #e2e8f0'
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
