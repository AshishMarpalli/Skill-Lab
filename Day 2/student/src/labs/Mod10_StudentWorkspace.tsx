import React, { useState, useEffect } from 'react';

type Category = 'Health' | 'Work' | 'Learning' | 'Mindfulness';
type FilterType = 'All' | 'Active' | 'Completed';

interface Habit {
  id: string;
  name: string;
  category: Category;
  completed: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'daily_habit_tracker_v1';

export function Mod10_StudentWorkspace() {
  // 1. useEffect LocalStorage Persistence (Lazy initialization + Sync)
  const [habits, setHabits] = useState<Habit[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Failed to read from localStorage:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }, [habits]);

  // Listen for cross-tab storage updates so it stays live if open in multiple tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        setHabits(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Form & Validation State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Health');
  const [error, setError] = useState<string | null>(null);

  // Filter Tabs State
  const [filter, setFilter] = useState<FilterType>('All');

  // 2. Form Validation & Submission
  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setError('Habit name cannot be empty.');
      return;
    }
    if (trimmed.length < 3) {
      setError('Habit name must be at least 3 characters.');
      return;
    }
    if (habits.some((h) => h.name.toLowerCase() === trimmed.toLowerCase())) {
      setError('This habit already exists on your list.');
      return;
    }

    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name: trimmed,
      category,
      completed: false,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setHabits((prev) => [newHabit, ...prev]);
    setName('');
    setError(null);
  };

  // Toggle Completion (Triggered by clicking the row)
  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  // 3. stopPropagation on Delete Button (Prevents row toggle when deleting)
  const handleDeleteHabit = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  // 4. Filter Tabs Logic
  const filteredHabits = habits.filter((habit) => {
    if (filter === 'Active') return !habit.completed;
    if (filter === 'Completed') return habit.completed;
    return true;
  });

  const completedCount = habits.filter((h) => h.completed).length;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Daily Habit Tracker</h1>
        <p style={styles.subtitle}>
          {completedCount} of {habits.length} habits completed today
        </p>
      </header>

      {/* Add Habit Form with Validation */}
      <form onSubmit={handleAddHabit} style={styles.form} noValidate>
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder="e.g., Drink 2L of water..."
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            style={{
              ...styles.input,
              borderColor: error ? '#ef4444' : '#cbd5e1',
            }}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            style={styles.select}
          >
            <option value="Health">Health</option>
            <option value="Work">Work</option>
            <option value="Learning">Learning</option>
            <option value="Mindfulness">Mindfulness</option>
          </select>
          <button type="submit" style={styles.addButton}>
            Add Habit
          </button>
        </div>
        {error && <p style={styles.errorText}>{error}</p>}
      </form>

      {/* Filter Tabs */}
      <div style={styles.tabContainer}>
        {(['All', 'Active', 'Completed'] as FilterType[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            style={{
              ...styles.tab,
              ...(filter === tab ? styles.activeTab : {}),
            }}
          >
            {tab}
            <span style={styles.badge}>
              {tab === 'All'
                ? habits.length
                : tab === 'Active'
                ? habits.length - completedCount
                : completedCount}
            </span>
          </button>
        ))}
      </div>

      {/* Habit List */}
      <ul style={styles.list}>
        {filteredHabits.length === 0 ? (
          <li style={styles.emptyState}>
            {habits.length === 0
              ? 'No habits yet. Add one above to get started!'
              : `No ${filter.toLowerCase()} habits found.`}
          </li>
        ) : (
          filteredHabits.map((habit) => (
            <li
              key={habit.id}
              onClick={() => toggleHabit(habit.id)}
              style={{
                ...styles.listItem,
                backgroundColor: habit.completed ? '#f8fafc' : '#ffffff',
              }}
            >
              <div style={styles.habitInfo}>
                <input
                  type="checkbox"
                  checked={habit.completed}
                  onChange={() => {}} // Handled by parent <li> onClick
                  style={styles.checkbox}
                />
                <div>
                  <span
                    style={{
                      ...styles.habitName,
                      textDecoration: habit.completed ? 'line-through' : 'none',
                      color: habit.completed ? '#94a3b8' : '#1e293b',
                    }}
                  >
                    {habit.name}
                  </span>
                  <div style={styles.meta}>
                    <span style={styles.categoryTag}>{habit.category}</span>
                    <span style={styles.timeText}>Added at {habit.createdAt}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => handleDeleteHabit(e, habit.id)}
                style={styles.deleteButton}
                aria-label={`Delete ${habit.name}`}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

// Self-contained inline styles so it works out-of-the-box without external CSS files
const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '540px',
    margin: '2rem auto',
    padding: '1.5rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e2e8f0',
  },
  header: {
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  title: {
    margin: 0,
    fontSize: '1.5rem',
    color: '#0f172a',
  },
  subtitle: {
    margin: '0.25rem 0 0',
    fontSize: '0.875rem',
    color: '#64748b',
  },
  form: {
    marginBottom: '1.25rem',
  },
  inputGroup: {
    display: 'flex',
    gap: '0.5rem',
  },
  input: {
    flex: 1,
    padding: '0.6rem 0.75rem',
    fontSize: '0.95rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    outline: 'none',
  },
  select: {
    padding: '0.6rem',
    fontSize: '0.9rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#f8fafc',
    color: '#334155',
  },
  addButton: {
    padding: '0.6rem 1rem',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#ffffff',
    backgroundColor: '#2563eb',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  errorText: {
    margin: '0.4rem 0 0',
    fontSize: '0.8rem',
    color: '#ef4444',
  },
  tabContainer: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1rem',
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: '0.75rem',
  },
  tab: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#64748b',
    backgroundColor: '#f1f5f9',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.4rem',
  },
  activeTab: {
    backgroundColor: '#0f172a',
    color: '#ffffff',
  },
  badge: {
    fontSize: '0.75rem',
    padding: '0.1rem 0.4rem',
    borderRadius: '999px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  listItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0.85rem 1rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease',
  },
  habitInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
  },
  habitName: {
    fontSize: '1rem',
    fontWeight: 500,
    display: 'block',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginTop: '0.2rem',
  },
  categoryTag: {
    fontSize: '0.7rem',
    fontWeight: 600,
    padding: '0.1rem 0.45rem',
    borderRadius: '4px',
    backgroundColor: '#e0e7ff',
    color: '#3730a3',
  },
  timeText: {
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  deleteButton: {
    padding: '0.35rem 0.65rem',
    fontSize: '0.8rem',
    fontWeight: 500,
    color: '#dc2626',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  emptyState: {
    textAlign: 'center',
    padding: '2rem 1rem',
    color: '#94a3b8',
    fontSize: '0.9rem',
  },
};
export default Mod10_StudentWorkspace;