// 1. Import React and useState to remember selected product ID & filters
import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 02 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod02_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Student Directory App" with:
// 1. A List Page (/students?branch=All|CSE|ISE)
// 2. ONE Detail Page (/students/:rollNo) that shows the clicked student's details
//
// FOLLOW THESE 4 STEPS:
// 1. Create a small array of 3–4 students:
//    [{ rollNo: '1SJ24CS001', name: 'Aarav', branch: 'CSE', cgpa: 8.9 }, ...]
//
// 2. Create state for:
//    - selectedRollNo (string | null) -> null = list page, string = detail page
//    - branch ('All' | 'CSE' | 'ISE')  -> filters the list & updates URL query
//
// 3. Show the Address Bar at the top:
//    - `/students?branch=CSE` on the list page
//    - `/students/1SJ24CS001` on the detail page
//
// 4. On clicking a student card, open their Detail Page!
//    Also add a "Test Wrong Roll No (999)" button that shows "Student Not Found" + Back button.
// ============================================================================
// 2. Define the shape (TypeScript interface) of one Product
export type Branch = 'CSE' | 'ISE' | 'ECE' | 'DS';
type BranchFilter = 'All' | 'CSE' | 'ISE'| 'ECE' | 'DS';
interface Student {
  rollNo: string;
  name: string;
  branch: Branch;
  cgpa: number;
}
const STUDENTS:Student[]=[
  { rollNo: '1JB25IS020',name: 'Ashish Marpalli',branch: 'ISE',cgpa: 9},
  { rollNo: '1JB25CS021',name: 'B Shreyas',branch: 'CSE',cgpa: 9.3},
  { rollNo: '1JB25EC031',name: 'Chirag Gowda',branch: 'ECE',cgpa: 9.4},
  { rollNo: '1JB25IS044',name: 'Harshit Raj',branch: 'DS',cgpa: 9.7}
];


export const Mod02_StudentWorkspace: React.FC = () => {
// null = show student cards; string = open shared detail (or Not Found) view
  const [selectedRollNo, setSelectedRollNo] = useState<string | null>(null);
  // Active branch filter button
  const [branchFilter, setBranchFilter] = useState<BranchFilter>('All');

  // Build simulated URL: /students/:rollNo, /students?branch=..., or /students
  const queryString = branchFilter !== 'All' ? `?branch=${branchFilter}` : '';
  const currentUrl = selectedRollNo ? `/students/${selectedRollNo}` : `/students${queryString}`;

  // Filter cards by selected branch
  const filteredStudents =
    branchFilter === 'All'
      ? STUDENTS
      : STUDENTS.filter((student) => student.branch === branchFilter);

  // Find matching student for shared Detail Page
  const matchedStudent = selectedRollNo
    ? STUDENTS.find((student) => student.rollNo === selectedRollNo)
    : null;  
  
  return (
   <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* Simulated Browser Address Bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '10px 14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div
          style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '8px',
            padding: '6px 12px',
            fontFamily: 'Consolas, monospace',
            fontSize: '13px',
            color: '#38bdf8',
          }}
        >
          student-portal.app<strong style={{ color: '#fde047' }}>{currentUrl}</strong>
        </div>

        <button
          onClick={() => setSelectedRollNo('999')}
          style={{
            padding: '5px 12px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: '#7f1d1d',
            color: '#fecaca',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          ❌ Test Wrong Roll No (999)
        </button>
      </div>
      <div style={{ padding: '18px' }}>
        {selectedRollNo === null ? (
          <>
            {/* All / CSE / ISE Filter Buttons */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {(['All', 'CSE', 'ISE','ECE',] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setBranchFilter(tab)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: branchFilter === tab ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: branchFilter === tab ? '#2563eb' : '#ffffff',
                    color: branchFilter === tab ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Student Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
              {filteredStudents.map((student) => (
                <div
                  key={student.rollNo}
                  onClick={() => setSelectedRollNo(student.rollNo)}
                  style={{
                    border: '1px solid #cbd5e1',
                    borderRadius: '10px',
                    padding: '14px',
                    cursor: 'pointer',
                    backgroundColor: '#f8fafc',
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb' }}>
                    Roll No: {student.rollNo} • {student.branch}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 800, margin: '4px 0' }}>{student.name}</div>
                  <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#16a34a' }}>CGPA: {student.cgpa}</div>
                  <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
                    Click to open /students/{student.rollNo} →
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : matchedStudent ? (
          /* ONE Shared Detail Page */
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '18px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', marginBottom: '4px' }}>
              Shared Detail View • Roll No: {matchedStudent.rollNo}
            </div>
            <h3 style={{ margin: '0 0 6px 0' }}>{matchedStudent.name}</h3>
            <p style={{ margin: '0 0 6px 0', fontSize: '14px', color: '#334155' }}>
              <strong>Branch:</strong> {matchedStudent.branch}
            </p>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#16a34a', marginBottom: '14px' }}>
              CGPA: {matchedStudent.cgpa}
            </div>
            <button
              onClick={() => setSelectedRollNo(null)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              ← Back to Students
            </button>
          </div>
        ) : (
          /* Not Found Fallback (e.g. Roll No 999) */
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>Student Not Found (Roll No: {selectedRollNo})</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
              No student record matches Roll No &quot;{selectedRollNo}&quot;.
            </p>
            <button
              onClick={() => setSelectedRollNo(null)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              ← Back to Students
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

