import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 04 — YOUR TASK WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Keep the browser open (DO NOT re-run commands — Vite updates on Ctrl + S!).
// 2. Look at `src/labs/Mod04_EmailInboxApp.tsx` above.
// 3. Build your OWN Event Bubbling + `e.stopPropagation()` scenario right here:
//    • A clickable Parent Card / Row (`onClick` selects or opens that item)
//    • At least 2 Child Buttons INSIDE the card (e.g., Like / Save / Delete)
//      using `e.stopPropagation()` so clicking them does NOT open the parent card!
//    • Type your event handler properly: `(e: React.MouseEvent<HTMLButtonElement>) => ...`
//
// 💡 SCENARIO IDEAS:
//    • "YouTube Video List" (Click card -> "Now Playing: ...", Like/Save buttons stop bubble!)
//    • "Notification Center" (Click row -> "Viewing alert...", Dismiss button stops bubble!)
// 4. Press Ctrl + S in VS Code — call your Trainer to verify & unlock Module 05!
// ============================================================================

type Category = 'Security' | 'System' | 'Social' | 'Billing';
type FilterTab = 'all' | 'unread' | 'saved';

interface NotificationItem {
  id: number;
  title: string;
  message: string;
  details: string;
  time: string;
  category: Category;
  isRead: boolean;
  isLiked: boolean;
  likes: number;
  isSaved: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    title: 'New Sign-In Detected',
    message: 'Chrome on Windows • Karachi, PK',
    details: 'A new session was started from IP 192.168.1.42. If this was you, no action is needed.',
    time: '2m ago',
    category: 'Security',
    isRead: false,
    isLiked: false,
    likes: 0,
    isSaved: true,
  },
  {
    id: 2,
    title: 'Production Build v2.4.1',
    message: 'All 42 checks passed • Deployed in 38s',
    details: 'Deployment to edge-cluster-03 succeeded with zero warnings and 99.98% cache hit rate.',
    time: '15m ago',
    category: 'System',
    isRead: false,
    isLiked: true,
    likes: 4,
    isSaved: false,
  },
  {
    id: 3,
    title: 'Alex mentioned you',
    message: '"Great job on the event bubbling lab!"',
    details: 'Alex replied in #frontend-labs and attached 2 code review comments for Module 04.',
    time: '1h ago',
    category: 'Social',
    isRead: true,
    isLiked: false,
    likes: 2,
    isSaved: false,
  },
  {
    id: 4,
    title: 'Monthly Invoice Ready',
    message: 'Pro Plan • $19.00 paid automatically',
    details: 'Your receipt #INV-2026-0412 is available for download in your billing settings.',
    time: '3h ago',
    category: 'Billing',
    isRead: true,
    isLiked: false,
    likes: 0,
    isSaved: false,
  },
];

const CATEGORY_COLORS: Record<Category, { bg: string; text: string }> = {
  Security: { bg: '#fee2e2', text: '#b91c1c' },
  System: { bg: '#dcfce7', text: '#15803d' },
  Social: { bg: '#e0e7ff', text: '#4338ca' },
  Billing: { bg: '#fef3c7', text: '#b45309' },
};

