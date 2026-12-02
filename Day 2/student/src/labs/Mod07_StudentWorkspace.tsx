import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 07: CONTROLLED COMPONENTS & MULTI-INPUT FORMS
// Student Build App: SJBIT Smart Transit — College Bus Pass Application
//
// 📌 ARCHITECTURE HIGHLIGHTS:
// 1. Single source of truth (`form` state) drives both the form & live pass card.
// 2. ONE shared `handleChange` handles text inputs, selects, and checkboxes.
// 3. `handleSubmit` uses `e.preventDefault()`, normalizes inputs, issues a
//    pass with a unique ID & fee summary, and resets the form cleanly.
// ============================================================================

type PickupPoint = 'Majestic' | 'Electronic City' | 'Yelahanka' | 'Whitefield' | 'Kengeri';
type PassDuration = 'Monthly' | 'Semester' | 'Annual';

interface BusPassForm {
  studentName: string;
  usn: string;
  pickupPoint: PickupPoint;
  passDuration: PassDuration;
  expressShuttle: boolean;
}

interface IssuedBusPass extends BusPassForm {
  id: string;
  passNumber: string;
  totalFee: number;
  issuedAt: string;
}

const INITIAL_FORM: BusPassForm = {
  studentName: '',
  usn: '',
  pickupPoint: 'Majestic',
  passDuration: 'Semester',
  expressShuttle: false
};

const BASE_FEES: Record<PassDuration, number> = {
  Monthly: 1800,
  Semester: 8500,
  Annual: 15500
};

const ROUTE_CODES: Record<PickupPoint, string> = {
  Majestic: 'RT-01 • Central Hub',
  'Electronic City': 'RT-04 • NICE Corridor',
  Yelahanka: 'RT-07 • North Express',
  Whitefield: 'RT-09 • Outer Ring',
  Kengeri: 'RT-02 • Campus Direct'
};

