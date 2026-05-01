import React, { useRef, useEffect } from 'react';
import { MEMBERS } from '../constants';

const HOUR_HEIGHT = 64; // px per hour
const START_HOUR = 6;   // 6am
const END_HOUR = 21;    // 9pm
const TOTAL_HOURS = END_HOUR - START_HOUR;

function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 || 12;
  return m === 0 ? `${hour}${ampm}` : `${hour}:${m.toString().padStart(2, '0')}${ampm}`;
}

function timeToMinutes(t) {
  if (!t) return 0;
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function formatDateHeader(dateStr, today) {
  if (dateStr === today) return 'Today';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

function formatHour(h) {
  if (h === 0 || h === 12) return `${h === 0 ? 12 : h}${h < 12 ? 'am' : 'pm'}`;
  return h < 12 ? `${h}am` : `${h - 12}pm`;
}

export default function DailySchedule({ events, selectedDate, onDeleteEvent, onAddEvent, today }) {
  const timelineRef = useRef(null);

  const dayEvents = events
    .filter(e => e.date === selectedDate)
    .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const showCurrentTime = selectedDate === today
    && now.getHours() >= START_HOUR
    && now.getHours() < END_HOUR;
  const currentTimeTop = ((currentMinutes - START_HOUR * 60) / 60) * HOUR_HEIGHT;

  // Scroll to current time or first event on mount
  useEffect(() => {
    if (!timelineRef.current) return;
    const targetMinutes = showCurrentTime ? currentMinutes : (dayEvents[0] ? timeToMinutes(dayEvents[0].time) : START_HOUR * 60);
    const targetTop = Math.max(0, ((targetMinutes - START_HOUR * 60) / 60) * HOUR_HEIGHT - 40);
    timelineRef.current.scrollTop = targetTop;
  }, [selectedDate]);

  return (
    <div className="fade-in">
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem',
        }}
      >
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--text)' }}>
            {formatDateHeader(selectedDate, today)}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-mid)', fontWeight: 600 }}>
            {dayEvents.length} {dayEvents.length === 1 ? 'event' : 'events'}
          </div>
        </div>
        <button
          className="btn btn-primary"
          onClick={onAddEvent}
          style={{ gap: '0.35rem' }}
        >
          <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>＋</span>
          Add Event
        </button>
      </div>

      {/* Timeline */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div
          ref={timelineRef}
          style={{
            overflowY: 'auto',
            maxHeight: 'calc(100vh - 220px)',
            position: 'relative',
          }}
        >
          <div style={{ position: 'relative', minHeight: `${TOTAL_HOURS * HOUR_HEIGHT}px`, paddingLeft: '52px', paddingRight: '0.75rem' }}>
            {/* Hour gridlines */}
            {Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => {
              const hour = START_HOUR + i;
              return (
                <div
                  key={hour}
                  style={{
                    position: 'absolute',
                    top: `${i * HOUR_HEIGHT}px`,
                    left: 0,
                    right: 0,
                    display: 'flex',
                    alignItems: 'flex-start',
                    borderTop: '1px solid var(--cream-dark)',
                    zIndex: 0,
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      paddingLeft: '0.75rem',
                      paddingTop: '0.2rem',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      color: 'var(--text-light)',
                      userSelect: 'none',
                    }}
                  >
                    {formatHour(hour)}
                  </div>
                </div>
              );
            })}

            {/* Current time indicator */}
            {showCurrentTime && (
              <div
                style={{
                  position: 'absolute',
                  top: `${currentTimeTop}px`,
                  left: '44px',
                  right: '0.75rem',
                  height: '2px',
                  background: '#E53E3E',
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#E53E3E', marginLeft: '-4px', flexShrink: 0 }} />
              </div>
            )}

            {/* Events */}
            {dayEvents.length === 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '52px',
                  right: '0.75rem',
                  transform: 'translateY(-50%)',
                  textAlign: 'center',
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  padding: '1rem',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌿</div>
                Nothing scheduled — enjoy the day!
              </div>
            )}

            {dayEvents.map((ev, idx) => {
              const m = MEMBERS[ev.person] || MEMBERS.tracy;
              const startMins = timeToMinutes(ev.time);
              const clampedStart = Math.max(startMins, START_HOUR * 60);
              const topPx = ((clampedStart - START_HOUR * 60) / 60) * HOUR_HEIGHT;
              const duration = ev.duration || 60;
              const heightPx = Math.max((duration / 60) * HOUR_HEIGHT, 32);
              const endTime = (() => {
                const total = startMins + duration;
                const h = Math.floor(total / 60);
                const min = total % 60;
                return `${h.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
              })();

              return (
                <div
                  key={ev.id}
                  style={{
                    position: 'absolute',
                    top: `${topPx}px`,
                    left: '52px',
                    right: '0.5rem',
                    height: `${heightPx - 3}px`,
                    background: m.light,
                    borderLeft: `3px solid ${m.color}`,
                    borderTop: `1px solid ${m.border}`,
                    borderRight: `1px solid ${m.border}`,
                    borderBottom: `1px solid ${m.border}`,
                    borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                    padding: '0.25rem 0.5rem',
                    zIndex: 5 + idx,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.35rem' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {ev.title}
                      </div>
                      {heightPx > 40 && (
                        <div style={{ fontSize: '0.65rem', fontWeight: 600, color: m.color, marginTop: '0.1rem' }}>
                          {formatTime(ev.time)} – {formatTime(endTime)}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', flexShrink: 0 }}>
                      <span
                        style={{
                          fontSize: '0.6rem',
                          fontWeight: 700,
                          background: m.bg,
                          color: m.color,
                          padding: '0.1rem 0.3rem',
                          borderRadius: '99px',
                          border: `1px solid ${m.border}`,
                        }}
                      >
                        {m.emoji}
                      </span>
                      <button
                        className="delete-btn"
                        style={{ width: 20, height: 20, fontSize: '0.7rem' }}
                        onClick={() => onDeleteEvent(ev.id)}
                        title="Delete event"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  {heightPx > 52 && ev.location && (
                    <div style={{ fontSize: '0.62rem', color: 'var(--text-mid)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      📍 {ev.location}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
