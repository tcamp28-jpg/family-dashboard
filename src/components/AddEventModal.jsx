import React, { useState } from 'react';
import { MEMBERS } from '../constants';

const DURATIONS = [
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '45 min', value: 45 },
  { label: '1 hr', value: 60 },
  { label: '1.5 hr', value: 90 },
  { label: '2 hr', value: 120 },
  { label: '3 hr', value: 180 },
  { label: 'All day', value: 1440 },
];

export default function AddEventModal({ onSave, onClose, defaultDate }) {
  const [title, setTitle] = useState('');
  const [person, setPerson] = useState('');
  const [date, setDate] = useState(defaultDate || '');
  const [time, setTime] = useState('09:00');
  const [duration, setDuration] = useState(60);
  const [location, setLocation] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!title.trim()) errs.title = 'Title is required';
    if (!person) errs.person = 'Please select a person';
    if (!date) errs.date = 'Date is required';
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave({ title: title.trim(), person, date, time, duration: Number(duration), location: location.trim() });
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Add Event</span>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        {/* Title */}
        <div className="form-group">
          <label className="form-label">Title *</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Soccer Practice"
            value={title}
            onChange={e => { setTitle(e.target.value); setErrors(p => ({ ...p, title: '' })); }}
            autoFocus
          />
          {errors.title && (
            <div style={{ color: 'var(--tracy-color)', fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 600 }}>
              {errors.title}
            </div>
          )}
        </div>

        {/* Person */}
        <div className="form-group">
          <label className="form-label">Person *</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            {Object.entries(MEMBERS).map(([key, m]) => (
              <button
                key={key}
                type="button"
                onClick={() => { setPerson(key); setErrors(p => ({ ...p, person: '' })); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 0.875rem',
                  borderRadius: 'var(--radius-md)',
                  border: person === key ? `2px solid ${m.color}` : '1.5px solid var(--cream-dark)',
                  background: person === key ? m.bg : 'var(--cream)',
                  color: person === key ? m.color : 'var(--text-mid)',
                  fontFamily: 'var(--font)',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  transform: person === key ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                <span>{m.emoji}</span>
                <span>{m.name}</span>
              </button>
            ))}
          </div>
          {errors.person && (
            <div style={{ color: 'var(--tracy-color)', fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 600 }}>
              {errors.person}
            </div>
          )}
        </div>

        {/* Date & Time row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div className="form-group">
            <label className="form-label">Date *</label>
            <input
              className="form-input"
              type="date"
              value={date}
              onChange={e => { setDate(e.target.value); setErrors(p => ({ ...p, date: '' })); }}
            />
            {errors.date && (
              <div style={{ color: 'var(--tracy-color)', fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 600 }}>
                {errors.date}
              </div>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Time</label>
            <input
              className="form-input"
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
            />
          </div>
        </div>

        {/* Duration */}
        <div className="form-group">
          <label className="form-label">Duration</label>
          <select
            className="form-input form-select"
            value={duration}
            onChange={e => setDuration(e.target.value)}
          >
            {DURATIONS.map(d => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div className="form-group">
          <label className="form-label">Location <span style={{ fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Riverside Park"
            value={location}
            onChange={e => setLocation(e.target.value)}
          />
        </div>

        {/* Actions */}
        <button className="btn btn-primary btn-full" onClick={handleSave} style={{ marginTop: '0.5rem' }}>
          Save Event
        </button>
        <button
          onClick={onClose}
          style={{
            display: 'block',
            width: '100%',
            marginTop: '0.75rem',
            background: 'none',
            border: 'none',
            color: 'var(--text-mid)',
            fontSize: '0.875rem',
            fontWeight: 600,
            cursor: 'pointer',
            textAlign: 'center',
            fontFamily: 'var(--font)',
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