export const Mod07_StudentWorkspace: React.FC = () => {
  const [form, setForm] = useState<BusPassForm>(INITIAL_FORM);
  const [showRawState, setShowRawState] = useState<boolean>(false);
  const [applications, setApplications] = useState<IssuedBusPass[]>([
    {
      id: 'init-1',
      passNumber: 'SJBIT-26-0418',
      studentName: 'Aarav Sharma',
      usn: '1JB24CS001',
      pickupPoint: 'Majestic',
      passDuration: 'Semester',
      expressShuttle: true,
      totalFee: 9700,
      issuedAt: 'Today, 09:15 AM'
    }
  ]);

  const estimatedFee = BASE_FEES[form.passDuration] + (form.expressShuttle ? 1200 : 0);

  // ONE shared handler for text inputs, dropdowns, AND checkboxes!
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const value =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked
        : target.value;

    setForm((prev) => ({
      ...prev,
      [target.name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // <-- Stops browser from reloading the page!
    if (!form.studentName.trim() || !form.usn.trim()) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newPass: IssuedBusPass = {
      ...form,
      id: `${Date.now()}-${randomCode}`,
      passNumber: `SJBIT-26-${randomCode}`,
      studentName: form.studentName.trim(),
      usn: form.usn.trim().toUpperCase(),
      totalFee: estimatedFee,
      issuedAt: `Today, ${now}`
    };

    setApplications((prev) => [newPass, ...prev]);
    setForm(INITIAL_FORM); // Reset all fields cleanly
  };

  const handleRevoke = (id: string) => {
    setApplications((prev) => prev.filter((item) => item.id !== id));
  };

  const isFormValid = form.studentName.trim().length > 0 && form.usn.trim().length > 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        color: '#0f172a'
      }}
    >
      {/* Top Header Banner */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 18px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#f8fafc',
          boxShadow: '0 8px 20px -6px rgba(15, 23, 42, 0.25)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: 'rgba(56, 189, 248, 0.16)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}
          >
            🚌
          </div>
          <div>
            <div style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em' }}>
              SJBIT Smart Transit Portal
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>
              Academic Year 2026–27 • Instant Digital Student Bus Pass Generator
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowRawState((prev) => !prev)}
          style={{
            padding: '6px 12px',
            borderRadius: '8px',
            border: '1px solid rgba(148, 163, 184, 0.35)',
            backgroundColor: showRawState ? '#38bdf8' : 'rgba(255, 255, 255, 0.08)',
            color: showRawState ? '#0f172a' : '#e2e8f0',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          {showRawState ? 'Hide JSON State' : '{ } Inspect Live State'}
        </button>
      </div>

      {/* Main Split Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '20px',
          alignItems: 'start'
        }}
      >
        {/* LEFT COLUMN: Controlled Application Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            boxShadow: '0 4px 16px -4px rgba(15, 23, 42, 0.06)'
          }}
        >
          <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
              Passenger & Route Details
            </div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              All inputs below are controlled via one shared <code>handleChange</code>
            </div>
          </div>

          {/* Student Name */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 600,
                color: '#334155',
                marginBottom: '5px'
              }}
            >
              Student Full Name <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              name="studentName"
              value={form.studentName}
              onChange={handleChange}
              placeholder="e.g. Ashish Marpalli"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1.5px solid #cbd5e1',
                fontSize: '13.5px',
                outline: 'none',
                boxSizing: 'border-box',
                backgroundColor: '#f8fafc'
              }}
            />
          </div>

          {/* USN */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 600,
                color: '#334155',
                marginBottom: '5px'
              }}
            >
              University Seat Number (USN) <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              name="usn"
              value={form.usn}
              onChange={handleChange}
              placeholder="e.g. 1JB25IS020"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1.5px solid #cbd5e1',
                fontSize: '13.5px',
                outline: 'none',
                boxSizing: 'border-box',
                backgroundColor: '#f8fafc',
                textTransform: 'uppercase'
              }}
            />
          </div>

          {/* Two-Column Selects: Pickup Point + Pass Duration */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px'
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#334155',
                  marginBottom: '5px'
                }}
              >
                Boarding Point
              </label>
              <select
                name="pickupPoint"
                value={form.pickupPoint}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px 10px',
                  borderRadius: '10px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '13px',
                  backgroundColor: '#f8fafc',
                  boxSizing: 'border-box',
                  cursor: 'pointer'
                }}
              >
                <option value="Majestic">Majestic</option>
                <option value="Electronic City">Electronic City</option>
                <option value="Yelahanka">Yelahanka</option>
                <option value="Whitefield">Whitefield</option>
                <option value="Kengeri">Kengeri</option>
              </select>
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#334155',
                  marginBottom: '5px'
                }}
              >
                Pass Validity
              </label>
              <select
                name="passDuration"
                value={form.passDuration}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px 10px',
                  borderRadius: '10px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '13px',
                  backgroundColor: '#f8fafc',
                  boxSizing: 'border-box',
                  cursor: 'pointer'
                }}
              >
                <option value="Monthly">Monthly (₹1,800)</option>
                <option value="Semester">Semester (₹8,500)</option>
                <option value="Annual">Annual (₹15,500)</option>
              </select>
            </div>
          </div>

          {/* Styled Checkbox Card */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '11px 12px',
              borderRadius: '10px',
              border: form.expressShuttle ? '1.5px solid #0284c7' : '1.5px solid #e2e8f0',
              backgroundColor: form.expressShuttle ? '#f0f9ff' : '#f8fafc',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                name="expressShuttle"
                checked={form.expressShuttle}
                onChange={handleChange}
                style={{ width: '16px', height: '16px', accentColor: '#0284c7', cursor: 'pointer' }}
              />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>
                  AC Express Morning Shuttle
                </div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>
                  Priority 7:30 AM non-stop campus coach
                </div>
              </div>
            </div>
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 700,
                color: form.expressShuttle ? '#0369a1' : '#64748b',
                backgroundColor: form.expressShuttle ? '#e0f2fe' : '#e2e8f0',
                padding: '3px 8px',
                borderRadius: '999px'
              }}
            >
              +₹1,200
            </span>
          </label>

          {/* Fee Bar + Submit Button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: '10px',
              backgroundColor: '#f1f5f9',
              fontSize: '13px'
            }}
          >
            <span style={{ color: '#475569', fontWeight: 500 }}>Total Payable Fee</span>
            <strong style={{ fontSize: '16px', color: '#0f172a' }}>
              ₹{estimatedFee.toLocaleString('en-IN')}
            </strong>
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            style={{
              padding: '11px 16px',
              borderRadius: '10px',
              border: 'none',
              background: isFormValid
                ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
                : '#cbd5e1',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '13.5px',
              cursor: isFormValid ? 'pointer' : 'not-allowed',
              boxShadow: isFormValid ? '0 6px 14px -3px rgba(37, 99, 235, 0.4)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Issue Digital Bus Pass →
          </button>
        </form>

        {/* RIGHT COLUMN: Live Smart Pass Preview + Issued Passes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Live Digital Pass Card */}
          <div
            style={{
              borderRadius: '16px',
              padding: '18px',
              background: form.expressShuttle
                ? 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 55%, #0284c7 100%)'
                : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
              color: '#ffffff',
              boxShadow: '0 10px 25px -8px rgba(15, 23, 42, 0.35)',
              position: 'relative',
              overflow: 'hidden'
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
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#7dd3fc'
                }}
              >
                LIVE PASS PREVIEW • {ROUTE_CODES[form.pickupPoint]}
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.16)',
                  color: '#ffffff'
                }}
              >
                {form.passDuration.toUpperCase()}
              </span>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <div style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.01em' }}>
                {form.studentName.trim() || 'Student Name Preview'}
              </div>
              <div
                style={{
                  fontSize: '13px',
                  fontFamily: 'Consolas, monospace',
                  color: '#cbd5e1',
                  marginTop: '2px'
                }}
              >
                {form.usn.trim().toUpperCase() || '1JB25XX000'}
              </div>
            </div>

            {/* Route Visualizer */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(15, 23, 42, 0.32)',
                fontSize: '12.5px'
              }}
            >
              <div>
                <div style={{ fontSize: '10px', color: '#94a3b8' }}>FROM</div>
                <strong>{form.pickupPoint}</strong>
              </div>
              <div style={{ color: '#38bdf8', fontWeight: 700 }}>•••• 🚌 ••••</div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '10px', color: '#94a3b8' }}>TO</div>
                <strong>SJBIT Campus</strong>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '12px',
                fontSize: '12px',
                color: '#e2e8f0'
              }}
            >
              <span>
                Coach: <strong>{form.expressShuttle ? '❄️ AC Express' : 'Standard Non-AC'}</strong>
              </span>
              <span>
                Est. Fee: <strong>₹{estimatedFee.toLocaleString('en-IN')}</strong>
              </span>
            </div>
          </div>

          {/* Optional Collapsible Raw State Mirror */}
          {showRawState && (
            <div
              style={{
                backgroundColor: '#0f172a',
                color: '#38bdf8',
                borderRadius: '12px',
                padding: '12px 14px',
                fontFamily: 'Consolas, monospace',
                fontSize: '12px'
              }}
            >
              <div style={{ color: '#94a3b8', marginBottom: '4px' }}>⚡ Live React Form State:</div>
              <pre style={{ margin: 0, color: '#4ade80' }}>{JSON.stringify(form, null, 2)}</pre>
            </div>
          )}

          {/* Issued Passes Ledger */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <strong style={{ fontSize: '13.5px', color: '#1e293b' }}>
                Issued Student Passes ({applications.length})
              </strong>
              <span style={{ fontSize: '11.5px', color: '#64748b' }}>Newest first</span>
            </div>

            {applications.map((app) => (
              <div
                key={app.id}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderLeft: app.expressShuttle ? '4px solid #0284c7' : '4px solid #64748b',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '13.5px' }}>{app.studentName}</strong>
                    <span
                      style={{
                        fontSize: '11px',
                        fontFamily: 'Consolas, monospace',
                        backgroundColor: '#f1f5f9',
                        padding: '2px 6px',
                        borderRadius: '6px',
                        color: '#334155'
                      }}
                    >
                      {app.usn}
                    </span>
                    {app.expressShuttle && (
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          backgroundColor: '#e0f2fe',
                          color: '#0369a1',
                          padding: '2px 7px',
                          borderRadius: '999px'
                        }}
                      >
                        ❄️ AC Express
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '12px', color: '#475569' }}>
                    📍 {app.pickupPoint} → SJBIT • <strong>{app.passDuration}</strong> • ₹
                    {app.totalFee.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                    {app.passNumber} • Issued {app.issuedAt}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRevoke(app.id)}
                  title="Remove pass"
                  style={{
                    border: '1px solid #fee2e2',
                    backgroundColor: '#fef2f2',
                    color: '#dc2626',
                    borderRadius: '8px',
                    padding: '5px 9px',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};