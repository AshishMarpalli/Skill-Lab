// ============================================================================
// DAY 3 • MODULE 08 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod08_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Responsive Photo / Course Gallery" with a Phone / Tablet / Laptop
// preview switcher!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a state:
//    const [device, setDevice] = useState<'phone' | 'tablet' | 'laptop'>('phone');
//
// 2. Add 3 buttons at the top (Phone, Tablet, Laptop).
//
// 3. Render 4 cards in a CSS Grid where:
//    - phone  -> 1 column  (maxWidth: '340px')
//    - tablet -> 2 columns (maxWidth: '620px')
//    - laptop -> 3 columns (maxWidth: '100%')
//
// 4. Show an extra "Desktop Info" badge ONLY when device !== 'phone' (like `hidden md:inline`).
// ============================================================================

import React, { useState } from 'react';

type DeviceType = 'phone' | 'tablet' | 'laptop';

const GALLERY_ITEMS = [
  { id: 1, title: 'Web Fundamentals', category: 'Frontend', emoji: '🌐' },
  { id: 2, title: 'React Components', category: 'UI Library', emoji: '⚛️' },
  { id: 3, title: 'Responsive Layouts', category: 'CSS Grid', emoji: '📐' },
  { id: 4, title: 'API Integration', category: 'Backend', emoji: '🔌' }
];

export const Mod08_StudentWorkspace: React.FC = () => {
  // 1. Create device state defaulting to 'phone'
  const [device, setDevice] = useState<DeviceType>('phone');

  // 3. Determine column count and maxWidth based on selected device
  const cols = device === 'phone' ? 1 : device === 'tablet' ? 2 : 3;
  const maxWidth = device === 'phone' ? '340px' : device === 'tablet' ? '620px' : '100%';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* 2. Device Switcher Buttons */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {(
          [
            { id: 'phone', label: '📱 Phone' },
            { id: 'tablet', label: '📟 Tablet' },
            { id: 'laptop', label: '💻 Laptop' }
          ] as const
        ).map((btn) => (
          <button
            key={btn.id}
            onClick={() => setDevice(btn.id)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: device === btn.id ? '2px solid #2563eb' : '1px solid #cbd5e1',
              backgroundColor: device === btn.id ? '#2563eb' : '#ffffff',
              color: device === btn.id ? '#ffffff' : '#334155',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Simulated Device Preview Frame */}
      <div
        style={{
          width: '100%',
          maxWidth,
          margin: '0 auto',
          border: '3px solid #334155',
          borderRadius: '14px',
          padding: '16px',
          backgroundColor: '#f8fafc',
          transition: 'max-width 0.25s ease'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px'
          }}
        >
          <strong style={{ fontSize: '15px', color: '#0f172a' }}>
            Course & Photo Gallery
          </strong>

          {/* 4. Show "Desktop Info" badge ONLY when device !== 'phone' */}
          {device !== 'phone' && (
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                backgroundColor: '#dcfce7',
                color: '#15803d',
                padding: '4px 10px',
                borderRadius: '999px'
              }}
            >
              Desktop Info
            </span>
          )}
        </div>

        {/* 3. Render 4 cards in a responsive CSS Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: '12px'
          }}
        >
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}
            >
              <div style={{ fontSize: '24px' }}>{item.emoji}</div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#2563eb' }}>
                {item.category}
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Mod08_StudentWorkspace;