export const Mod04_StudentWorkspace: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activeAlert, setActiveAlert] = useState<NotificationItem | null>(null);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [lastAction, setLastAction] = useState<string>('Click a card to open it, or use Like / Save / Dismiss.');

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const savedCount = notifications.filter((n) => n.isSaved).length;

  const filteredNotifications = notifications.filter((item) => {
    if (filter === 'unread') return !item.isRead;
    if (filter === 'saved') return item.isSaved;
    return true;
  });

  // Parent Card Click -> Opens the alert & marks it as read
  const handleCardClick = (item: NotificationItem) => {
    const updated = { ...item, isRead: true };
    setNotifications((prev) => prev.map((n) => (n.id === item.id ? updated : n)));
    setActiveAlert(updated);
    setLastAction(`Opened card: "${item.title}"`);
  };

  // Child Button 1: Like (stops bubbling!)
  const handleLike = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setNotifications((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextLiked = !item.isLiked;
        setLastAction(`${nextLiked ? 'Liked' : 'Unliked'} "${item.title}" (stopPropagation — card stayed closed)`);
        return {
          ...item,
          isLiked: nextLiked,
          likes: nextLiked ? item.likes + 1 : item.likes - 1,
        };
      })
    );
  };

  // Child Button 2: Save (stops bubbling!)
  const handleSave = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setNotifications((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextSaved = !item.isSaved;
        setLastAction(`${nextSaved ? 'Saved' : 'Removed from saved'}: "${item.title}" (stopPropagation)`);
        return { ...item, isSaved: nextSaved };
      })
    );
  };

  // Child Button 3: Dismiss (stops bubbling!)
  const handleDismiss = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    const target = notifications.find((n) => n.id === id);
    setNotifications((prev) => prev.filter((item) => item.id !== id));
    if (activeAlert?.id === id) {
      setActiveAlert(null);
    }
    if (target) {
      setLastAction(`Dismissed "${target.title}" (stopPropagation — card did not open)`);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setLastAction('Marked all notifications as read.');
  };

  const handleReset = () => {
    setNotifications(INITIAL_NOTIFICATIONS);
    setActiveAlert(null);
    setFilter('all');
    setLastAction('Reset all notifications.');
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>
            Notification Center
          </h3>
          {unreadCount > 0 && (
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '999px',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              {unreadCount} new
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#334155',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Mark all read
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: '6px 10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#ffffff',
              color: '#334155',
              fontSize: '12px',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
        {(['all', 'unread', 'saved'] as FilterTab[]).map((tab) => {
          const isActive = filter === tab;
          const label =
            tab === 'all'
              ? `All (${notifications.length})`
              : tab === 'unread'
              ? `Unread (${unreadCount})`
              : `Saved (${savedCount})`;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              style={{
                padding: '6px 12px',
                borderRadius: '999px',
                border: isActive ? '1px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: isActive ? '#eff6ff' : '#ffffff',
                color: isActive ? '#1d4ed8' : '#475569',
                fontSize: '12px',
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Event Status Bar */}
      <div
        style={{
          padding: '8px 12px',
          marginBottom: '14px',
          borderRadius: '8px',
          backgroundColor: '#f1f5f9',
          color: '#334155',
          fontSize: '12px',
        }}
      >
        <strong>Last Event:</strong> {lastAction}
      </div>

      {/* Opened Alert Detail Panel */}
      {activeAlert && (
        <div
          style={{
            padding: '14px 16px',
            marginBottom: '16px',
            borderRadius: '10px',
            backgroundColor: '#eff6ff',
            border: '1px solid #93c5fd',
            color: '#1e3a8a',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '14px' }}>Viewing alert: {activeAlert.title}</strong>
            <button
              type="button"
              onClick={() => setActiveAlert(null)}
              style={{
                border: 'none',
                background: 'transparent',
                color: '#1e3a8a',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              Close ✕
            </button>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#1e40af' }}>
            {activeAlert.details}
          </p>
        </div>
      )}

      {/* Notification Cards */}
      {filteredNotifications.length === 0 ? (
        <div
          style={{
            padding: '28px',
            textAlign: 'center',
            borderRadius: '10px',
            border: '1px dashed #cbd5e1',
            color: '#64748b',
            fontSize: '14px',
            backgroundColor: '#f8fafc',
          }}
        >
          No notifications in this view.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredNotifications.map((item) => {
            const badge = CATEGORY_COLORS[item.category];
            const isSelected = activeAlert?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => handleCardClick(item)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: isSelected ? '1.5px solid #2563eb' : '1px solid #e2e8f0',
                  backgroundColor: item.isRead ? '#f8fafc' : '#ffffff',
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                  gap: '12px',
                }}
              >
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    {!item.isRead && (
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: '#2563eb',
                          display: 'inline-block',
                        }}
                      />
                    )}
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '999px',
                        backgroundColor: badge.bg,
                        color: badge.text,
                        fontSize: '11px',
                        fontWeight: 600,
                      }}
                    >
                      {item.category}
                    </span>
                    <strong style={{ fontSize: '14px', color: '#0f172a' }}>{item.title}</strong>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>{item.time}</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#475569' }}>
                    {item.message}
                  </p>
                </div>

                {/* Child Buttons — all use e.stopPropagation() */}
                <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={(e) => handleLike(e, item.id)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '6px',
                      border: item.isLiked ? '1px solid #f43f5e' : '1px solid #cbd5e1',
                      backgroundColor: item.isLiked ? '#fff1f2' : '#ffffff',
                      color: item.isLiked ? '#e11d48' : '#334155',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    ♥ {item.likes}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => handleSave(e, item.id)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '6px',
                      border: item.isSaved ? '1px solid #2563eb' : '1px solid #cbd5e1',
                      backgroundColor: item.isSaved ? '#eff6ff' : '#ffffff',
                      color: item.isSaved ? '#1d4ed8' : '#334155',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    {item.isSaved ? '★ Saved' : '☆ Save'}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => handleDismiss(e, item.id)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '6px',
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    Dismiss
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
