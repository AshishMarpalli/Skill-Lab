import React, { useState } from 'react';
import './modules_ui.css';

interface ModuleMeta {
  id: number;
  title: string;
  subtitle: string;
}

const MODULES: ModuleMeta[] = [
  { id: 1, title: '01 • Architecture & VDOM', subtitle: 'ComponentNode tree & reactive state' },
  { id: 2, title: '02 • ES6 Immutability', subtitle: 'Spread, filter, map & reduce without mutation' },
  { id: 3, title: '03 • Async Cloud Portal', subtitle: 'Promises, async/await & try/catch/finally' },
  { id: 4, title: '04 • Typed Registry', subtitle: 'Strict union types & structural contracts' },
  { id: 5, title: '05 • Generic Repository', subtitle: 'Reusable GenericRepository<T> & pagination' },
  { id: 6, title: '06 • SemVer Tooling', subtitle: 'package.json dependencies & SemVer checks' },
  { id: 7, title: '07 • Vite & HMR', subtitle: 'Cold start vs Hot Module Replacement delta' },
  { id: 8, title: '08 • Git Workflow', subtitle: 'Conventional commits & branch simulation' },
  { id: 9, title: '09 • App Scaffold', subtitle: 'createRoot & WelcomeCardProps' },
  { id: 10, title: '10 • Capstone Pipeline', subtitle: 'End-to-end build, type-check & release' },
];

