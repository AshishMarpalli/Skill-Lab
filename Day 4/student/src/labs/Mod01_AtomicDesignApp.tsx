// 1. Import React and useState
import React, { useState } from 'react';

// 2. ATOM 1: Reusable <AtomBadge /> (smallest building block — like 1 LEGO brick!)
const AtomBadge: React.FC<{ color: 'blue' | 'green' | 'amber'; text: string }> = ({ color, text }) => {
  // 3. Dictionary mapping color names to background & text colors
  const colors = {
    blue: { bg: '#dbeafe', fg: '#1d4ed8' },
    green: { bg: '#dcfce7', fg: '#15803d' },
    amber: { bg: '#fef3c7', fg: '#92400e' }
  }[color];

  return (
    <span style={{ backgroundColor: colors.bg, color: colors.fg, padding: '3px 10px', borderRadius: '999px', fontSize: '11px', fontWeight: 800 }}>
      {text}
    </span>
  );
};

// 4. ATOM 2: Reusable <AtomButton /> (standardized button used everywhere)
const AtomButton: React.FC<{ variant: 'primary' | 'outline'; onClick: () => void; children: React.ReactNode }> = ({
  variant,
  onClick,
  children
}) => (
  <button
    onClick={onClick}
    style={{
      padding: '8px 14px',
      borderRadius: '8px',
      border: variant === 'outline' ? '1px solid #cbd5e1' : 'none',
      backgroundColor: variant === 'primary' ? '#2563eb' : '#ffffff',
      color: variant === 'primary' ? '#ffffff' : '#334155',
      fontWeight: 700,
      fontSize: '13px',
      cursor: 'pointer'
    }}
  >
    {children}
  </button>
);

// 5. MOLECULE: <CourseCard /> combines Atoms (Badge + Title + Button) into a complete card
const CourseCard: React.FC<{
  title: string;
  tag: string;
  tagColor: 'blue' | 'green' | 'amber';
  enrolled: boolean;
  onToggle: () => void;
}> = ({ title, tag, tagColor, enrolled, onToggle }) => (
  <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'space-between' }}>
    <div>
      {/* 6. Reuse Atom 1 inside the Molecule */}
      <AtomBadge color={tagColor} text={tag} />
      <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px' }}>{title}</h4>
      <div style={{ fontSize: '12.5px', color: enrolled ? '#15803d' : '#64748b', fontWeight: 700 }}>
        {enrolled ? '✅ Enrolled' : 'Not enrolled yet'}
      </div>
    </div>
    {/* 7. Reuse Atom 2 inside the Molecule */}
    <AtomButton variant={enrolled ? 'outline' : 'primary'} onClick={onToggle}>
      {enrolled ? 'Drop Course' : 'Enroll Now +'}
    </AtomButton>
  </div>
);

// 8. ORGANISM: Main page combining multiple CourseCards + a live summary bar
export const Mod01_AtomicDesignApp: React.FC = () => {
  // 9. Track which course IDs the student enrolled in
  const [enrolledIds, setEnrolledIds] = useState<number[]>([1]);

  const courses = [
    { id: 1, title: 'React Context & Reducers', tag: 'CORE', tagColor: 'blue' as const },
    { id: 2, title: 'Performance & Memoization', tag: 'SPEED', tagColor: 'green' as const },
    { id: 3, title: 'Live Charts & Streams', tag: 'DATA', tagColor: 'amber' as const }
  ];

  // 10. Toggle enroll/drop immutably
  const toggleCourse = (id: number) => {
    setEnrolledIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* 11. Summary Bar showing Atomic Hierarchy */}
      <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#1e3a8a' }}>
          ⚛️ Atoms (Badge + Button) → Molecule (CourseCard) → Organism (Grid)
        </span>
        <AtomBadge color="green" text={`Enrolled: ${enrolledIds.length} / ${courses.length}`} />
      </div>

      {/* 12. Render 3 CourseCard Molecules */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        {courses.map((c) => (
          <CourseCard
            key={c.id}
            title={c.title}
            tag={c.tag}
            tagColor={c.tagColor}
            enrolled={enrolledIds.includes(c.id)}
            onToggle={() => toggleCourse(c.id)}
          />
        ))}
      </div>
    </div>
  );
};
