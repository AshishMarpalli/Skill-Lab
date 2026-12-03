

// ============================================================================
// DAY 3 • MODULE 06 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod06_StudentWorkspace.tsx
//
// YOUR GOAL:
// Write ONE reusable `useFetch(url)` Custom Hook and call it in TWO widgets!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a function `function useFetch<T>(url: string)` that holds:
//    - data, loading, error states
//    - useEffect that loads fake data based on `url` (with a 400ms delay)
//    - returns { data, loading, error, refetch }
//
// 2. Call `useFetch('/api/books')` in Widget 1 and `useFetch('/api/clubs')` in Widget 2.
//
// 3. Show "⏳ Loading..." while loading, "❌ Error" if failed, or the list on success.
//
// 4. Add a "🔄 Refetch" button on each widget that calls `refetch()`.
// ============================================================================

// 1. Import useState (state), useEffect (side effects), and useCallback (memoized refetch)
import React, { useState, useEffect, useCallback } from 'react';

// 2. Custom Hook: reusable data-fetching hook with loading, error, and refetch
function useFetch<T>(url: string) {
  // 3. Store fetched data, loading status, and error message
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // 4. Memoized fetch function based on `url`
  const refetch = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // 5. Simulate network delay (400ms)
      await new Promise((resolve) => setTimeout(resolve, 400));

      // 6. Optional error trigger if someone passes a broken endpoint
      if (!url || url === '/api/broken') {
        throw new Error('Failed to load data');
      }

      // 7. Fake database responses for /api/books and /api/clubs
      const mockData: Record<string, unknown> = {
        '/api/books': [
          { id: 1, label: 'Clean Code — Robert C. Martin' },
          { id: 2, label: 'You Don’t Know JS — Kyle Simpson' },
        ],
        '/api/clubs': [
          { id: 1, label: 'AI & Machine Learning Club' },
          { id: 2, label: 'Open Source & Web Guild' },
        ],
      };

      // 8. Store matching data in state
      setData((mockData[url] as T) ?? ([] as unknown as T));
    } catch (err) {
      // 9. Capture error message
      setError(err instanceof Error ? err.message : 'Error');
    } finally {
      // 10. Always turn off loading indicator when done
      setLoading(false);
    }
  }, [url]);

  // 11. Load data automatically on mount and whenever `refetch` (i.e. `url`) changes
  useEffect(() => {
    refetch();
  }, [refetch]);

  // 12. Return hook state and refetch trigger
  return { data, loading, error, refetch };
}

// 13. Shape of each list item
interface ListItem {
  id: number;
  label: string;
}

export const Mod06_StudentWorkspace: React.FC = () => {
  // 14. Call useFetch for Widget 1 (/api/books) and Widget 2 (/api/clubs)
  const books = useFetch<ListItem[]>('/api/books');
  const clubs = useFetch<ListItem[]>('/api/clubs');

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '14px',
      }}
    >
      {/* 15. Widget 1: Books */}
      <div
        style={{
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '14px',
          backgroundColor: '#f8fafc',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
            gap: '6px',
            flexWrap: 'wrap',
          }}
        >
          <strong>📚 Widget 1: /api/books</strong>
          <button
            onClick={books.refetch}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            🔄 Refetch
          </button>
        </div>

        {books.loading ? (
          <div style={{ color: '#2563eb', fontWeight: 700 }}>⏳ Loading...</div>
        ) : books.error ? (
          <div style={{ color: '#dc2626', fontWeight: 700 }}>
            ❌ Error: {books.error}
          </div>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px' }}>
            {books.data?.map((book) => (
              <li key={book.id}>{book.label}</li>
            ))}
          </ul>
        )}
      </div>

      {/* 16. Widget 2: Clubs */}
      <div
        style={{
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '14px',
          backgroundColor: '#f8fafc',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
            gap: '6px',
            flexWrap: 'wrap',
          }}
        >
          <strong>🎭 Widget 2: /api/clubs</strong>
          <button
            onClick={clubs.refetch}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#16a34a',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            🔄 Refetch
          </button>
        </div>

        {clubs.loading ? (
          <div style={{ color: '#16a34a', fontWeight: 700 }}>⏳ Loading...</div>
        ) : clubs.error ? (
          <div style={{ color: '#dc2626', fontWeight: 700 }}>
            ❌ Error: {clubs.error}
          </div>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px' }}>
            {clubs.data?.map((club) => (
              <li key={club.id}>{club.label}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Mod06_StudentWorkspace;