export const ModulesDashboard: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(1);

  // Module 1 state
  const [m1Count, setM1Count] = useState(0);
  const [m1Status, setM1Status] = useState('Pending Verification');

  // Module 2 state
  const [roster, setRoster] = useState([
    { usn: '1JS23CS001', name: 'Aditya Rao', dept: 'CSE', isPresent: true, cgpa: 9.1 },
    { usn: '1JS23CS002', name: 'Bhavana S', dept: 'CSE', isPresent: false, cgpa: 8.8 },
    { usn: '1JS23CS003', name: 'Chetan Kumar', dept: 'ISE', isPresent: true, cgpa: 8.5 },
  ]);
  const [newName, setNewName] = useState('');

  // Module 3 state
  const [m3Loading, setM3Loading] = useState(false);
  const [m3Log, setM3Log] = useState('Click "Fetch Students" to simulate async REST call.');

  // Module 4 state
  const [m4Status, setM4Status] = useState<'PRESENT' | 'ABSENT' | 'EXCUSED'>('PRESENT');

  // Module 5 state
  const [page, setPage] = useState(1);
  const pageSize = 2;

  // Module 6 state
  const [targetVer, setTargetVer] = useState('18.3.2');

  // Module 7 state
  const [hmrCount, setHmrCount] = useState(0);

  // Module 8 state
  const [commits, setCommits] = useState([
    'a1b2c3d feat(tracker): implement student attendance tracker',
    'e4f5g6h feat(directory): add immutable student roster',
  ]);
  const [commitMsg, setCommitMsg] = useState('');

  // Module 9 state
  const [faculty, setFaculty] = useState('Dr. Naveen M');

  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];

  const presentCount = roster.reduce((acc, s) => (s.isPresent ? acc + 1 : acc), 0);
  const avgCgpa = (roster.reduce((acc, s) => acc + s.cgpa, 0) / roster.length).toFixed(2);
  const totalPages = Math.ceil(roster.length / pageSize);
  const pagedRoster = roster.slice((page - 1) * pageSize, page * pageSize);

  const simulateFetch = async (shouldFail: boolean) => {
    setM3Loading(true);
    setM3Log('⏳ Dispatched HTTP GET /api/v1/students...');
    await new Promise((r) => setTimeout(r, 500));
    try {
      if (shouldFail) throw new Error('HTTP 500: SJBIT Cloud Portal Database Timeout');
      setM3Log(`✓ HTTP 200 OK — Fetched ${roster.length} student records.`);
    } catch (err) {
      setM3Log(`✓ Trapped in try/catch: ${(err as Error).message}`);
    } finally {
      setM3Loading(false);
    }
  };

  return (
    <div className="mui-shell">
      <aside className="mui-sidebar">
        <div className="mui-brand">
          <h1>SJBIT Day 1 Modules</h1>
          <p>Interactive UI (Modules 01–10)</p>
        </div>
        {MODULES.map((m) => (
          <button
            key={m.id}
            className={`mui-nav-btn ${activeId === m.id ? 'active' : ''}`}
            onClick={() => setActiveId(m.id)}
          >
            {m.title}
          </button>
        ))}
      </aside>

      <main className="mui-main">
        <div className="mui-header">
          <h2>{active.title}</h2>
          <p>{active.subtitle}</p>
        </div>

        {activeId === 1 && (
          <>
            <div className="mui-card">
              <h3>Virtual DOM Component Tree</h3>
              <pre className="mui-pre">{`[LAYOUT] <StudentPortalRoot id="sjbit-app-root">
  └── [WIDGET] <NavigationHeader id="header-nav">
  └── [ATOM] <StudentAttendanceTracker id="attendance-tracker">`}</pre>
            </div>
            <div className="mui-card">
              <h3>StudentAttendanceTrackerState</h3>
              <div className="mui-row">
                <button className="mui-btn" onClick={() => { setM1Count((c) => c + 1); setM1Status('Present & Verified'); }}>
                  Mark Present
                </button>
                <button className="mui-btn secondary" onClick={() => { setM1Count((c) => c + 1); setM1Status('Late Arrival (Flagged)'); }}>
                  Mark Late
                </button>
              </div>
              <pre className="mui-pre">{JSON.stringify({ count: m1Count, status: m1Status }, null, 2)}</pre>
            </div>
          </>
        )}

        {activeId === 2 && (
          <div className="mui-card">
            <h3>Immutable StudentDirectoryManager</h3>
            <div className="mui-row">
              <input
                className="mui-input"
                placeholder="New student name..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <button
                className="mui-btn"
                onClick={() => {
                  if (!newName.trim()) return;
                  setRoster((prev) => [
                    ...prev,
                    { usn: `1JS23CS00${prev.length + 1}`, name: newName.trim(), dept: 'CSE', isPresent: true, cgpa: 9.0 },
                  ]);
                  setNewName('');
                }}
              >
                Immutable Add
              </button>
            </div>
            <ul className="mui-list">
              {roster.map((s) => (
                <li key={s.usn}>
                  <span>{s.usn} — {s.name} ({s.dept})</span>
                  <button
                    className="mui-btn secondary"
                    onClick={() => setRoster((prev) => prev.map((r) => (r.usn === s.usn ? { ...r, isPresent: !r.isPresent } : r)))}
                  >
                    {s.isPresent ? 'Present' : 'Absent'} (Toggle)
                  </button>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 12, fontSize: 13 }}>
              Total: <strong>{roster.length}</strong> | Present: <strong>{presentCount}</strong> | Avg CGPA: <strong>{avgCgpa}</strong>
            </p>
          </div>
        )}

        {activeId === 3 && (
          <div className="mui-card">
            <h3>AsyncStudentApiClient</h3>
            <div className="mui-row">
              <button className="mui-btn" disabled={m3Loading} onClick={() => simulateFetch(false)}>
                Fetch Students (200 OK)
              </button>
              <button className="mui-btn secondary" disabled={m3Loading} onClick={() => simulateFetch(true)}>
                Simulate Timeout (500)
              </button>
            </div>
            <pre className="mui-pre">{m3Log}</pre>
          </div>
        )}

        {activeId === 4 && (
          <div className="mui-card">
            <h3>Strict Union Type Enforcement</h3>
            <div className="mui-row">
              {(['PRESENT', 'ABSENT', 'EXCUSED'] as const).map((st) => (
                <button key={st} className={`mui-btn ${m4Status === st ? '' : 'secondary'}`} onClick={() => setM4Status(st)}>
                  {st}
                </button>
              ))}
            </div>
            <pre className="mui-pre">{`type AttendanceState = 'PRESENT' | 'ABSENT' | 'EXCUSED';\nCurrent state: "${m4Status}"`}</pre>
          </div>
        )}

        {activeId === 5 && (
          <div className="mui-card">
            <h3>GenericRepository&lt;T&gt; Pagination</h3>
            <ul className="mui-list" style={{ marginBottom: 12 }}>
              {pagedRoster.map((s) => (
                <li key={s.usn}>
                  <span>[{s.usn}] {s.name}</span>
                  <span className="mui-badge">CGPA {s.cgpa}</span>
                </li>
              ))}
            </ul>
            <div className="mui-row">
              <button className="mui-btn secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
              <span style={{ fontSize: 13 }}>Page {page} of {totalPages}</span>
              <button className="mui-btn secondary" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
            </div>
          </div>
        )}

        {activeId === 6 && (
          <div className="mui-card">
            <h3>SemVerInspector (^18.3.1)</h3>
            <div className="mui-row">
              <select className="mui-select" value={targetVer} onChange={(e) => setTargetVer(e.target.value)}>
                <option value="18.3.2">18.3.2 (Patch)</option>
                <option value="18.4.0">18.4.0 (Minor)</option>
                <option value="19.0.0">19.0.0 (Major Breaking)</option>
              </select>
            </div>
            <pre className="mui-pre">
              {targetVer.startsWith('18.') ? `✅ ACCEPTED: ^18.3.1 -> ${targetVer}` : `❌ REJECTED: ^18.3.1 -> ${targetVer} (Major version mismatch)`}
            </pre>
          </div>
        )}

        {activeId === 7 && (
          <div className="mui-card">
            <h3>ViteDevServerSimulator</h3>
            <div className="mui-row">
              <button className="mui-btn" onClick={() => setHmrCount((c) => c + 1)}>
                Trigger HMR Update (18ms)
              </button>
            </div>
            <pre className="mui-pre">{`Cold start: 182ms\nHMR updates applied: ${hmrCount} (state preserved)`}</pre>
          </div>
        )}

        {activeId === 8 && (
          <div className="mui-card">
            <h3>GitRepositorySimulator</h3>
            <div className="mui-row">
              <input
                className="mui-input"
                placeholder="feat(ui): add module dashboard"
                value={commitMsg}
                onChange={(e) => setCommitMsg(e.target.value)}
              />
              <button
                className="mui-btn"
                onClick={() => {
                  if (!commitMsg.trim()) return;
                  const hash = Math.random().toString(16).slice(2, 9);
                  setCommits((c) => [`${hash} ${commitMsg.trim()}`, ...c]);
                  setCommitMsg('');
                }}
              >
                Commit
              </button>
            </div>
            <ul className="mui-list">
              {commits.map((c, i) => <li key={i}><code>{c}</code></li>)}
            </ul>
          </div>
        )}

        {activeId === 9 && (
          <div className="mui-card">
            <h3>WelcomeCardProps &amp; ReactRootSimulator</h3>
            <div className="mui-row">
              <input className="mui-input" value={faculty} onChange={(e) => setFaculty(e.target.value)} />
            </div>
            <pre className="mui-pre">{`┌────────────────────────────────────────┐\n│ SJBIT • Frontend Engineering           │\n│ Lead Faculty: ${faculty.padEnd(24, ' ')} │\n└────────────────────────────────────────┘`}</pre>
          </div>
        )}

        {activeId === 10 && (
          <div className="mui-card">
            <h3>Day 1 Capstone Production Pipeline</h3>
            <pre className="mui-pre">{`✓ Step 1: npm install\n✓ Step 2: tsc --noEmit (0 errors)\n✓ Step 3: vite build -> /dist\n✓ Step 4: git push -u origin main\n🏆 10/10 Modules Integrated`}</pre>
          </div>
        )}
      </main>
    </div>
  );
};
