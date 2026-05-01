import React, { useState } from 'react';
import { NOTE_COLORS } from '../constants';

function timeAgo(isoStr) {
  const diff = Date.now() - new Date(isoStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return 'yesterday';
  return `${days}d ago`;
}

const COLOR_KEYS = Object.keys(NOTE_COLORS);

export default function FamilyNotes({ notes, onAddNote, onDeleteNote }) {
  const [showForm, setShowForm] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteColor, setNoteColor] = useState('yellow');

  const handleSave = () => {
    if (!noteText.trim()) return;
    onAddNote(noteText.trim(), noteColor);
    setNoteText('');
    setNoteColor('yellow');
    setShowForm(false);
  };

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--text)' }}>📌 Family Notes</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-mid)', fontWeight: 600 }}>
            {notes.length} {notes.length === 1 ? 'note' : 'notes'}
          </div>
        </div>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setShowForm(v => !v)}
        >
          {showForm ? '✕ Cancel' : '＋ Add Note'}
        </button>
      </div>

      {/* Add Note Form */}
      {showForm && (
        <div
          className="card"
          style={{
            marginBottom: '1rem',
            background: NOTE_COLORS[noteColor].bg,
            border: `1.5px solid ${NOTE_COLORS[noteColor].border}`,
            animation: 'slideUp 0.2s ease',
          }}
        >
          <textarea
            className="form-input"
            style={{
              background: 'transparent',
              border: `1.5px solid ${NOTE_COLORS[noteColor].border}`,
              color: NOTE_COLORS[noteColor].text,
              fontSize: '0.95rem',
              fontWeight: 600,
              minHeight: '80px',
              resize: 'vertical',
            }}
            placeholder="Write a note for the family..."
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            autoFocus
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            {/* Color picker */}
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-mid)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Color:</span>
              {COLOR_KEYS.map(c => (
                <button
                  key={c}
                  onClick={() => setNoteColor(c)}
                  title={c}
                  style={{
                    width: noteColor === c ? 26 : 22,
                    height: noteColor === c ? 26 : 22,
                    borderRadius: '50%',
                    background: NOTE_COLORS[c].bg,
                    border: noteColor === c ? `3px solid ${NOTE_COLORS[c].text}` : `2px solid ${NOTE_COLORS[c].border}`,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={handleSave}
              disabled={!noteText.trim()}
              style={{ opacity: noteText.trim() ? 1 : 0.5 }}
            >
              Save Note
            </button>
          </div>
        </div>
      )}

      {/* Notes Grid */}
      {notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          No notes yet — add something for the family!
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.75rem',
          }}
        >
          {notes.map(note => {
            const c = NOTE_COLORS[note.color] || NOTE_COLORS.yellow;
            return (
              <div
                key={note.id}
                className="fade-in"
                style={{
                  background: c.bg,
                  border: `1.5px solid ${c.border}`,
                  borderRadius: 'var(--radius-lg)',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  boxShadow: '0 2px 8px rgba(61,48,39,0.07)',
                  position: 'relative',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(61,48,39,0.07)'; }}
              >
                {/* Delete button */}
                <button
                  onClick={() => onDeleteNote(note.id)}
                  style={{
                    position: 'absolute',
                    top: '0.5rem',
                    right: '0.5rem',
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.08)',
                    color: c.text,
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'background 0.15s ease',
                    fontFamily: 'var(--font)',
                    lineHeight: 1,
                  }}
                  title="Delete note"
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.08)'}
                >
                  ×
                </button>

                {/* Note text */}
                <p
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: c.text,
                    lineHeight: 1.5,
                    paddingRight: '1.25rem',
                    wordBreak: 'break-word',
                  }}
                >
                  {note.text}
                </p>

                {/* Timestamp */}
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: c.text, opacity: 0.6 }}>
                  {timeAgo(note.createdAt)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
