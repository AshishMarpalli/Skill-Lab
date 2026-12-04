// 1. Import React, lazy (on-demand import), Suspense (loading fallback), and useState
import React, { lazy, Suspense, useState } from 'react';

// 2. React.lazy loads Mod07_HeavyReportChunk ONLY when first rendered (700ms demo delay so you see Suspense!)
const LazyReports = lazy(
  () =>
    new Promise<{ default: React.ComponentType }>((resolve) => {
      setTimeout(() => {
        import('./Mod07_HeavyReportChunk').then((mod) => resolve(mod));
      }, 700);
    })
);

export const Mod07_LazySuspenseApp: React.FC = () => {
  // 3. Track whether user is on Home tab or Heavy Reports tab
  const [tab, setTab] = useState<'home' | 'reports'>('home');

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
      {/* 4. Tab Buttons */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <button
          onClick={() => setTab('home')}
          style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: tab === 'home' ? '#2563eb' : '#f8fafc', color: tab === 'home' ? '#fff' : '#334155', fontWeight: 700, cursor: 'pointer' }}
        >
          🏠 Home (Instant)
        </button>
        <button
          onClick={() => setTab('reports')}
          style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: tab === 'reports' ? '#16a34a' : '#f8fafc', color: tab === 'reports' ? '#fff' : '#334155', fontWeight: 700, cursor: 'pointer' }}
        >
          📊 Load Heavy Reports (Lazy)
        </button>
      </div>

      {/* 5. Home renders immediately */}
      {tab === 'home' ? (
        <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>⚡ Fast Initial Home Screen</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#334155' }}>
            The Heavy Reports code has NOT been downloaded yet. Click <strong>📊 Load Heavy Reports (Lazy)</strong> above to download it on demand!
          </p>
        </div>
      ) : (
        /* 6. <Suspense fallback={...}> shows a loading box while LazyReports downloads! */
        <Suspense fallback={<div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#fffbeb', border: '1px solid #fcd34d', fontWeight: 700, color: '#92400e' }}>⏳ Downloading Heavy Report chunk...</div>}>
          <LazyReports />
        </Suspense>
      )}
    </div>
  );
};
