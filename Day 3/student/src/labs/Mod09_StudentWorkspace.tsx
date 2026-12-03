
// ============================================================================
// DAY 3 • MODULE 09 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod09_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a reusable <Badge /> + <Modal /> for a "Library Book Borrow" screen!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a <Badge variant="available" | "borrowed" /> component using a
//    style dictionary (green for available, red/amber for borrowed).
//
// 2. Show 2–3 book cards, each with a <Badge /> and a "Borrow Details" button.
//
// 3. Create a <Modal isOpen={...} onClose={...}> component that closes when:
//    - User clicks the dark background (with e.stopPropagation() on the white box!)
//    - User clicks the "Close" button
//    - User presses the Escape key (via window.addEventListener('keydown', ...))
//
// 4. Test opening and closing the modal for each book!
// ============================================================================

import React, { useState, useEffect } from 'react';

// 1. Allowed variants for our reusable <Badge />
type BadgeVariant = 'available' | 'borrowed';

// Dictionary mapping each variant to its background, text color, and label
const BADGE_STYLES: Record<BadgeVariant, { bg: string; text: string; label: string }> = {
  available: { bg: '#dcfce7', text: '#15803d', label: 'AVAILABLE' },
  borrowed: { bg: '#fef3c7', text: '#92400e', label: 'BORROWED' }
};

// Reusable <Badge /> component
const Badge: React.FC<{ variant: BadgeVariant }> = ({ variant }) => {
  const s = BADGE_STYLES[variant];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.text,
        padding: '3px 10px',
        borderRadius: '999px',
        fontSize: '11.5px',
        fontWeight: 800
      }}
    >
      {s.label}
    </span>
  );
};

// 3. Reusable <Modal /> component
const Modal: React.FC<{
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ isOpen, title, onClose, children }) => {
  // Close on Escape key only while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    // Clicking the dark backdrop closes the modal
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 999
      }}
    >
      {/* e.stopPropagation() prevents clicks inside the white box from closing the modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '14px',
          padding: '22px',
          width: '90%',
          maxWidth: '420px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px'
          }}
        >
          <h4 style={{ margin: 0, fontSize: '17px', fontWeight: 800 }}>{title}</h4>
          <button
            onClick={onClose}
            style={{
              border: 'none',
              backgroundColor: '#f1f5f9',
              borderRadius: '6px',
              padding: '4px 10px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// Shape of a Library Book
interface Book {
  id: number;
  title: string;
  author: string;
  variant: BadgeVariant;
  borrowerInfo: string;
}

// 2. Sample books list
const BOOKS: Book[] = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    variant: 'available',
    borrowerInfo: 'Shelf B-14 • Ready for immediate 14-day checkout.'
  },
  {
    id: 2,
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    variant: 'borrowed',
    borrowerInfo: 'Checked out by A. Sharma • Due back on Dec 10.'
  },
  {
    id: 3,
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    variant: 'available',
    borrowerInfo: 'Shelf A-03 • 2 copies currently on rack.'
  }
];

export const Mod09_StudentWorkspace: React.FC = () => {
  // null = modal closed; Book object = modal open showing that book
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <div>
      {/* Responsive grid of Book Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px'
        }}
      >
        {BOOKS.map((book) => (
          <div
            key={book.id}
            style={{
              border: '1px solid #cbd5e1',
              borderRadius: '12px',
              padding: '16px',
              backgroundColor: '#f8fafc',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <Badge variant={book.variant} />
              <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px' }}>{book.title}</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>by {book.author}</p>
            </div>

            <button
              onClick={() => setSelectedBook(book)}
              style={{
                padding: '7px 12px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Borrow Details
            </button>
          </div>
        ))}
      </div>

      {/* Modal displaying selected book's borrow details */}
      <Modal
        isOpen={selectedBook !== null}
        title={selectedBook?.title || ''}
        onClose={() => setSelectedBook(null)}
      >
        {selectedBook && (
          <div>
            <Badge variant={selectedBook.variant} />
            <p style={{ margin: '10px 0 4px 0', fontSize: '13px', color: '#64748b' }}>
              Author: <strong>{selectedBook.author}</strong>
            </p>
            <p style={{ margin: '8px 0 16px 0', fontSize: '14px', color: '#334155' }}>
              {selectedBook.borrowerInfo}
            </p>
            <button
              onClick={() => setSelectedBook(null)}
              style={{
                width: '100%',
                padding: '9px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Mod09_StudentWorkspace;
