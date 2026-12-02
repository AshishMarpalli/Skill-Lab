import React, { useState } from 'react';

// 1. Define the data structure for each checklist item
interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// ----------------------------------------------------------------------------
// SIBLING A: Checklist Component (Displays items & triggers parent updates)
// ----------------------------------------------------------------------------
interface TaskChecklistProps {
  tasks: Task[];
  onToggle: (id: number) => void;
}

const TaskChecklist: React.FC<TaskChecklistProps> = ({ tasks, onToggle }) => {
  return (
    <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '10px', backgroundColor: '#ffffff' }}>
      <h3 style={{ marginTop: 0, color: '#1e293b' }}>📋 Sibling A: Lab Checklist</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            onClick={() => onToggle(task.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px',
              marginBottom: '8px',
              borderRadius: '6px',
              cursor: 'pointer',
              backgroundColor: task.completed ? '#f0fdf4' : '#f8fafc',
              border: `1px solid ${task.completed ? '#bbf7d0' : '#e2e8f0'}`,
              transition: 'all 0.2s ease',
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => {}} // Handled by parent <li> click for better UX
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span
              style={{
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#64748b' : '#0f172a',
                fontWeight: task.completed ? 400 : 500,
              }}
            >
              {task.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ----------------------------------------------------------------------------
// SIBLING B: Live Progress Bar (Reacts instantly to Parent's lifted state)
// ----------------------------------------------------------------------------
interface ProgressTrackerProps {
  tasks: Task[];
  onReset: () => void;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ tasks, onReset }) => {
  const totalTasks = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const percentage = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  return (
    <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '10px', backgroundColor: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ marginTop: 0, color: '#1e293b' }}>📊 Sibling B: Live Progress</h3>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: percentage === 100 ? '#16a34a' : '#2563eb' }}>
          {percentage}%
        </span>
      </div>

      {/* Progress Bar Track */}
      <div style={{ width: '100%', height: '20px', backgroundColor: '#e2e8f0', borderRadius: '999px', overflow: 'hidden', margin: '12px 0' }}>
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: percentage === 100 ? '#16a34a' : '#2563eb',
            transition: 'width 0.3s ease, background-color 0.3s ease',
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px' }}>
        <span style={{ fontSize: '0.9rem', color: '#475569' }}>
          {completedCount} of {totalTasks} tasks completed
        </span>

        {completedCount > 0 && (
          <button
            onClick={onReset}
            style={{
              padding: '6px 12px',
              fontSize: '0.85rem',
              backgroundColor: '#fee2e2',
              color: '#b91c1c',
              border: '1px solid #fecaca',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Reset All
          </button>
        )}
      </div>

      {percentage === 100 && (
        <div style={{ marginTop: '12px', padding: '10px', backgroundColor: '#dcfce7', color: '#15803d', borderRadius: '6px', fontWeight: 600, textAlign: 'center' }}>
          🎉 Module 09 Complete! Ready to call your Trainer.
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// PARENT COMPONENT: Holds the Lifted State & Syncs Both Siblings
// ----------------------------------------------------------------------------
export const Mod09_StudentWorkspace: React.FC = () => {
  // Lifted State: Single source of truth for both Sibling A and Sibling B
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Lift shared state into Parent component', completed: true },
    { id: 2, title: 'Pass state down to Sibling A & Sibling B', completed: false },
    { id: 3, title: 'Pass callback handler to update state on click', completed: false },
    { id: 4, title: 'Save file (Ctrl + S) and verify live sync', completed: false },
  ]);

  // Callback passed down to Sibling A
  const handleToggleTask = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Callback passed down to Sibling B
  const handleResetTasks = () => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => ({ ...task, completed: false }))
    );
  };

  return (
    <div style={{ maxWidth: '600px', margin: '24px auto', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Sibling B sits on top (or bottom) and reads the exact same `tasks` array */}
      <ProgressTracker tasks={tasks} onReset={handleResetTasks} />

      {/* Sibling A mutates the parent state via `onToggle` */}
      <TaskChecklist tasks={tasks} onToggle={handleToggleTask} />
    </div>
  );
};

export default Mod09_StudentWorkspace;