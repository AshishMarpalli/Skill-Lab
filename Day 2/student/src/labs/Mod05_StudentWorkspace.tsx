import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 05: CONDITIONAL RENDERING & DYNAMIC LISTS WITH STABLE KEYS
// Full Working App: SJBIT Live Student Attendance Roster
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. `.filter()` + `.map()` dynamically render matching students without
//    mutating the original `students` array.
// 2. Stable `key={student.id}` (NEVER `index`!) ensures each student's status
//    stays attached to the right student even when filtering or removing rows.
// 3. Conditional Rendering (`? :` and `&&`) shows a friendly Empty State
//    when `filteredStudents.length === 0`.
// ============================================================================

type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE';

interface Student {
  id: string;
  usn: string;
  name: string;
  department: string;
  status: AttendanceStatus;
}

const INITIAL_STUDENTS: Student[] = [
  { id: 'stu-101', usn: '1JB22CS001', name: 'Aarav Sharma', department: 'CSE', status: 'PRESENT' },
  { id: 'stu-102', usn: '1JB22CS014', name: 'Diya Nair', department: 'CSE', status: 'LATE' },
  { id: 'stu-103', usn: '1JB22IS029', name: 'Rohan Kulkarni', department: 'ISE', status: 'ABSENT' },
  { id: 'stu-104', usn: '1JB22EC042', name: 'Sneha Reddy', department: 'ECE', status: 'PRESENT' },
  { id: 'stu-105', usn: '1JB22AI055', name: 'Karthik Gowda', department: 'AI & ML', status: 'PRESENT' }
];

const STATUS_BADGE: Record<AttendanceStatus, { bg: string; color: string; dot: string; label: string }> = {
  PRESENT: { bg: '#dcfce7', color: '#15803d', dot: '#16a34a', label: 'Present' },
  LATE: { bg: '#fef3c7', color: '#b45309', dot: '#d97706', label: 'Late' },
  ABSENT: { bg: '#fee2e2', color: '#b91c1c', dot: '#dc2626', label: 'Absent' }
};

export const Mod05_StudentWorkspace: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [search, setSearch] = useState<string>('');
  const [filter, setFilter] = useState<'ALL' | AttendanceStatus>('ALL');

  // Derived live stats
  const presentCount = students.filter((s) => s.status === 'PRESENT').length;
  const lateCount = students.filter((s) => s.status === 'LATE').length;
  const absentCount = students.filter((s) => s.status === 'ABSENT').length;

  // Derived filtered list (Never mutates `students`!)
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.usn.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase());
    const matchesTab = filter === 'ALL' || student.status === filter;
    return matchesSearch && matchesTab;
  });

  const updateStatus = (id: string, newStatus: AttendanceStatus) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  const removeStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        padding: '20px',
        backgroundColor: '#f8fafc',
        borderRadius: '14px',
        border: '1px solid #e2e8f0',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      {/* Header + Live Attendance Summary Pills */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          backgroundColor: '#ffffff',
          padding: '14px 18px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>
            🎓 SJBIT Live Attendance Roster
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
            CS-304 • Data Structures Lab &nbsp;|&nbsp; Total Enrolled: <strong>{students.length}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <span
            style={{
              padding: '5px 10px',
              borderRadius: '999px',
              backgroundColor: '#dcfce7',
              color: '#15803d',
              fontSize: '12px',
              fontWeight: 700
            }}
          >
            ✅ Present: {presentCount}
          </span>
          <span
            style={{
              padding: '5px 10px',
              borderRadius: '999px',
              backgroundColor: '#fef3c7',
              color: '#b45309',
              fontSize: '12px',
              fontWeight: 700
            }}
          >
            ⏰ Late: {lateCount}
          </span>
          <span
            style={{
              padding: '5px 10px',
              borderRadius: '999px',
              backgroundColor: '#fee2e2',
              color: '#b91c1c',
              fontSize: '12px',
              fontWeight: 700
            }}
          >
            ❌ Absent: {absentCount}
          </span>
        </div>
      </div>

      {/* Search + Status Filter Tabs */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search by student name, USN, or branch..."
          style={{
            flex: 1,
            minWidth: '220px',
            padding: '10px 14px',
            borderRadius: '10px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            fontSize: '13.5px',
            outline: 'none'
          }}
        />

        {(['ALL', 'PRESENT', 'LATE', 'ABSENT'] as const).map((tab) => {
          const isActive = filter === tab;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '9px 14px',
                borderRadius: '10px',
                border: isActive ? '1px solid #4f46e5' : '1px solid #cbd5e1',
                backgroundColor: isActive ? '#4f46e5' : '#ffffff',
                color: isActive ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: '12.5px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {tab}
            </button>
          );
        })}

        <button
          onClick={() => {
            setStudents(INITIAL_STUDENTS);
            setSearch('');
            setFilter('ALL');
          }}
          style={{
            padding: '9px 12px',
            borderRadius: '10px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#f1f5f9',
            color: '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Conditional Rendering: Empty State vs Student List */}
      {filteredStudents.length === 0 ? (
        <div
          style={{
            padding: '32px 20px',
            textAlign: 'center',
            backgroundColor: '#eef2ff',
            border: '2px dashed #818cf8',
            borderRadius: '12px',
            color: '#3730a3'
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>🕵️‍♂️</div>
          <div style={{ fontWeight: 800, fontSize: '15px' }}>
            No students found matching {search ? `"${search}"` : 'your criteria'} under [{filter}]
          </div>
          <div style={{ fontSize: '12.5px', color: '#4f46e5', marginTop: '4px' }}>
            Try switching filter tabs, clearing the search bar, or clicking Reset.
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredStudents.map((student) => {
            const badge = STATUS_BADGE[student.status];
            return (
              <div
                key={student.id}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderLeft: `5px solid ${badge.dot}`,
                  borderRadius: '10px',
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)'
                }}
              >
                {/* Student Avatar + Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: '#e0e7ff',
                      color: '#3730a3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '14px'
                    }}
                  >
                    {student.name.charAt(0)}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong style={{ fontSize: '14.5px', color: '#0f172a' }}>
                        {student.name}
                      </strong>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '999px',
                          backgroundColor: badge.bg,
                          color: badge.color
                        }}
                      >
                        ● {badge.label}
                      </span>
                    </div>

                    <div style={{ fontSize: '12.5px', color: '#64748b', marginTop: '2px' }}>
                      USN: <code style={{ color: '#334155', fontWeight: 600 }}>{student.usn}</code> &nbsp;|&nbsp; Branch:{' '}
                      <strong>{student.department}</strong>
                    </div>
                  </div>
                </div>

                {/* Quick Status Switcher + Remove Action */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {(['PRESENT', 'LATE', 'ABSENT'] as const).map((statusOption) => {
                    const isCurrent = student.status === statusOption;
                    const activeColor =
                      statusOption === 'PRESENT'
                        ? '#16a34a'
                        : statusOption === 'LATE'
                        ? '#d97706'
                        : '#dc2626';

                    return (
                      <button
                        key={statusOption}
                        onClick={() => updateStatus(student.id, statusOption)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '6px',
                          border: isCurrent ? 'none' : '1px solid #cbd5e1',
                          backgroundColor: isCurrent ? activeColor : '#f8fafc',
                          color: isCurrent ? '#ffffff' : '#475569',
                          fontSize: '11.5px',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {statusOption === 'PRESENT' ? 'P' : statusOption === 'LATE' ? 'L' : 'A'}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => removeStudent(student.id)}
                    title="Remove student from roster"
                    style={{
                      padding: '6px 10px',
                      borderRadius: '6px',
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      marginLeft: '4px'
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};