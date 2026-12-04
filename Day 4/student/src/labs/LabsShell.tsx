import React, { useState, useEffect } from 'react';
import sjbitLogo from '../assets/sjbit-logo.png';
import parvamLogo from '../assets/parvam-logo.png';
import { createRequestToken, verifyLabToken, readSealedProgress, writeSealedProgress } from '@sjbit/gate';
import { Mod01_AtomicDesignApp } from './Mod01_AtomicDesignApp';
import { Mod01_StudentWorkspace } from './Mod01_StudentWorkspace';
import { Mod02_ContextThemeApp } from './Mod02_ContextThemeApp';
import { Mod02_StudentWorkspace } from './Mod02_StudentWorkspace';
import { Mod03_MultiContextApp } from './Mod03_MultiContextApp';
import { Mod03_StudentWorkspace } from './Mod03_StudentWorkspace';
import { Mod04_ReducerCartApp } from './Mod04_ReducerCartApp';
import { Mod04_StudentWorkspace } from './Mod04_StudentWorkspace';
import { Mod05_ReactMemoApp } from './Mod05_ReactMemoApp';
import { Mod05_StudentWorkspace } from './Mod05_StudentWorkspace';
import { Mod06_MemoCallbackApp } from './Mod06_MemoCallbackApp';
import { Mod06_StudentWorkspace } from './Mod06_StudentWorkspace';
import { Mod07_LazySuspenseApp } from './Mod07_LazySuspenseApp';
import { Mod07_StudentWorkspace } from './Mod07_StudentWorkspace';
import { Mod08_SvgChartsApp } from './Mod08_SvgChartsApp';
import { Mod08_StudentWorkspace } from './Mod08_StudentWorkspace';
import { Mod09_LiveStreamApp } from './Mod09_LiveStreamApp';
import { Mod09_StudentWorkspace } from './Mod09_StudentWorkspace';
import { Mod10_Day4CapstoneApp } from './Mod10_Day4CapstoneApp';
import { Mod10_StudentWorkspace } from './Mod10_StudentWorkspace';

// ============================================================================
// DAY 4 • GLOBAL STATE, PERFORMANCE OPTIMIZATION & REAL-TIME STREAMS
// ============================================================================

interface LabConfig {
  id: number;
  title: string;
  storyTitle: string;
  story: string;
  deepDive: string;
  refFile: string;
  whatToDo: string;
  whatHappens: string;
  taskFile: string;
  taskHint: string;
  checklist?: string[];
  pillars: Array<{ label: string; color: string; desc: string }>;
}

