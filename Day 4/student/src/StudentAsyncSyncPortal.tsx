import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 03: Asynchronous JavaScript (Promises & Async/Await)
// Directly incorporates Module 1 (Student State) & Module 2 (Roster Spread)
// ============================================================================

export interface StudentRecord {
  id: string;
  name: string;
  dept: string;
  attendance: number;
  status: string;
}

export function StudentAsyncSyncPortal() {
  // 1. Local state seeded with Module 1 & 2 student data
  const [roster, setRoster] = useState<StudentRecord[]>([
    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 Student)', dept: 'CSE', attendance: 3, status: 'Present & Verified' },
    { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2, status: 'Present & Verified' }
  ]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // 2. Helper: Mock asynchronous backend API returning a Promise
  const fetchCloudAttendance = (): Promise<StudentRecord[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulates 650ms network round-trip delay
        resolve([
          { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 Student)', dept: 'CSE', attendance: 4, status: 'Synced with Cloud' },
          { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 3, status: 'Synced with Cloud' },
          { id: '1JB22CS099', name: 'Darshan Gowda (New Cloud Rec)', dept: 'CSE', attendance: 2, status: 'Synced with Cloud' }
        ]);
      }, 650);
    });
  };

  // 3. Asynchronous handler using modern async/await and try/catch/finally
  const handleSyncCloudData = async () => {
    setLoading(true);
    setError(null);
    try {
      // await pauses local execution without blocking the main browser thread
      const cloudData = await fetchCloudAttendance();
      // Immutably updates state using Module 2 spread!
      setRoster(cloudData);
    } catch (err: any) {
      setError(err.message || 'Network Timeout');
    } finally {
      // finally block guarantees loading spinner always turns off!
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '600px',
      margin: '40px auto',
      padding: '24px',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #cbd5e1',
      boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
          SJBIT Cloud Telemetry & Attendance Sync
        </h3>
        <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#64748b' }}>
          Modules 1 & 2 + Module 3: Asynchronous API integration with async/await.
        </p>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <button
          onClick={handleSyncCloudData}
          disabled={loading}
          style={{
            backgroundColor: '#f69322',
            color: '#ffffff',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '8px',
            fontWeight: 800,
            fontSize: '13px',
            cursor: loading ? 'wait' : 'pointer'
          }}
        >
          {loading ? '⏳ Awaiting Promise (650ms)...' : '⚡ Sync Live Cloud Attendance (async/await)'}
        </button>
      </div>

      {error && (
        <div style={{ backgroundColor: '#fee2e2', border: '1px solid #fca5a5', padding: '10px 14px', borderRadius: '8px', color: '#991b1b', fontSize: '12.5px', marginBottom: '14px' }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {roster.map(student => (
          <div
            key={student.id}
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid #e2e8f0',
              backgroundColor: student.id === '1JB22CS045' ? '#fffbeb' : '#f8fafc',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: '13.5px', color: '#0f172a' }}>{student.name}</div>
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '2px' }}>
                USN: <strong style={{ color: '#ea580c' }}>{student.id}</strong> • Dept: {student.dept}
              </div>
            </div>

            <span style={{
              fontSize: '12px',
              fontWeight: 800,
              color: '#16a34a',
              backgroundColor: '#dcfce7',
              padding: '3px 8px',
              borderRadius: '6px'
            }}>
              {student.attendance} Sessions
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentAsyncSyncPortal;
