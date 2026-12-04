// 1. Import useState (store rolling feed + running flag) and useEffect (timer + cleanup)
import React, { useState, useEffect } from 'react';

interface Tick {
  id: number;
  time: string;
  cpu: number;
  activeUsers: number;
  latencyMs: number;
}

export const Mod09_LiveStreamApp: React.FC = () => {
  // 2. Store whether the live stream is running or paused
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  // 3. Store rolling window of recent campus lab server telemetry ticks
  const [ticks, setTicks] = useState<Tick[]>([
    { id: 1, time: 'Initial', cpu: 42, activeUsers: 78, latencyMs: 24 }
  ]);

  // 4. Start auto-polling every 1200ms ONLY when isStreaming is true
  useEffect(() => {
    if (!isStreaming) return;

    const timerId = setInterval(() => {
      const nextTick: Tick = {
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
        cpu: Math.floor(Math.random() * 58) + 28,
        activeUsers: Math.floor(Math.random() * 45) + 60,
        latencyMs: Math.floor(Math.random() * 40) + 14
      };
      // 5. Keep ONLY the latest 6 ticks using .slice(0, 6) so memory never grows forever!
      setTicks((prev) => [nextTick, ...prev].slice(0, 6));
    }, 1200);

    // 6. CRITICAL CLEANUP: Stop old timer when paused or leaving the page
    return () => clearInterval(timerId);
  }, [isStreaming]);

  const latest = ticks[0];

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
      {/* 7. Stream Controls + Live Status Pill */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 800,
              backgroundColor: isStreaming ? '#dcfce7' : '#fef3c7',
              color: isStreaming ? '#15803d' : '#92400e'
            }}
          >
            {isStreaming ? '🟢 LIVE LAB TELEMETRY (1.2s)' : '⏸️ PAUSED'}
          </span>
          {latest && (
            <span style={{ fontSize: '13.5px', fontWeight: 700 }}>
              CPU: {latest.cpu}% • Users: {latest.activeUsers} • Ping: {latest.latencyMs}ms
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setIsStreaming((s) => !s)}
            style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', backgroundColor: isStreaming ? '#d97706' : '#16a34a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
          >
            {isStreaming ? '⏸️ Pause Stream' : '▶️ Resume Stream'}
          </button>
          <button
            onClick={() => setTicks([])}
            style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontWeight: 700, cursor: 'pointer' }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* 8. Rolling Window Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {ticks.length === 0 ? (
          <div style={{ color: '#64748b', fontSize: '13.5px' }}>Waiting for next tick...</div>
        ) : (
          ticks.map((t) => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', padding: '8px 12px', borderRadius: '8px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', fontSize: '13px' }}>
              <span style={{ fontFamily: 'Consolas, monospace', color: '#475569' }}>{t.time}</span>
              <span>Active Students: <strong>{t.activeUsers}</strong></span>
              <span>Ping: <strong>{t.latencyMs}ms</strong></span>
              <strong style={{ color: t.cpu > 70 ? '#dc2626' : '#16a34a' }}>CPU: {t.cpu}%</strong>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