const LAB_CONFIGS: Record<number, LabConfig> = {
  1: {
    id: 1,
    title: 'Atomic UI Building Blocks (Atoms -> Molecules -> Page)',
    storyTitle: 'Building a House From Bricks -> Walls -> Rooms',
    story:
      'You do not build a house out of one giant rock! You make small bricks (Atoms: Badge, Button), join bricks into a wall (Molecule: CourseCard), and join walls into a room (Organism: Course Grid). If you change the Button color once, every card across the entire app updates automatically!',
    deepDive:
      'Atomic Design has 3 simple levels: (1) Atoms = tiny single elements (<AtomBadge />, <AtomButton />); (2) Molecules = small groups of atoms (<CourseCard />); (3) Organisms = full sections (Header + Course Grid).',
    refFile: 'src/labs/Mod01_AtomicDesignApp.tsx',
    whatToDo:
      'Click "Enroll Now +" and "Drop Course" on the 3 cards and watch the Enrolled Badge at the top update live!',
    whatHappens:
      'All 3 cards reuse the same <AtomBadge /> and <AtomButton /> inside <CourseCard />—zero repeated button/badge styling!',
    taskFile: 'src/labs/Mod01_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod01_StudentWorkspace.tsx in VS Code and build a Gym / Club Membership page using 2 Atoms + 1 Molecule Card!',
    checklist: [
      '1. Create Atom 1: <PlanBadge text="..." color="blue" | "green" />',
      '2. Create Atom 2: <ActionButton label="..." active={...} onClick={...} />',
      '3. Create Molecule: <PlanCard /> combining PlanBadge + Title + Price + ActionButton',
      '4. Render 2–3 <PlanCard />s and show a live "Joined Plans" count badge at the top'
    ],
    pillars: [
      { label: '1. ATOMS (TINY PARTS)', color: '#2563eb', desc: 'Single reusable pieces like Button, Badge, or Input.' },
      { label: '2. MOLECULES (CARDS)', color: '#16a34a', desc: 'Combine 2–3 Atoms into one clean <CourseCard />.' },
      { label: '3. ONE CHANGE = ALL UPDATE', color: '#7c3aed', desc: 'Edit <AtomButton /> once and every screen updates!' },
      { label: '4. CLEAN PROPS', color: '#ea580c', desc: 'Pass data down and click callbacks up cleanly.' }
    ]
  },
  2: {
    id: 2,
    title: 'React Context API (Broadcast Radio Instead of Passing Notes)',
    storyTitle: 'School Loudspeaker Announcement vs Passing Paper Notes Row-by-Row',
    story:
      'Passing a theme or user name through 5 components (Grandparent -> Parent -> Child -> Grandchild) is annoying Prop Drilling! React Context is a School Loudspeaker (Provider): broadcast it ONCE at the top, and any component anywhere can tune in with useContext()!',
    deepDive:
      'createContext() creates the radio channel, <ThemeContext.Provider value={...}> broadcasts the state, and useContext(ThemeContext) reads it in any nested component directly.',
    refFile: 'src/labs/Mod02_ContextThemeApp.tsx',
    whatToDo:
      'Click "Switch to Dark Mode" inside Level 3 DeepChildCard, OR click "Toggle From Top" at Level 1!',
    whatHappens:
      'Level 2 MiddleWrapper receives ZERO props, yet Level 3 reads and updates the theme directly via useContext(ThemeContext)!',
    taskFile: 'src/labs/Mod02_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod02_StudentWorkspace.tsx in VS Code and build a Font Size Context (14px / 20px) across 3 component levels!',
    checklist: [
      '1. Create FontContext with createContext() holding size and toggleSize',
      '2. Wrap your UI in <FontContext.Provider value={{ size, toggleSize }}>',
      '3. Create <MiddleBox /> with ZERO props that renders <DeepReader />',
      '4. Inside <DeepReader />, call useContext(FontContext) to read & toggle font size'
    ],
    pillars: [
      { label: '1. createContext()', color: '#2563eb', desc: 'Creates a shared data channel.' },
      { label: '2. <Provider value>', color: '#16a34a', desc: 'Wraps the app and broadcasts live state.' },
      { label: '3. useContext()', color: '#7c3aed', desc: 'Any deep child reads the data in 1 line.' },
      { label: '4. ZERO PROP DRILLING', color: '#ea580c', desc: 'Middle components stay clean and uncluttered.' }
    ]
  },
  3: {
    id: 3,
    title: 'Multi-Context App (User Login + Live Toast Alerts)',
    storyTitle: '2 Separate Channels: Security ID Card + Announcement Bell',
    story:
      'Real apps separate concerns: an AuthContext remembers who is logged in, and a NotificationContext pops up green/red Toast messages anywhere in the app!',
    deepDive:
      'Splitting Auth and Notifications into separate Contexts prevents unnecessary re-renders and keeps code modular.',
    refFile: 'src/labs/Mod03_MultiContextApp.tsx',
    whatToDo:
      'Type your name and click "Login Now →", then click "Mark Attendance", "Test Error Toast", and "Logout"!',
    whatHappens:
      'AuthContext updates the TopNav header while ToastContext pops up green/red notification banners from any button!',
    taskFile: 'src/labs/Mod03_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod03_StudentWorkspace.tsx in VS Code and combine UserContext + AlertContext!',
    checklist: [
      '1. Create UserContext (user, login, logout) and AlertContext (showAlert)',
      '2. Wrap your app in BOTH Providers',
      '3. Read UserContext in <HeaderBar /> to show username & Logout button',
      '4. Trigger showAlert(...) from Login, Save Profile, and Logout buttons'
    ],
    pillars: [
      { label: '1. AUTH CONTEXT', color: '#2563eb', desc: 'Tracks logged-in student & login/logout actions.' },
      { label: '2. TOAST CONTEXT', color: '#16a34a', desc: 'Any button can trigger showToast("Saved!").' },
      { label: '3. CUSTOM HOOKS', color: '#7c3aed', desc: 'Wrap useContext inside useAuth() and useToast().' },
      { label: '4. CLEAN SEPARATION', color: '#ea580c', desc: 'Each context owns one clear responsibility.' }
    ]
  },
  4: {
    id: 4,
    title: 'useReducer Hook (Vending Machine State Controller)',
    storyTitle: 'Vending Machine: Press Button ("ADD_ITEM") -> Machine Handles All Rules!',
    story:
      'When state has 5+ actions (Add, Remove, Clear, Apply Coupon, Reset), scattered setState calls get messy. useReducer puts ALL rules in one neat switch-case machine: you just dispatch({ type: "ADD_ITEM" })!',
    deepDive:
      'useReducer(reducerFn, initialState) returns [state, dispatch]. Every state change flows through one predictable pure reducer function.',
    refFile: 'src/labs/Mod04_ReducerCartApp.tsx',
    whatToDo:
      'Click "+ Add Coffee", "+ Add Biryani", "Apply ₹20 Coupon", "Remove", and "Reset Cart" while watching the dark "Last Dispatched" bar!',
    whatHappens:
      'Every button sends a simple action object to cartReducer(state, action), which calculates the new cart cleanly in one switch block!',
    taskFile: 'src/labs/Mod04_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod04_StudentWorkspace.tsx in VS Code and build a Campus Wallet with DEPOSIT_100, SPEND_40, and RESET actions!',
    checklist: [
      '1. Write walletReducer(state, action) with switch (action.type)',
      '2. Handle DEPOSIT_100, SPEND_40 (guarding balance >= 40!), and RESET',
      '3. Connect it with useReducer(walletReducer, { balance: 200, log: "Started" })',
      '4. Add 3 buttons calling dispatch({ type: "..." }) and show balance + log'
    ],
    pillars: [
      { label: '1. ONE REDUCER FUNCTION', color: '#2563eb', desc: 'All update rules live in one clean switch statement.' },
      { label: '2. dispatch({ type })', color: '#16a34a', desc: 'Buttons send simple action names like "ADD" or "RESET".' },
      { label: '3. PURE & PREDICTABLE', color: '#7c3aed', desc: 'Easy to test and debug every state transition.' },
      { label: '4. COMPLEX STATE', color: '#ea580c', desc: 'Ideal when multiple fields change together.' }
    ]
  },
  5: {
    id: 5,
    title: 'React.memo (Skip Re-Drawing Unchanged Cards)',
    storyTitle: 'Only Repaint the Wall That Got Dirty — Don’t Repaint the Whole House!',
    story:
      'Normally, when a parent state changes (like typing in a search box), React re-renders ALL child cards even if their props didn’t change! Wrapping a child in React.memo() tells React: "Skip re-drawing me unless MY props changed!"',
    deepDive:
      'React.memo shallow-compares props before re-rendering, keeping big lists silky smooth.',
    refFile: 'src/labs/Mod05_ReactMemoApp.tsx',
    whatToDo:
      'Type any text in the input box and watch the red vs green render counters! Then click "Change Child Prop".',
    whatHappens:
      'Typing in the parent input forces NormalCard to re-render on every keystroke, while MemoCard (wrapped in React.memo) skips re-rendering until its own prop changes!',
    taskFile: 'src/labs/Mod05_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod05_StudentWorkspace.tsx in VS Code and compare NormalBox vs React.memo(MemoBox)!',
    checklist: [
      '1. Create <NormalBox label="..." /> counting renders with useRef(0)',
      '2. Create <MemoBox label="..." /> wrapped in React.memo(...) counting renders',
      '3. Add an unrelated searchText <input> in the parent component',
      '4. Type in the input and verify MemoBox stays at 1 render!'
    ],
    pillars: [
      { label: '1. RENDER COUNTERS', color: '#2563eb', desc: 'Measure which components re-render unnecessarily.' },
      { label: '2. React.memo(Card)', color: '#16a34a', desc: 'Skips re-render when props are identical.' },
      { label: '3. SMOOTH TYPING', color: '#7c3aed', desc: 'Typing in inputs stays instant even with 100+ items.' },
      { label: '4. MEASURE FIRST', color: '#ea580c', desc: 'Optimize components that actually do heavy work.' }
    ]
  },
  6: {
    id: 6,
    title: 'useMemo & useCallback (Save Heavy Math & Keep Functions Stable)',
    storyTitle: 'Writing Exam Formula Answers on a Sticky Note Instead of Recalculating Every Second',
    story:
      'If sorting/filtering 5,000 rows takes time, useMemo caches the answer until the list or search actually changes! And useCallback keeps a button’s function reference identical so React.memo children don’t accidentally re-render.',
    deepDive:
      'useMemo(() => heavyWork(), [deps]) caches computed values; useCallback((id) => ..., [deps]) caches function references.',
    refFile: 'src/labs/Mod06_MemoCallbackApp.tsx',
    whatToDo:
      'Click "🎨 Toggle Unrelated Theme" several times, then click "✅ Memoized Child Button"!',
    whatHappens:
      'Toggling Theme does NOT re-run the Heavy Math (thanks to useMemo) and does NOT re-render the Memoized Child Button (thanks to useCallback)!',
    taskFile: 'src/labs/Mod06_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod06_StudentWorkspace.tsx in VS Code and combine useMemo + useCallback + React.memo!',
    checklist: [
      '1. Create count state and an unrelated note input state',
      '2. Cache count * 1000 inside useMemo(..., [count])',
      '3. Wrap addOne inside useCallback(..., [])',
      '4. Pass addOne to a React.memo child button and verify renders stay at 1 while typing'
    ],
    pillars: [
      { label: '1. useMemo (VALUES)', color: '#2563eb', desc: 'Caches expensive filter/sort results.' },
      { label: '2. useCallback (FUNCTIONS)', color: '#16a34a', desc: 'Prevents new function creation on every render.' },
      { label: '3. DEPENDENCY ARRAY', color: '#7c3aed', desc: 'Recomputes ONLY when listed dependencies change.' },
      { label: '4. PAIRS WITH React.memo', color: '#ea580c', desc: 'Keeps memoized child props truly stable.' }
    ]
  },
  7: {
    id: 7,
    title: 'Lazy Loading (React.lazy & Suspense)',
    storyTitle: 'Downloading Movie Chapters Only When You Press Play!',
    story:
      'Why force a student to download the heavy Admin Charts page if they only opened Home? React.lazy() + <Suspense fallback={<Spinner />}> loads heavy pages ONLY when the user clicks them—making startup super fast!',
    deepDive:
      'React.lazy(() => import("./HeavyPage")) splits code into separate chunks loaded on demand.',
    refFile: 'src/labs/Mod07_LazySuspenseApp.tsx',
    whatToDo:
      'Click "📊 Load Heavy Reports (Lazy)" and watch the yellow Suspense fallback appear briefly before the Report chunk finishes downloading!',
    whatHappens:
      'React.lazy() downloads Mod07_HeavyReportChunk.tsx ONLY when needed, keeping initial page load super fast!',
    taskFile: 'src/labs/Mod07_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod07_StudentWorkspace.tsx in VS Code and lazy-load a Settings panel wrapped in <Suspense fallback={...}>!',
    checklist: [
      '1. Import { lazy, Suspense, useState } from "react"',
      '2. Create LazyPanel using React.lazy(() => ...)',
      '3. Add an "Open Settings" button toggling showPanel state',
      '4. Render <LazyPanel /> inside <Suspense fallback={<p>⏳ Loading...</p>}>'
    ],
    pillars: [
      { label: '1. FAST INITIAL LOAD', color: '#2563eb', desc: 'Smaller startup bundle means instant first screen.' },
      { label: '2. React.lazy()', color: '#16a34a', desc: 'Dynamically imports heavy components on demand.' },
      { label: '3. <Suspense fallback>', color: '#7c3aed', desc: 'Shows a clean loading UI while chunk downloads.' },
      { label: '4. CODE SPLITTING', color: '#ea580c', desc: 'Vite automatically bundles lazy imports separately.' }
    ]
  },
  8: {
    id: 8,
    title: 'Data Visualization: Live SVG Charts & KPI Cards',
    storyTitle: 'Cricket Run-Rate Bar Graph Drawn Directly From Numbers!',
    story:
      'Dashboards turn boring arrays of numbers into instant visual Bar Charts and KPI cards! Using simple SVG <rect> bars bound to React state, your chart animates smoothly whenever data changes—with zero heavy chart libraries needed.',
    deepDive:
      'Dynamic SVG width/height calculations map data values to percentages and bar heights cleanly.',
    refFile: 'src/labs/Mod08_SvgChartsApp.tsx',
    whatToDo:
      'Click "+" and "-" on React, TS, APIs, and CSS below the SVG chart!',
    whatHappens:
      'Each click updates the Average/Highest KPI cards AND smoothly resizes the matching SVG <rect> bar height!',
    taskFile: 'src/labs/Mod08_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod08_StudentWorkspace.tsx in VS Code and build a Weekly Expenses SVG Bar Chart + 2 KPI Cards!',
    checklist: [
      '1. Store 3–4 items (Food, Travel, Books) in useState',
      '2. Show Total & Highest KPI cards at the top',
      '3. Draw an <svg> bar chart using <rect height={...} /> for each item',
      '4. Add +/- buttons to animate the SVG bars live'
    ],
    pillars: [
      { label: '1. KPI METRIC CARDS', color: '#2563eb', desc: 'Highlight Total, Average, and Peak at a glance.' },
      { label: '2. SVG <rect> BARS', color: '#16a34a', desc: 'Bind bar height directly to state values.' },
      { label: '3. LIVE INTERACTION', color: '#7c3aed', desc: 'Clicking +/- updates chart bars instantaneously.' },
      { label: '4. ZERO EXTRA LIBRARIES', color: '#ea580c', desc: 'Pure lightweight SVG works everywhere.' }
    ]
  },
  9: {
    id: 9,
    title: 'Real-Time Live Streams & Auto-Polling',
    storyTitle: 'Live Cricket Score / Stock Ticker That Updates Every 2 Seconds!',
    story:
      'Some screens—like live servers, stock prices, or IoT sensors—update automatically without the user clicking Refresh! Using setInterval inside useEffect (with Start/Pause + clearInterval cleanup) streams live data safely.',
    deepDive:
      'Simulated WebSocket/polling streams update rolling history arrays ([newTick, ...prev].slice(0, 10)) without memory leaks.',
    refFile: 'src/labs/Mod09_LiveStreamApp.tsx',
    whatToDo:
      'Watch the CPU Load feed auto-update every 1.2 seconds, then click "⏸️ Pause Stream" and "▶️ Resume Stream"!',
    whatHappens:
      'setInterval streams new ticks into a 6-item rolling window (.slice(0, 6)), and returning clearInterval(timerId) stops ghost timers on Pause!',
    taskFile: 'src/labs/Mod09_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod09_StudentWorkspace.tsx in VS Code and build a Live Stock Price Ticker with Pause/Resume and clearInterval!',
    checklist: [
      '1. Create isRunning (boolean) and prices (number[]) states',
      '2. Inside useEffect(..., [isRunning]), start setInterval every 1000ms',
      '3. Keep only the latest 5 prices with [newPrice, ...prev].slice(0, 5)',
      '4. Return () => clearInterval(id) and add a Pause / Resume button'
    ],
    pillars: [
      { label: '1. AUTO-POLLING', color: '#2563eb', desc: 'useEffect + setInterval fetches fresh ticks automatically.' },
      { label: '2. ROLLING WINDOW', color: '#16a34a', desc: 'Keep last 8–10 ticks with .slice(0, 10).' },
      { label: '3. PAUSE / RESUME', color: '#7c3aed', desc: 'Always let users pause a live stream.' },
      { label: '4. CLEANUP TIMER', color: '#ea580c', desc: 'Return clearInterval(id) to prevent ghost ticks.' }
    ]
  },
  10: {
    id: 10,
    title: 'Grand Capstone: Live Analytics Dashboard (Context + Reducer + Charts)',
    storyTitle: 'Complete Mission Control Dashboard (All Day 4 Skills Combined)',
    story:
      'Combines everything from Day 4: Atomic Cards (Mod 1), Theme/Alert Context (Mod 2–3), useReducer state actions (Mod 4), Memoized performance (Mod 5–6), Live SVG Charts (Mod 8), and Real-Time Stream (Mod 9)!',
    deepDive:
      'Full production-grade dashboard architecture ready for the afternoon 40-Team Pair Project.',
    refFile: 'src/labs/Mod10_Day4CapstoneApp.tsx',
    whatToDo:
      'Toggle Dark/Light Theme, Pause/Resume the live SVG Bar Chart stream, and watch the Average & Peak KPI cards update!',
    whatHappens:
      'Context controls theme, useReducer manages stream actions, useMemo caches KPI math, React.memo skips unnecessary card renders, and SVG draws live bars!',
    taskFile: 'src/labs/Mod10_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod10_StudentWorkspace.tsx in VS Code and combine Context + useReducer + useMemo + SVG Bar Chart!',
    checklist: [
      '1. Add a Light/Dark Theme Context with toggle button',
      '2. Use useReducer to manage metrics[] and streaming boolean',
      '3. Stream new ticks via useEffect + setInterval (with clearInterval cleanup)',
      '4. Compute Average/Peak with useMemo and draw a live SVG Bar Chart'
    ],
    pillars: [
      { label: '1. ATOMIC + CONTEXT', color: '#2563eb', desc: 'Reusable cards reading global theme/user.' },
      { label: '2. REDUCER ENGINE', color: '#16a34a', desc: 'Predictable dispatch actions for all metrics.' },
      { label: '3. MEMOIZED CHARTS', color: '#7c3aed', desc: 'Smooth live SVG bars without lag.' },
      { label: '4. REAL-TIME STREAM', color: '#ea580c', desc: 'Auto-updating feed with Pause/Resume.' }
    ]
  }
};

