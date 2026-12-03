// ============================================================================
// DAY 3 • MODULE 04 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod04_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "College Bus Status Fetcher" using async/await + try/catch/finally!
//
// FOLLOW THESE 4 STEPS:
// 1. Create 3 states:
//    - buses (array of { id: number; route: string; status: string })
//    - loading (boolean)
//    - error (string)
//
// 2. Write an async function `fetchBuses(shouldFail = false)` that:
//    - Sets loading = true and error = ''
//    - Uses try { ... } catch (err) { ... } finally { setLoading(false); }
//    - Waits 500ms (using setTimeout inside a Promise) and either returns 3 buses
//      OR throws an Error('Server offline!') when shouldFail is true.
//
// 3. Call fetchBuses(false) once on load using useEffect(() => { ... }, []).
//
// 4. Add 2 buttons: "🔄 Refresh Buses" and "💥 Test Error (500)" so you can see
//    loading -> success AND loading -> error -> finally!
// ============================================================================

// 1. Import useState (memory) and useEffect (runs code when component loads)
import React, { useState, useEffect } from 'react';

// 2. Shape of one Bus item
interface Bus {
  id: number;
  route: string;
  status: string;
}

// 3. Simulated backend API (waits 500ms and either resolves 3 buses or rejects with an error)
const fakeBusApi = (shouldFail: boolean): Promise<Bus[]> =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Server offline!'));
      } else {
        resolve([
          { id: 1, route: 'Route 101 • North Gate Express', status: 'On Time (ETA 6 mins)' },
          { id: 2, route: 'Route 204 • City Library Loop', status: 'Delayed by 8 mins' },
          { id: 3, route: 'Route 309 • Tech Park & Hostel', status: 'Arriving Now' },
        ]);
      }
    }, 500);
  });

export const Mod04_StudentWorkspace: React.FC = () => {
  // 4. Required 3 states: buses array, loading boolean, and error string
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // 5. Async function using try / catch / finally
  const fetchBuses = async (shouldFail = false) => {
    setLoading(true);
    setError('');

    try {
      const data = await fakeBusApi(shouldFail);
      setBuses(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
    } finally {
      // Always runs whether try succeeded or catch ran
      setLoading(false);
    }
  };

  // 6. Trigger initial bus fetch once when the component mounts
  useEffect(() => {
    fetchBuses(false);
  }, []);

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
      {/* 7. Action buttons to test success vs. error flow */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <button
          onClick={() => fetchBuses(false)}
          disabled={loading}
          style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          🔄 Refresh Buses
        </button>
        <button
          onClick={() => fetchBuses(true)}
          disabled={loading}
          style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #fca5a5', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: 700, cursor: 'pointer' }}
        >
          💥 Test Error (500)
        </button>
      </div>

      {/* 8. Conditional UI for loading, error, and bus list */}
      <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px' }}>
        <div style={{ fontSize: '12px', fontWeight: 800, color: '#475569', marginBottom: '10px' }}>
          COLLEGE BUS STATUS BOARD
        </div>

        {loading ? (
          <div style={{ color: '#2563eb', fontWeight: 700 }}>
            ⏳ Fetching latest bus locations...
          </div>
        ) : error ? (
          <div style={{ color: '#dc2626', fontWeight: 700 }}>
            ❌ {error}
          </div>
        ) : buses.length === 0 ? (
          <div style={{ color: '#64748b', fontSize: '13.5px' }}>
            No bus updates available right now.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {buses.map((bus) => (
              <div
                key={bus.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: '#fff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  fontSize: '13.5px',
                }}
              >
                <span style={{ fontWeight: 700, color: '#0f172a' }}>{bus.route}</span>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#2563eb' }}>{bus.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};