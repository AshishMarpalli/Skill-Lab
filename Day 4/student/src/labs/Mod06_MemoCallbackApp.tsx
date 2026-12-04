// 1. Import React, useState, useMemo (cache values), useCallback (cache functions), and useRef
import React, { useState, useMemo, useCallback, useRef } from 'react';

const STUDENTS = [
  { usn: '1SJ24CS001', name: 'Aarav Sharma', cgpa: 8.9 },
  { usn: '1SJ24CS014', name: 'Diya Nair', cgpa: 9.6 },
  { usn: '1SJ24IS007', name: 'Karthik Rao', cgpa: 7.8 },
  { usn: '1SJ24AI019', name: 'Meera Iyer', cgpa: 9.2 },
  { usn: '1SJ24EC022', name: 'Rohan Verma', cgpa: 7.4 },
  { usn: '1SJ24CS035', name: 'Sneha Patil', cgpa: 8.5 }
];

// 2. Memoized Child Button: ONLY skips re-render if `onAction` function stays identical!
const MemoActionBtn: React.FC<{ onAction: () => void }> = React.memo(({ onAction }) => {
  const renders = useRef(0);
  renders.current += 1;
  return (
    <button
      onClick={onAction}
      style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
    >
      ✅ Raise Min CGPA Cutoff (Btn Renders: {renders.current})
    </button>
  );
});

export const Mod06_MemoCallbackApp: React.FC = () => {
  // 3. `minCgpa` affects the student filter; `dark` is an unrelated UI toggle!
  const [minCgpa, setMinCgpa] = useState<number>(8.0);
  const [dark, setDark] = useState<boolean>(false);
  const calcCount = useRef(0);

  // 4. useMemo caches filtered eligible students — ONLY re-runs when `minCgpa` changes (NOT when `dark` toggles!)
  const eligible = useMemo(() => {
    calcCount.current += 1;
    return STUDENTS.filter((s) => s.cgpa >= minCgpa);
  }, [minCgpa]);

  // 5. useCallback keeps this function reference identical across renders so MemoActionBtn doesn't re-render!
  const handleRaiseCutoff = useCallback(() => {
    setMinCgpa((c) => (c >= 9.5 ? 7.0 : Number((c + 0.5).toFixed(1))));
  }, []);

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: dark ? '#0f172a' : '#ffffff', color: dark ? '#ffffff' : '#0f172a' }}>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <button
          onClick={() => setDark((d) => !d)}
          style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          🎨 Toggle Unrelated Theme ({dark ? 'Dark' : 'Light'})
        </button>

        <MemoActionBtn onAction={handleRaiseCutoff} />
      </div>

      <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: dark ? '#1e293b' : '#f8fafc', border: '1px solid #cbd5e1' }}>
        <div style={{ fontSize: '14px', marginBottom: '8px' }}>
          <strong>Placement Cutoff CGPA ≥ {minCgpa}</strong> → Eligible Students: <strong>{eligible.length} / {STUDENTS.length}</strong>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {eligible.map((s) => (
            <span key={s.usn} style={{ padding: '4px 10px', borderRadius: '999px', backgroundColor: '#dbeafe', color: '#1d4ed8', fontSize: '12px', fontWeight: 700 }}>
              {s.name} ({s.cgpa})
            </span>
          ))}
        </div>
        <div style={{ fontSize: '13px', fontWeight: 800, color: '#16a34a' }}>
          🧮 Filter Executed: {calcCount.current} time(s) (Toggling Theme does NOT re-run this!)
        </div>
      </div>
    </div>
  );
};
