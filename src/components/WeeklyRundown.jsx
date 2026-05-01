import React, { useState } from 'react';
import { MEMBERS } from '../constants';

function fmt(d) {
  return d.toISOString().split('T')[0];
}

function getWeekDates(offset = 0) {
  const today = new Date();
  const day = today.getDay();
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - day + i + offset * 7);
    dates.push(fmt(d));
  }
  return dates;
}

function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 || 12;
  return m === 0 ? `${hour}${ampm}` : `${hour}:${m.toString().padStart(2, '0')}${ampm}`;
}

function formatDateRange(dates) {
  const first = new Date(dates[0] + 'T12:00:00');
  const last = new Date(dates[6] + 'T12:00:00');
  const opts = { month: 'short', day: 'numeric' };
  return `${first.toLocaleDateString('en-US', opts)} – ${last.toLocaleDateString('en-US', opts)}`;
}

function formatDayLabel(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

function formatDayNum(dateStr) {
  return new Date(dateStr + 'T12:00:00').getDate();
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function WeeklyRundown({ events, meals, onUpdateMeal, onSelectDay, weekOffset, onWeekOffsetChange }) {
  const today = fmt(new Date());
  const weekDates = getWeekDates(weekOffset);
  const [editingMeal, setEditingMeal] = useState(null);
  const [editText, setEditText] = useState('');
  const [editCook, setEditCook] = useState('');

  const startEditMeal = (date) => {
    setEditingMeal(date);
    setEditText(meals[date]?.meal || '');
    setEditCook(meals[date]?.cook || '');
  };

  const saveMeal = (date) => {
    onUpdateMeal(date, editText.trim(), editCook.trim());
    setEditingMeal(null);
  };

  const handleDayClick = (date) => {
    onSelectDay(date);
  };

  return (
    <div className="fade-in">
      {/* Week Navigation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem',
        }}
      >
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => onWeekOffsetChange(Math.max(0, weekOffset - 1))}
          disabled={weekOffset === 0}
          style={{ opacity: weekOffset === 0 ? 0.4 : 1 }}
        >
          ← This Week
        </button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--text)' }}>
            {weekOffset === 0 ? 'This Week' : weekOffset === 1 ? 'Next Week' : `+${weekOffset} weeks`}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-mid)', fontWeight: 600 }}>
            {formatDateRange(weekDates)}
          </div>
        </div>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => onWeekOffsetChange(weekOffset + 1)}
        >
          Next Week →
        </button>
      </div>

      {/* Day Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '0.35rem',
          marginBottom: '1rem',
          overflowX: 'auto',
          paddingBottom: '0.25rem',
        }}
      >
        {weekDates.map((date, idx) => {
          const isToday = date === today;
          const dayEvents = events.filter(e => e.date === date).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
          const dayMeal = meals[date];
          const shown = dayEvents.slice(0, 3);
          const overflow = dayEvents.length - 3;

          return (
            <div
              key={date}
              onClick={() => handleDayClick(date)}
              style={{
                background: isToday ? 'var(--green-bg)' : 'var(--white)',
                border: isToday ? '2px solid var(--green)' : '1.5px solid var(--cream-dark)',
                borderRadius: 'var(--radius-md)',
                padding: '0.5rem 0.35rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                minWidth: '44px',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.6rem', fontWeight: 700, color: isToday ? 'var(--green)' : 'var(--text-mid)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {DAY_LABELS[idx]}
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: isToday ? 'var(--green)' : 'var(--text)', lineHeight: 1.1 }}>
                  {formatDayNum(date)}
                </div>
                {isToday && (
                  <div style={{ fontSize: '0.52rem', fontWeight: 800, color: 'var(--green)', background: 'var(--green)', color: 'white', borderRadius: '99px', padding: '0.05rem 0.25rem', marginTop: '0.1rem', textAlign: 'center' }}>
                    TODAY
                  </div>
                )}
              </div>

              {/* Events */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                {shown.map(ev => {
                  const m = MEMBERS[ev.person] || MEMBERS.tracy;
                  return (
                    <div
                      key={ev.id}
                      style={{
                        background: m.bg,
                        borderLeft: `2px solid ${m.color}`,
                        borderRadius: '3px',
                        padding: '0.1rem 0.2rem',
                        fontSize: '0.58rem',
                        fontWeight: 700,
                        color: m.color,
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                        lineHeight: 1.3,
                      }}
                      title={ev.title}
                    >
                      {ev.title}
                    </div>
                  );
                })}
                {overflow > 0 && (
                  <div style={{ fontSize: '0.58rem', fontWeight: 700, color: 'var(--text-light)', textAlign: 'center' }}>
                    +{overflow} more
                  </div>
                )}
              </div>

              {/* Meal strip */}
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '0.2rem',
                  borderTop: '1px solid var(--cream-dark)',
                  fontSize: '0.6rem',
                  fontWeight: 600,
                  color: dayMeal ? 'var(--terracotta)' : 'var(--text-light)',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  textAlign: 'center',
                }}
                title={dayMeal?.meal}
              >
                {dayMeal ? dayMeal.meal : '—'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Meals Strip */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">🍽️ This Week's Meals</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-light)', fontWeight: 600 }}>tap to edit</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {weekDates.map((date, idx) => {
            const dayMeal = meals[date];
            const isToday = date === today;
            const dayLabel = new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

            return (
              <div
                key={date}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.6rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: isToday ? 'var(--green-bg)' : 'var(--cream)',
                  border: isToday ? '1.5px solid var(--green-border)' : '1.5px solid var(--cream-dark)',
                }}
              >
                <div style={{ minWidth: '80px' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: isToday ? 'var(--green)' : 'var(--text-mid)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {DAY_LABELS[idx]}
                    {isToday && ' ★'}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-light)', fontWeight: 600 }}>
                    {new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>

                {editingMeal === date ? (
                  <div style={{ flex: 1, display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <input
                      className="form-input"
                      style={{ flex: 2, minWidth: '120px', padding: '0.35rem 0.6rem', fontSize: '0.85rem' }}
                      placeholder="Dinner idea..."
                      value={editText}
                      onChange={e => setEditText(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && saveMeal(date)}
                      autoFocus
                    />
                    <input
                      className="form-input"
                      style={{ flex: 1, minWidth: '80px', padding: '0.35rem 0.6rem', fontSize: '0.85rem' }}
                      placeholder="Cook?"
                      value={editCook}
                      onChange={e => setEditCook(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && saveMeal(date)}
                    />
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => saveMeal(date)}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => setEditingMeal(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div
                    style={{ flex: 1, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}
                    onClick={() => startEditMeal(date)}
                  >
                    {dayMeal ? (
                      <>
                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text)' }}>{dayMeal.meal}</span>
                        {dayMeal.cook && (
                          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-mid)', whiteSpace: 'nowrap' }}>
                            👨‍🍳 {dayMeal.cook}
                          </span>
                        )}
                      </>
                    ) : (
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-light)', fontStyle: 'italic' }}>
                        + Add dinner...
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
