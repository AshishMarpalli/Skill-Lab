// ============================================================================
// DAY 3 • MODULE 10 CAPSTONE TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod10_StudentWorkspace.tsx
//
// YOUR GOAL:
// Combine ALL Day 3 skills into ONE mini "Food / Movie Explorer App"!
//
// FOLLOW THESE 4 STEPS:
// 1. Write a `useFetch` hook (or async loader) with `loading`, `error`, and `success` states.
// 2. Add a Search bar + Category filter buttons that update a simulated URL bar.
// 3. Render responsive cards with a colored `<Badge />` on each card.
// 4. Clicking any card opens its Detail View (`/items/:id`) with a "← Back" button!
// ============================================================================

import React, { useState, useEffect, useCallback } from 'react';

// 1. Data Model & Sample Dataset (Movie Explorer)
type Category = 'Sci-Fi' | 'Drama' | 'Action';

interface Movie {
  id: string;
  title: string;
  category: Category;
  meta: string;
  overview: string;
}

const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Arrival',
    category: 'Sci-Fi',
    meta: '2016 • 116 min • PG-13',
    overview: 'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.'
  },
  {
    id: '2',
    title: 'The Social Network',
    category: 'Drama',
    meta: '2010 • 120 min • PG-13',
    overview: 'As Harvard student Mark Zuckerberg creates the social networking site that would become known as Facebook, he is sued by the twins who claimed he stole their idea.'
  },
  {
    id: '3',
    title: 'Mad Max: Fury Road',
    category: 'Action',
    meta: '2015 • 120 min • R',
    overview: 'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners and a drifter.'
  },
  {
    id: '4',
    title: 'Dune: Part Two',
    category: 'Sci-Fi',
    meta: '2024 • 166 min • PG-13',
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.'
  }
];

// Step 1: Custom useFetch Hook with loading, error, and success states
function useFetch<T>(fetcher: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');

  const execute = useCallback(async () => {
    setStatus('loading');
    try {
      const result = await fetcher();
      setData(result);
      setStatus('success');
    } catch {
      setStatus('error');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    execute();
  }, [execute]);

  return { data, status, refetch: execute };
}

// Step 3: Colored <Badge /> Component
const BADGE_STYLES: Record<Category, { bg: string; text: string }> = {
  'Sci-Fi': { bg: '#e0f2fe', text: '#0369a1' },
  Drama: { bg: '#fef3c7', text: '#b45309' },
  Action: { bg: '#fee2e2', text: '#b91c1c' }
};

const Badge: React.FC<{ category: Category }> = ({ category }) => {
  const style = BADGE_STYLES[category];
  return (
    <span
      style={{
        display: 'inline-block',
        backgroundColor: style.bg,
        color: style.text,
        padding: '2px 9px',
        borderRadius: '999px',
        fontSize: '11px',
        fontWeight: 800
      }}
    >
      {category}
    </span>
  );
};

export const Mod10_StudentWorkspace: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'All' | Category>('All');
  const [search, setSearch] = useState<string>('');
  const [simulateError, setSimulateError] = useState<boolean>(false);

  const loadMovies = useCallback(async (): Promise<Movie[]> => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    if (simulateError) {
      throw new Error('Failed to load movie catalog');
    }
    return MOVIES;
  }, [simulateError]);

  const { data, status, refetch } = useFetch<Movie[]>(loadMovies, [loadMovies]);
  const movies = data ?? [];

  // Step 2: Simulated URL bar reflecting selected item or active category filter
  const url = selectedId
    ? `/items/${selectedId}`
    : `/items${categoryFilter !== 'All' ? `?category=${encodeURIComponent(categoryFilter)}` : ''}`;

  const visibleMovies = movies.filter((movie) => {
    const matchesCategory = categoryFilter === 'All' || movie.category === categoryFilter;
    const matchesQuery = movie.title.toLowerCase().includes(search.toLowerCase().trim());
    return matchesCategory && matchesQuery;
  });

  const activeMovie = selectedId ? movies.find((m) => m.id === selectedId) ?? null : null;

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* Top Bar with Simulated URL & Error/Reload Controls */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#fff',
          padding: '10px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div style={{ fontFamily: 'Consolas, monospace', fontSize: '13px', color: '#38bdf8' }}>
          cine-explorer.app<strong style={{ color: '#fde047' }}>{url}</strong>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={() => {
              setSimulateError(false);
              refetch();
            }}
            style={{
              padding: '5px 10px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            🔄 Reload
          </button>
          <button
            type="button"
            onClick={() => setSimulateError((prev) => !prev)}
            style={{
              padding: '5px 10px',
              borderRadius: '6px',
              border: '1px solid #fca5a5',
              backgroundColor: simulateError ? '#dc2626' : '#7f1d1d',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {simulateError ? '💥 Error Mode: ON' : '💥 Simulate Error'}
          </button>
        </div>
      </div>

      <div style={{ padding: '18px' }}>
        {/* Loading State */}
        {status === 'loading' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            {[1, 2, 3].map((n) => (
              <div key={n} style={{ height: '92px', backgroundColor: '#e2e8f0', borderRadius: '10px' }} />
            ))}
          </div>
        )}

        {/* Error State */}
        {status === 'error' && (
          <div
            style={{
              textAlign: 'center',
              padding: '22px',
              backgroundColor: '#fef2f2',
              borderRadius: '10px',
              border: '1px solid #fecaca'
            }}
          >
            <h4 style={{ margin: '0 0 8px 0', color: '#991b1b' }}>⚠️ Unable to Load Movies</h4>
            <button
              type="button"
              onClick={() => setSimulateError(false)}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              🔄 Retry
            </button>
          </div>
        )}

        {/* List View */}
        {status === 'success' && selectedId === null && (
          <>
            {/* Step 2: Search Bar + Category Filter Buttons */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search movies..."
                style={{
                  flex: 1,
                  minWidth: '180px',
                  padding: '7px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1'
                }}
              />
              {(['All', 'Sci-Fi', 'Drama', 'Action'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: categoryFilter === cat ? '#2563eb' : '#f8fafc',
                    color: categoryFilter === cat ? '#fff' : '#334155',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Step 3: Responsive Cards Grid */}
            {visibleMovies.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                🎬 No matching movies found.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                {visibleMovies.map((movie) => (
                  <div
                    key={movie.id}
                    onClick={() => setSelectedId(movie.id)}
                    style={{
                      border: '1px solid #cbd5e1',
                      borderRadius: '10px',
                      padding: '14px',
                      cursor: 'pointer',
                      backgroundColor: '#f8fafc'
                    }}
                  >
                    <Badge category={movie.category} />
                    <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px' }}>{movie.title}</h4>
                    <div style={{ fontSize: '12.5px', color: '#475569' }}>{movie.meta}</div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Step 4: Detail View (/items/:id) */}
        {status === 'success' && selectedId !== null && activeMovie && (
          <div
            style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '18px'
            }}
          >
            <Badge category={activeMovie.category} />
            <h3 style={{ margin: '8px 0 4px 0' }}>{activeMovie.title}</h3>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#2563eb', marginBottom: '10px' }}>
              {activeMovie.meta}
            </div>
            <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#334155' }}>
              {activeMovie.overview}
            </p>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#0f172a',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
