// ============================================================================
// DAY 4 • MODULE 01 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod01_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Gym / Club Membership Cards" screen using Atomic Design!
//
// FOLLOW THESE 4 STEPS:
// 1. Create an Atom `<PlanBadge text="..." color="blue" | "green" />`.
// 2. Create an Atom `<ActionButton label="..." active={...} onClick={...} />`.
// 3. Combine both Atoms inside a Molecule `<PlanCard title="..." price="..." />`.
// 4. Render 2–3 `<PlanCard />`s inside your main component so clicking the
//    button selects/unselects a plan and updates a counter at the top!
// ============================================================================

// 1. Import React and the useState hook for tracking joined membership plans
import React, { useState } from 'react';

// 2. ATOM 1: Reusable <PlanBadge /> (smallest UI building block for plan tiers & counters)
const PlanBadge: React.FC<{ text: string; color: 'blue' | 'green' }> = ({ text, color }) => {
  // 3. Dictionary mapping color props ('blue' or 'green') to background and text hex codes
  const styles = {
    blue: { bg: '#dbeafe', fg: '#1d4ed8' },
    green: { bg: '#dcfce7', fg: '#15803d' }
  }[color];

  return (
    <span
      style={{
        backgroundColor: styles.bg,
        color: styles.fg,
        padding: '3px 10px',
        borderRadius: '999px',
        fontSize: '11px',
        fontWeight: 800,
        display: 'inline-block'
      }}
    >
      {text}
    </span>
  );
};

// 4. ATOM 2: Reusable <ActionButton /> (toggles styling based on whether the plan is active)
const ActionButton: React.FC<{
  label: string;
  active: boolean;
  onClick: () => void;
}> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: '8px 14px',
      borderRadius: '8px',
      // Switch between an outlined button (when already joined) and a solid blue button (when available)
      border: active ? '1px solid #cbd5e1' : 'none',
      backgroundColor: active ? '#ffffff' : '#2563eb',
      color: active ? '#334155' : '#ffffff',
      fontWeight: 700,
      fontSize: '13px',
      cursor: 'pointer',
      width: '100%'
    }}
  >
    {label}
  </button>
);

// 5. MOLECULE: <PlanCard /> combines Atoms (PlanBadge + ActionButton) with Title & Price
const PlanCard: React.FC<{
  title: string;
  price: string;
  badgeText: string;
  badgeColor: 'blue' | 'green';
  joined: boolean;
  onToggle: () => void;
}> = ({ title, price, badgeText, badgeColor, joined, onToggle }) => (
  <div
    style={{
      border: '1px solid #cbd5e1',
      borderRadius: '12px',
      padding: '16px',
      backgroundColor: '#f8fafc',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      justifyContent: 'space-between'
    }}
  >
    <div>
      {/* 6. Reuse Atom 1 (<PlanBadge />) inside the Molecule */}
      <PlanBadge text={badgeText} color={badgeColor} />
      <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px', color: '#0f172a' }}>{title}</h4>
      <div style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
        {price}
      </div>
      {/* Show live membership status text based on the 'joined' boolean prop */}
      <div style={{ fontSize: '12.5px', color: joined ? '#15803d' : '#64748b', fontWeight: 700 }}>
        {joined ? '✅ Active Membership' : 'Available to join'}
      </div>
    </div>

    {/* 7. Reuse Atom 2 (<ActionButton />) inside the Molecule */}
    <ActionButton
      label={joined ? 'Leave Plan' : 'Join Plan +'}
      active={joined}
      onClick={onToggle}
    />
  </div>
);

// 8. ORGANISM: Main Workspace component combining multiple PlanCards + live summary bar
export const Mod01_StudentWorkspace: React.FC = () => {
  // 9. Track an array of joined plan IDs (defaults to plan #1 selected)
  const [joinedIds, setJoinedIds] = useState<number[]>([1]);

  // 10. Static list of available gym/club membership tiers
  const plans = [
    { id: 1, title: 'Basic Gym Access', price: '$29 / mo', badgeText: 'STARTER', badgeColor: 'blue' as const },
    { id: 2, title: 'Pro Fitness + Pool', price: '$59 / mo', badgeText: 'POPULAR', badgeColor: 'green' as const },
    { id: 3, title: 'All-Access VIP Club', price: '$99 / mo', badgeText: 'PREMIUM', badgeColor: 'blue' as const }
  ];

  // 11. Immutably add or remove a plan ID when a user clicks Join/Leave
  const togglePlan = (id: number) => {
    setJoinedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* 12. Top Summary Bar displaying title and live "Joined Plans" counter badge */}
      <div
        style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '10px',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#1e3a8a' }}>
          🏋️ Gym & Club Memberships
        </span>
        {/* Reuse Atom 1 (<PlanBadge />) to display the live joined count */}
        <PlanBadge
          text={`Joined Plans: ${joinedIds.length} / ${plans.length}`}
          color="green"
        />
      </div>

      {/* 13. Responsive CSS Grid rendering all 3 <PlanCard /> Molecules */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px'
        }}
      >
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            title={plan.title}
            price={plan.price}
            badgeText={plan.badgeText}
            badgeColor={plan.badgeColor}
            joined={joinedIds.includes(plan.id)}
            onToggle={() => togglePlan(plan.id)}
          />
        ))}
      </div>
    </div>
  );
};

// 14. Export component as default for the lab workspace runner
export default Mod01_StudentWorkspace;