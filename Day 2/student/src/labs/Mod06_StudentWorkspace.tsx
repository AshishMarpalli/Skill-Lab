import React, { useState, useEffect } from 'react';

// ============================================================================
// DAY 2 • MODULE 06 LAB EXERCISE: COUNTDOWN EXAM TIMER + LOCALSTORAGE SYNC
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. Lazy Initializer in `useState`: Reads saved time from `localStorage` once
//    on initial load so refreshing the page doesn't wipe exam progress!
// 2. Effect #1 `[isRunning]`: Counts DOWN (`prev - 1`), stops automatically at 0,
//    and ALWAYS returns `() => clearInterval(id)` on Pause, Reset, or Completion.
// 3. Effect #2 `[secondsLeft]`: Syncs the remaining time to `localStorage`.
// 4. Effect #3 `[secondsLeft, isRunning]`: Updates the live browser tab title!
// ============================================================================

const EXAM_DURATION_SECONDS = 30 * 60; // 30 Minutes default exam
const STORAGE_KEY = 'sjbit_exam_timer_seconds';

export const Mod06_StudentWorkspace: React.FC = () =>{
  // Lazy initialization: read from localStorage only on first render
  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = Number(saved);
      return !Number.isNaN(parsed) && parsed >= 0 ? parsed : EXAM_DURATION_SECONDS;
    }
    return EXAM_DURATION_SECONDS;
  });

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [cleanupCount, setCleanupCount] = useState<number>(0);

  const isTimeUp = secondsLeft === 0;
  const isLowTime = secondsLeft > 0 && secondsLeft <= 60; // Under 1 minute warning

  // Effect 1: Countdown Interval with Mandatory Cleanup
  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false); // Auto-stop when exam finishes
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup runs on Pause, Reset, Time Up, or Component Unmount
    return () => {
      window.clearInterval(timerId);
      setCleanupCount((c) => c + 1);
    };
  }, [isRunning]);

  // Effect 2: Save remaining time to localStorage whenever secondsLeft changes
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(secondsLeft));
  }, [secondsLeft]);

  // Effect 3: Live Browser Tab Title Sync
  useEffect(() => {
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');

    if (secondsLeft === 0) {
      document.title = '🔔 Time Up! — Exam Finished';
    } else if (isRunning) {
      const icon = secondsLeft <= 60 ? '🚨' : '⏳';
      document.title = `${icon} ${mins}:${secs} Left — Exam Live`;
    } else {
      document.title = `⏸️ ${mins}:${secs} (Paused) — SJBIT Exam`;
    }
  }, [secondsLeft, isRunning]);

  // Reset browser tab title only when component unmounts
  useEffect(() => {
    return () => {
      document.title = 'SJBIT Day 2 Labs';
    };
  }, []);

  const handleReset = (customSeconds: number = EXAM_DURATION_SECONDS) => {
    setIsRunning(false);
    setSecondsLeft(customSeconds);
    window.localStorage.setItem(STORAGE_KEY, String(customSeconds));
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Countdown Display Card */}
      <div
        style={{
          backgroundColor: isTimeUp ? '#450a0a' : isLowTime ? '#431407' : '#0f172a',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '20px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          border: isTimeUp
            ? '1px solid #ef4444'
            : isLowTime
            ? '1px solid #f97316'
            : '1px solid transparent',
          transition: 'background-color 0.3s ease'
        }}
      >
        <div>
          <div
            style={{
              fontSize: '12px',
              color: isTimeUp ? '#fca5a5' : isLowTime ? '#fdba74' : '#38bdf8',
              fontWeight: 800,
              textTransform: 'uppercase'
            }}
          >
            {isTimeUp
              ? '🔔 Exam Time Expired!'
              : isLowTime
              ? '🚨 Final Minute — Wrap Up Answers!'
              : '⏳ Countdown Exam Timer (Auto-Saved to localStorage)'}
          </div>

          <div
            style={{
              fontSize: '40px',
              fontWeight: 800,
              fontFamily: 'Consolas, monospace',
              marginTop: '4px',
              color: isTimeUp ? '#f87171' : isLowTime ? '#fb923c' : '#ffffff'
            }}
          >
            {mins}:{secs}
          </div>

          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
            💾 Saved in <code style={{ color: '#e2e8f0' }}>localStorage["{STORAGE_KEY}"]</code> — try refreshing the page!
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Cleanups Executed</div>
          <div style={{ fontSize: '22px', fontWeight: 800, color: '#4ade80' }}>
            {cleanupCount}x
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          disabled={isTimeUp}
          onClick={() => setIsRunning((r) => !r)}
          style={{
            padding: '9px 18px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isTimeUp ? '#94a3b8' : isRunning ? '#d97706' : '#16a34a',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: '13.5px',
            cursor: isTimeUp ? 'not-allowed' : 'pointer'
          }}
        >
          {isTimeUp ? '⏹ Exam Ended' : isRunning ? '⏸ Pause Exam' : '▶ Start Exam'}
        </button>

        <button
          onClick={() => handleReset(EXAM_DURATION_SECONDS)}
          style={{
            padding: '9px 18px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            color: '#334155',
            fontWeight: 700,
            fontSize: '13.5px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset (30m)
        </button>

        {/* Quick Demo Button for Live Classroom Testing */}
        <button
          onClick={() => handleReset(10)}
          style={{
            padding: '9px 14px',
            borderRadius: '8px',
            border: '1px dashed #94a3b8',
            backgroundColor: '#f8fafc',
            color: '#475569',
            fontWeight: 600,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          ⚡ Demo 10s Countdown
        </button>
      </div>
    </div>
  );
};