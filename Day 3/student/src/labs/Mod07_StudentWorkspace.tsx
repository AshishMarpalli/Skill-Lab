

// ============================================================================
// DAY 3 • MODULE 07 STUDENT TASK (Use REAL Tailwind className="..."!)
// File: src/labs/Mod07_StudentWorkspace.tsx
//
// NOTE: Real Tailwind utility classes are already enabled offline in src/index.css!
// You do NOT need inline `style={{...}}` — just write `className="..."`!
//
// YOUR GOAL:
// Build a "Student Pro Plan Card" + "3-Feature Grid" using Tailwind classes.
//
// FOLLOW THESE 4 STEPS:
// 1. Create a dark or light Card box using:
//    className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl" (or bg-white)
//
// 2. Inside the card, put a Header row with `className="flex items-center justify-between mb-4"`
//    showing the Plan Name ("Pro Plan") and a Pill Badge (`rounded-full px-3 py-1 bg-blue-600 text-xs font-bold`).
//
// 3. Add a 3-column feature row using `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4"`.
//
// 4. Add a full-width Button with hover state:
//    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
// ============================================================================

// 1. Import React and useState to track interactive enrollment state
import React, { useState } from 'react';

// 2. Shape of one feature card in the 3-column grid
interface PlanFeature {
  title: string;
  description: string;
}

// 3. Data for the 3-column feature row
const PRO_FEATURES: PlanFeature[] = [
  {
    title: 'Unlimited Labs',
    description: 'Access all React, TypeScript & Tailwind practice sandboxes.'
  },
  {
    title: '1-on-1 Mentorship',
    description: 'Weekly live code reviews and doubt-clearing sessions.'
  },
  {
    title: 'Verified Certificate',
    description: 'Shareable completion badge for LinkedIn and resumes.'
  }
];

export const Mod07_StudentWorkspace: React.FC = () => {
  // 4. Track Upgrade button state
  const [enrolled, setEnrolled] = useState<boolean>(false);

  return (
    // 5. Outer dark Card box
    <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl">
      {/* 6. Header row with Plan Name and Pill Badge */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xl font-extrabold">Pro Plan</div>
          <div className="text-sm text-slate-300">
            Everything you need for full-stack mastery
          </div>
        </div>

        <span className="rounded-full px-3 py-1 bg-blue-600 text-xs font-bold">
          STUDENT SPECIAL • ₹499/mo
        </span>
      </div>

      {/* 7. 3-column responsive feature grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
        {PRO_FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="p-4 rounded-xl bg-slate-800 border border-slate-700"
          >
            <div className="font-bold text-base text-blue-400 mb-1">
              {feature.title}
            </div>
            <div className="text-sm text-slate-300">
              {feature.description}
            </div>
          </div>
        ))}
      </div>

      {/* 8. Full-width Button with hover state */}
      <button
        type="button"
        onClick={() => setEnrolled(!enrolled)}
        className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
      >
        {enrolled ? '✓ Enrolled in Pro Plan' : 'Upgrade to Pro Plan'}
      </button>
    </div>
  );
};