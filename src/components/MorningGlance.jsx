import React from 'react';
import { MEMBERS } from '../constants';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning! ☀️';
  if (h < 17) return 'Good afternoon! 🌤️';
  return 'Good evening! 🌙';
}

function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 || 12;
  return m === 0 ? `${hour}${ampm}` : `${hour}:${m.toString().padStart(2, '0')}${ampm}`;
}

function formatFullDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

export default function MorningGlance({ events, meals, groceries, owenTodos, konaTodos, houseTodos, today }) {
  const todayEvents = events
    .filter(e => e.date === today)
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  const todayMeal = meals[today];

  // Pick up to 4 todos: high-priority house first, then owen, then kona
  const highHouse = houseTodos.filter(t => !t.completed && t.priority === 'high');
  const medHouse = houseTodos.filter(t => !t.completed && t.priority !== 'high');
  const activeOwen = owenTodos.filter(t => !t.completed);
  const activeKona = konaTodos.filter(t => !t.completed);
  const topTodos = [...highHouse, ...medHouse, ...activeOwen, ...activeKona].slice(0, 4);

  return (
    <div className="fade-in">
      {/* Hero Card */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #FFF3E8 0%, #FDE8E9 50%, #EEF4FB 100%)',
          border: '1.5px solid var(--cream-dark)',
          marginBottom: '0.875rem',
        }}
      >
        <div style={{ marginBottom: '0.25rem' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text)', lineHeight: 1.2 }}>
            {getGreeting()}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-mid)', fontWeight: 600, marginTop: '0.25rem' }}>
            {formatFullDate(today)}
          </div>
        </div>
      </div>

      {/* Weather placeholder */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #DDE9F6 0%, #EEF4FB 100%)',
          border: '1.5px solid var(--dustin-border)',
          marginBottom: '0.875rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 1.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '2.5rem', lineHeight: 1 }}>☀️</span>
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--dustin-color)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Today's Weather
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-mid)', fontWeight: 600, marginTop: '0.1rem' }}>
              Check your weather app
            </div>
          </div>
        </div>
        <div
          style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            color: 'var(--dustin-color)',
            background: 'white',
            padding: '0.3rem 0.75rem',
            borderRadius: '99px',
            border: '1px solid var(--dustin-border)',
          }}
        >
          Check →
        </div>
      </div>

      {/* Today's Events */}
      <div className="card" style={{ marginBottom: '0.875rem' }}>
        <div className="card-header">
          <span className="card-title">📅 Today's Schedule</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600 }}>
            {todayEvents.length} {todayEvents.length === 1 ? 'event' : 'events'}
          </span>
        </div>
        {todayEvents.length === 0 ? (
          <div style={{ color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 600, textAlign: 'center', padding: '0.75rem 0' }}>
            Nothing scheduled — enjoy the day! 🌿
          </div>
        ) : (
          todayEvents.map(ev => {
            const m = MEMBERS[ev.person] || MEMBERS.tracy;
            return (
              <div
                key={ev.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.55rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: m.bg,
                  borderLeft: `3px solid ${m.color}`,
                  border: `1px solid ${m.border}`,
                  borderLeftWidth: '3px',
                  marginBottom: '0.4rem',
                }}
              >
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: m.color, minWidth: '44px' }}>
                  {formatTime(ev.time)}
                </span>
                <span style={{ flex: 1, fontSize: '0.875rem', fontWeight: 700, color: 'var(--text)' }}>
                  {ev.title}
                </span>
                <span
                  className="badge"
                  style={{
                    background: m.bg,
                    color: m.color,
                    borderColor: m.border,
                  }}
                >
                  {m.emoji} {m.name}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* Tonight's Dinner */}
      <div className="card" style={{ marginBottom: '0.875rem' }}>
        <div className="card-header">
          <span className="card-title">🍽️ Tonight's Dinner</span>
        </div>
        {todayMeal ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)' }}>{todayMeal.meal}</span>
            {todayMeal.cook && (
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--text-mid)',
                  background: 'var(--cream-mid)',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '99px',
                }}
              >
                👨‍🍳 {todayMeal.cook}
              </span>
            )}
          </div>
        ) : (
          <div style={{ color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 600 }}>
            No dinner planned yet — add something in the Week view!
          </div>
        )}
      </div>

      {/* Top Todos */}
      {topTodos.length > 0 && (
        <div className="card" style={{ marginBottom: '0.875rem' }}>
          <div className="card-header">
            <span className="card-title">✅ On Your Radar</span>
          </div>
          {topTodos.map((todo, i) => {
            const isHouse = 'assignedTo' in todo;
            const isOwen = 'type' in todo;
            let sourceLabel = isHouse
              ? (MEMBERS[todo.assignedTo]?.emoji + ' ' + MEMBERS[todo.assignedTo]?.name)
              : isOwen
              ? '⭐ Owen'
              : '🐾 Kona';
            return (
              <div key={todo.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    minWidth: 18,
                    borderRadius: '5px',
                    border: '2px solid var(--cream-dark)',
                    marginTop: '2px',
                    background: 'var(--white)',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text)' }}>{todo.task}</div>
                </div>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-light)', whiteSpace: 'nowrap' }}>
                  {sourceLabel}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Motivational footer */}
      <div
        style={{
          textAlign: 'center',
          padding: '1rem',
          color: 'var(--text-mid)',
          fontSize: '0.875rem',
          fontWeight: 700,
        }}
      >
        Have a wonderful day! 💛
      </div>
    </div>
  );
}