export const LabsShell: React.FC = () => {
  const [activeMod, setActiveMod] = useState<number>(1);
  const [activeStep, setActiveStep] = useState<'learn' | 'demo' | 'task'>('learn');
  const [unlockedUpTo, setUnlockedUpTo] = useState<number>(() => readSealedProgress());

  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  const [challengeCode, setChallengeCode] = useState<number>(() => createRequestToken());
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');

  useEffect(() => {
    writeSealedProgress(unlockedUpTo);
  }, [unlockedUpTo]);

  const handleTrainerVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await verifyLabToken(challengeCode, activeMod, pinInput);
    if (ok) {
      const next = Math.max(unlockedUpTo, activeMod + 1);
      setUnlockedUpTo(next);
      setShowPinModal(false);
      setPinInput('');
      setPinError('');
    } else {
      setPinError(`❌ Invalid unlock code for Request #${challengeCode}.`);
    }
  };

  const isCurrentVerified = unlockedUpTo > activeMod;
  const currentConfig = LAB_CONFIGS[activeMod];

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f1f5f9',
        fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
        color: '#0f172a'
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '12px 28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={sjbitLogo}
              alt="SJBIT Logo"
              style={{ height: '56px', backgroundColor: '#ffffff', padding: '4px 8px', borderRadius: '10px', objectFit: 'contain' }}
            />
            <img
              src={parvamLogo}
              alt="ParvaM Logo"
              style={{ height: '56px', backgroundColor: '#ffffff', padding: '4px 10px', borderRadius: '10px', objectFit: 'contain' }}
            />
          </div>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
              SJBIT Day 4 • Global State, Performance &amp; Live Streams
            </span>
            <h1 style={{ margin: '2px 0 0 0', fontSize: '18px', fontWeight: 800 }}>
              Module {String(activeMod).padStart(2, '0')}: {currentConfig?.title}
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
            const isUnlocked = num <= unlockedUpTo;
            const isActive = num === activeMod;
            return (
              <button
                key={num}
                onClick={() => {
                  if (isUnlocked) {
                    setActiveMod(num);
                    setActiveStep('learn');
                  }
                }}
                disabled={!isUnlocked}
                title={isUnlocked ? `Open Module ${num}` : `Locked — Ask Trainer to unlock`}
                style={{
                  padding: '8px 13px',
                  borderRadius: '8px',
                  border: isActive ? '2px solid #38bdf8' : '1px solid #334155',
                  backgroundColor: isActive ? '#2563eb' : isUnlocked ? '#1e293b' : '#0f172a',
                  color: isUnlocked ? '#ffffff' : '#64748b',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: isUnlocked ? 'pointer' : 'not-allowed',
                  opacity: isUnlocked ? 1 : 0.65
                }}
              >
                {isUnlocked ? (num < unlockedUpTo ? `✅ Mod ${num}` : `Mod ${num}`) : `🔒 Mod ${num}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean 3-Step Switcher Bar */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '12px 28px' }}>
        <div style={{ width: '100%', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {[
            { id: 'learn' as const, label: '1. Understand (Story & Idea)' },
            { id: 'demo' as const, label: '2. Try Working Example' },
            { id: 'task' as const, label: '3. Your Coding Task & Unlock' }
          ].map((step) => {
            const active = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  border: active ? '2px solid #2563eb' : '1px solid #cbd5e1',
                  backgroundColor: active ? '#eff6ff' : '#f8fafc',
                  color: active ? '#1d4ed8' : '#475569',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  cursor: 'pointer'
                }}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          width: '100%',
          boxSizing: 'border-box',
          padding: '20px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '18px'
        }}
      >
        {currentConfig && activeStep === 'learn' && (
          <>
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '16px', padding: '24px 28px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase', marginBottom: '6px' }}>
                💡 Real-World Story
              </div>
              <h2 style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: 800 }}>{currentConfig.storyTitle}</h2>
              <p style={{ margin: '0 0 16px 0', fontSize: '15px', lineHeight: 1.65, color: '#334155' }}>{currentConfig.story}</p>
              <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '14px 16px', fontSize: '14px', color: '#14532d', lineHeight: 1.6 }}>
                <strong>🔍 How it works in simple words:</strong> {currentConfig.deepDive}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
              {currentConfig.pillars.map((p, idx) => (
                <div key={idx} style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderTop: `4px solid ${p.color}`, borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: p.color, marginBottom: '6px' }}>{p.label}</div>
                  <div style={{ fontSize: '13.5px', color: '#334155', lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setActiveStep('demo')}
                style={{ backgroundColor: '#2563eb', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}
              >
                Next: Try Working Example →
              </button>
            </div>
          </>
        )}

        {currentConfig && activeStep === 'demo' && (
          <>
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '16px', padding: '24px 28px' }}>
              <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '10px 14px', marginBottom: '14px', fontSize: '13.5px', color: '#1e3a8a' }}>
                <strong>📂 File to Open &amp; Analyze in VS Code:</strong> <code>Day 4/student/{currentConfig.refFile}</code>
              </div>
              <h2 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 800 }}>👀 Try This Working App First</h2>
              <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#475569' }}>{currentConfig.whatToDo}</p>

              {activeMod === 1 && <Mod01_AtomicDesignApp />}
              {activeMod === 2 && <Mod02_ContextThemeApp />}
              {activeMod === 3 && <Mod03_MultiContextApp />}
              {activeMod === 4 && <Mod04_ReducerCartApp />}
              {activeMod === 5 && <Mod05_ReactMemoApp />}
              {activeMod === 6 && <Mod06_MemoCallbackApp />}
              {activeMod === 7 && <Mod07_LazySuspenseApp />}
              {activeMod === 8 && <Mod08_SvgChartsApp />}
              {activeMod === 9 && <Mod09_LiveStreamApp />}
              {activeMod === 10 && <Mod10_Day4CapstoneApp />}

              <div style={{ marginTop: '16px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '12px 14px', fontSize: '13.5px', color: '#14532d' }}>
                <strong>⚙️ What you just saw:</strong> {currentConfig.whatHappens}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <button
                onClick={() => setActiveStep('learn')}
                style={{ backgroundColor: '#ffffff', color: '#334155', border: '1px solid #cbd5e1', padding: '10px 18px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}
              >
                ← Back to Story
              </button>
              <button
                onClick={() => setActiveStep('task')}
                style={{ backgroundColor: '#2563eb', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}
              >
                Next: Do Your Coding Task →
              </button>
            </div>
          </>
        )}

        {currentConfig && activeStep === 'task' && (
          <>
            <div style={{ backgroundColor: '#ffffff', border: '2px solid #2563eb', borderRadius: '16px', padding: '24px 28px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px', marginBottom: '14px' }}>
                <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '10px', padding: '10px 14px', fontSize: '13px', color: '#9a3412' }}>
                  <strong>✏️ File to Edit in VS Code:</strong><br />
                  <code>Day 4/student/{currentConfig.taskFile}</code>
                </div>
                <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '10px 14px', fontSize: '13px', color: '#1e3a8a' }}>
                  <strong>📂 Reference File to Check &amp; Analyze:</strong><br />
                  <code>Day 4/student/{currentConfig.refFile}</code>
                </div>
              </div>

              <h2 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 800 }}>💻 Your Coding Task (Save with <code>Ctrl + S</code>)</h2>
              <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#475569' }}>{currentConfig.taskHint}</p>

              {currentConfig.checklist && currentConfig.checklist.length > 0 && (
                <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px 16px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', marginBottom: '6px' }}>
                    📋 What You Must Implement:
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px', color: '#334155', lineHeight: 1.6 }}>
                    {currentConfig.checklist.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              )}

              {activeMod === 1 && <Mod01_StudentWorkspace />}
              {activeMod === 2 && <Mod02_StudentWorkspace />}
              {activeMod === 3 && <Mod03_StudentWorkspace />}
              {activeMod === 4 && <Mod04_StudentWorkspace />}
              {activeMod === 5 && <Mod05_StudentWorkspace />}
              {activeMod === 6 && <Mod06_StudentWorkspace />}
              {activeMod === 7 && <Mod07_StudentWorkspace />}
              {activeMod === 8 && <Mod08_StudentWorkspace />}
              {activeMod === 9 && <Mod09_StudentWorkspace />}
              {activeMod === 10 && <Mod10_StudentWorkspace />}
            </div>

            <div
              style={{
                backgroundColor: isCurrentVerified ? '#f0fdf4' : '#fffbeb',
                border: `2px solid ${isCurrentVerified ? '#16a34a' : '#f59e0b'}`,
                borderRadius: '14px',
                padding: '18px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px'
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: 800, color: isCurrentVerified ? '#15803d' : '#92400e' }}>
                  {isCurrentVerified
                    ? `✅ Module ${activeMod} Verified! ${activeMod < 10 ? `Module ${activeMod + 1} is Unlocked.` : 'All Day 4 Labs Complete!'}`
                    : `🔒 Done? Call Your Trainer to Unlock Module ${activeMod < 10 ? activeMod + 1 : 'Final'}`}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', color: isCurrentVerified ? '#166534' : '#78350f' }}>
                  {isCurrentVerified
                    ? activeMod < 10 ? `Click "Next: Module ${activeMod + 1}" to continue.` : 'Awesome job! Ready for Day 4 40-Team Sprint.'
                    : `Show your working output to your trainer to unlock Module ${activeMod + 1}.`}
                </p>
              </div>

              {isCurrentVerified ? (
                activeMod < 10 && (
                  <button
                    onClick={() => { setActiveMod(activeMod + 1); setActiveStep('learn'); }}
                    style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}
                  >
                    Next: Module {activeMod + 1} →
                  </button>
                )
              ) : (
                <button
                  onClick={() => { setChallengeCode(createRequestToken()); setPinInput(''); setShowPinModal(true); setPinError(''); }}
                  style={{ backgroundColor: '#d97706', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}
                >
                  🔐 Trainer Verify &amp; Unlock Mod {activeMod < 10 ? activeMod + 1 : 'Final'}
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer style={{ backgroundColor: '#0f172a', color: '#94a3b8', padding: '10px 28px', fontSize: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span>SJBIT Department of CSE × ParvaM Consul-tech Pvt. Ltd. • Day 4 Interactive React Labs</span>
        <span>Save your edits in VS Code with <strong>Ctrl + S</strong> to see live updates</span>
      </footer>

      {/* Trainer PIN Modal */}
      {showPinModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '24px', width: '90%', maxWidth: '400px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 800 }}>🔐 Trainer Verification — Module {activeMod}</h3>
            <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '10px 14px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#1e3a8a' }}>Student Request Code:</span>
              <span style={{ fontFamily: 'Consolas, monospace', fontSize: '20px', fontWeight: 800, color: '#2563eb' }}>{challengeCode}</span>
            </div>
            <input
              type="text"
              autoComplete="one-time-code"
              data-lpignore="true"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleTrainerVerify(e as unknown as React.FormEvent); }}
              placeholder={`Enter Module ${activeMod} code...`}
              autoFocus
              style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '16px', marginBottom: '10px', ...({ WebkitTextSecurity: 'disc' } as React.CSSProperties) }}
            />
            {pinError && <div style={{ color: '#dc2626', fontSize: '12.5px', fontWeight: 600, marginBottom: '12px' }}>{pinError}</div>}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" onClick={() => setShowPinModal(false)} style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
              <button type="button" onClick={(e) => handleTrainerVerify(e as unknown as React.FormEvent)} style={{ padding: '9px 18px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#ffffff', fontWeight: 800, cursor: 'pointer' }}>Unlock →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
