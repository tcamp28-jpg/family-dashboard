import React, { useState } from 'react';
import { MEMBERS, PRIORITY_COLORS, GROCERY_CATEGORIES, OWEN_TYPES } from '../constants';

/* =============================================
   GROCERY TAB
   ============================================= */

function GroceriesTab({ groceries, handlers }) {
  const [newItems, setNewItems] = useState({});
  const [newCat, setNewCat] = useState('Produce');

  const { toggleGrocery, addGrocery, deleteGrocery, clearCompletedGroceries } = handlers;

  const completedCount = groceries.filter(g => g.completed).length;

  // Group by category (only categories with items)
  const grouped = {};
  groceries.forEach(g => {
    if (!grouped[g.category]) grouped[g.category] = [];
    grouped[g.category].push(g);
  });

  const handleAdd = (category) => {
    const text = (newItems[category] || '').trim();
    if (!text) return;
    addGrocery(text, category);
    setNewItems(p => ({ ...p, [category]: '' }));
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-mid)', fontWeight: 600 }}>
          {groceries.length - completedCount} remaining · {completedCount} checked
        </span>
        {completedCount > 0 && (
          <button className="btn btn-danger btn-sm" onClick={clearCompletedGroceries}>
            Clear done ({completedCount})
          </button>
        )}
      </div>

      {/* Quick-add new item with category */}
      <div
        style={{
          background: 'var(--cream)',
          border: '1.5px solid var(--cream-dark)',
          borderRadius: 'var(--radius-md)',
          padding: '0.75rem',
          marginBottom: '0.875rem',
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <input
          type="text"
          placeholder="Add grocery item..."
          value={newItems['__quick'] || ''}
          onChange={e => setNewItems(p => ({ ...p, __quick: e.target.value }))}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              const text = (newItems['__quick'] || '').trim();
              if (text) { addGrocery(text, newCat); setNewItems(p => ({ ...p, __quick: '' })); }
            }
          }}
          style={{
            flex: 2,
            minWidth: '120px',
            padding: '0.45rem 0.75rem',
            border: '1.5px solid var(--cream-dark)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--white)',
            fontSize: '0.875rem',
            fontWeight: 600,
            color: 'var(--text)',
            fontFamily: 'var(--font)',
            outline: 'none',
          }}
        />
        <select
          value={newCat}
          onChange={e => setNewCat(e.target.value)}
          style={{
            flex: 1,
            minWidth: '90px',
            padding: '0.45rem 0.5rem',
            border: '1.5px solid var(--cream-dark)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--white)',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--text)',
            fontFamily: 'var(--font)',
            outline: 'none',
          }}
        >
          {GROCERY_CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => {
            const text = (newItems['__quick'] || '').trim();
            if (text) { addGrocery(text, newCat); setNewItems(p => ({ ...p, __quick: '' })); }
          }}
        >
          Add
        </button>
      </div>

      {Object.keys(grouped).length === 0 && (
        <div className="empty-state"><div className="empty-icon">🛒</div>Your list is empty!</div>
      )}

      {GROCERY_CATEGORIES.filter(cat => grouped[cat]?.length > 0).map(cat => (
        <div key={cat} style={{ marginBottom: '1rem' }}>
          <div className="section-header">
            {cat}
            <span style={{ fontWeight: 600, color: 'var(--text-light)', textTransform: 'none', letterSpacing: 0 }}>
              · {grouped[cat].filter(g => !g.completed).length}/{grouped[cat].length}
            </span>
          </div>
          {grouped[cat].map(g => (
            <div
              key={g.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 0',
                borderBottom: '1px solid var(--cream-dark)',
              }}
            >
              <label className="checkbox-wrap" style={{ flex: 1, cursor: 'pointer' }}>
                <input type="checkbox" checked={g.completed} onChange={() => toggleGrocery(g.id)} />
                <div className={`checkbox-box ${g.completed ? 'checked' : ''}`} />
                <span className={`checkbox-label ${g.completed ? 'done' : ''}`}>{g.item}</span>
              </label>
              <button className="delete-btn" onClick={() => deleteGrocery(g.id)} title="Remove">×</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* =============================================
   OWEN TAB
   ============================================= */

const TYPE_META = {
  homework: { label: 'Homework', emoji: '📝' },
  reading: { label: 'Reading', emoji: '📖' },
  activity: { label: 'Activity', emoji: '⚽' },
  playdate: { label: 'Playdate', emoji: '🎉' },
};

function OwenTab({ owenTodos, handlers }) {
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState('');
  const [newType, setNewType] = useState('homework');
  const [newDue, setNewDue] = useState('');
  const { toggleOwenTodo, addOwenTodo, deleteOwenTodo } = handlers;

  const handleAdd = () => {
    if (!newTask.trim()) return;
    addOwenTodo(newTask.trim(), newType, newDue || null);
    setNewTask('');
    setNewType('homework');
    setNewDue('');
    setShowForm(false);
  };

  const grouped = {};
  OWEN_TYPES.forEach(t => { grouped[t] = []; });
  owenTodos.forEach(t => {
    if (grouped[t.type]) grouped[t.type].push(t);
    else grouped['homework'].push(t);
  });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-mid)', fontWeight: 600 }}>
          ⭐ Owen's Tasks · {owenTodos.filter(t => !t.completed).length} remaining
        </span>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(v => !v)}>
          {showForm ? '✕' : '＋ Add'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '0.875rem', background: 'var(--owen-light)', border: '1.5px solid var(--owen-border)' }}>
          <input
            className="form-input"
            placeholder="Task description..."
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            autoFocus
            style={{ marginBottom: '0.5rem' }}
          />
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <select
              className="form-input form-select"
              value={newType}
              onChange={e => setNewType(e.target.value)}
              style={{ flex: 1, minWidth: '120px' }}
            >
              {OWEN_TYPES.map(t => (
                <option key={t} value={t}>{TYPE_META[t]?.emoji} {TYPE_META[t]?.label}</option>
              ))}
            </select>
            <input
              className="form-input"
              type="date"
              value={newDue}
              onChange={e => setNewDue(e.target.value)}
              style={{ flex: 1, minWidth: '120px' }}
            />
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleAdd} style={{ marginTop: '0.5rem', width: '100%' }}>
            Save Task
          </button>
        </div>
      )}

      {OWEN_TYPES.filter(t => grouped[t].length > 0).map(type => (
        <div key={type} style={{ marginBottom: '1rem' }}>
          <div className="section-header">
            {TYPE_META[type]?.emoji} {TYPE_META[type]?.label}
          </div>
          {grouped[type].map(t => (
            <div
              key={t.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 0',
                borderBottom: '1px solid var(--cream-dark)',
              }}
            >
              <label className="checkbox-wrap" style={{ flex: 1, cursor: 'pointer' }}>
                <input type="checkbox" checked={t.completed} onChange={() => toggleOwenTodo(t.id)} />
                <div className={`checkbox-box ${t.completed ? 'checked' : ''}`} />
                <span className={`checkbox-label ${t.completed ? 'done' : ''}`}>{t.task}</span>
              </label>
              {t.dueDate && !t.completed && (
                <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--owen-color)', background: 'var(--owen-bg)', padding: '0.15rem 0.4rem', borderRadius: '99px', border: '1px solid var(--owen-border)', whiteSpace: 'nowrap' }}>
                  Due {new Date(t.dueDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              )}
              <button className="delete-btn" onClick={() => deleteOwenTodo(t.id)}>×</button>
            </div>
          ))}
        </div>
      ))}

      {owenTodos.length === 0 && (
        <div className="empty-state"><div className="empty-icon">⭐</div>Nothing on Owen's list!</div>
      )}
    </div>
  );
}

/* =============================================
   KONA TAB
   ============================================= */

function KonaTab({ konaTodos, handlers }) {
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState('');
  const { toggleKonaTodo, addKonaTodo, deleteKonaTodo } = handlers;

  const amTodos = konaTodos.filter(t => t.period === 'AM');
  const pmTodos = konaTodos.filter(t => t.period === 'PM');
  const reminders = konaTodos.filter(t => t.period === null);

  const handleReset = () => {
    amTodos.filter(t => t.completed).forEach(t => toggleKonaTodo(t.id));
    pmTodos.filter(t => t.completed).forEach(t => toggleKonaTodo(t.id));
  };

  const handleAdd = () => {
    if (!newTask.trim()) return;
    addKonaTodo(newTask.trim(), null);
    setNewTask('');
    setShowForm(false);
  };

  const renderTodo = (t) => (
    <div
      key={t.id}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.45rem 0',
        borderBottom: '1px solid var(--cream-dark)',
      }}
    >
      <label className="checkbox-wrap" style={{ flex: 1, cursor: 'pointer' }}>
        <input type="checkbox" checked={t.completed} onChange={() => toggleKonaTodo(t.id)} />
        <div className={`checkbox-box ${t.completed ? 'checked' : ''}`} />
        <span className={`checkbox-label ${t.completed ? 'done' : ''}`}>{t.task}</span>
      </label>
      <button className="delete-btn" onClick={() => deleteKonaTodo(t.id)}>×</button>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-mid)', fontWeight: 600 }}>
          🐾 Kona's Routine
        </span>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={handleReset} title="Reset daily tasks">
            🔄 Reset Daily
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setShowForm(v => !v)}>
            {showForm ? '✕' : '＋ Reminder'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '0.875rem', background: 'var(--kona-light)', border: '1.5px solid var(--kona-border)' }}>
          <input
            className="form-input"
            placeholder="Add a reminder for Kona..."
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            autoFocus
            style={{ marginBottom: '0.5rem' }}
          />
          <button className="btn btn-primary btn-sm" onClick={handleAdd} style={{ width: '100%' }}>
            Save Reminder
          </button>
        </div>
      )}

      {amTodos.length > 0 && (
        <>
          <div className="section-header">☀️ Morning</div>
          {amTodos.map(renderTodo)}
        </>
      )}
      {pmTodos.length > 0 && (
        <>
          <div className="section-header">🌙 Evening</div>
          {pmTodos.map(renderTodo)}
        </>
      )}
      {reminders.length > 0 && (
        <>
          <div className="section-header">📌 Reminders</div>
          {reminders.map(renderTodo)}
        </>
      )}

      {konaTodos.length === 0 && (
        <div className="empty-state"><div className="empty-icon">🐾</div>Nothing on Kona's list!</div>
      )}
    </div>
  );
}

/* =============================================
   HOUSE TAB
   ============================================= */

function HouseTab({ houseTodos, handlers }) {
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState('');
  const [newAssignee, setNewAssignee] = useState('tracy');
  const [newPriority, setNewPriority] = useState('medium');
  const [filter, setFilter] = useState('all');
  const { toggleHouseTodo, addHouseTodo, deleteHouseTodo } = handlers;

  const handleAdd = () => {
    if (!newTask.trim()) return;
    addHouseTodo(newTask.trim(), newAssignee, newPriority);
    setNewTask('');
    setShowForm(false);
  };

  const filtered = houseTodos
    .filter(t => filter === 'all' || t.assignedTo === filter)
    .sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return (order[a.priority] || 1) - (order[b.priority] || 1);
    });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-mid)', fontWeight: 600 }}>
          🏠 House Tasks · {houseTodos.filter(t => !t.completed).length} remaining
        </span>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(v => !v)}>
          {showForm ? '✕' : '＋ Add Task'}
        </button>
      </div>

      {/* Filter buttons */}
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.875rem', flexWrap: 'wrap' }}>
        {['all', 'tracy', 'dustin'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '0.3rem 0.75rem',
              borderRadius: '99px',
              border: filter === f
                ? (f === 'tracy' ? '1.5px solid var(--tracy-border)' : f === 'dustin' ? '1.5px solid var(--dustin-border)' : '1.5px solid var(--green)')
                : '1.5px solid var(--cream-dark)',
              background: filter === f
                ? (f === 'tracy' ? 'var(--tracy-bg)' : f === 'dustin' ? 'var(--dustin-bg)' : 'var(--green-bg)')
                : 'var(--cream)',
              color: filter === f
                ? (f === 'tracy' ? 'var(--tracy-color)' : f === 'dustin' ? 'var(--dustin-color)' : 'var(--green)')
                : 'var(--text-mid)',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              fontFamily: 'var(--font)',
            }}
          >
            {f === 'all' ? '🏠 All' : f === 'tracy' ? `${MEMBERS.tracy.emoji} Tracy` : `${MEMBERS.dustin.emoji} Dustin`}
          </button>
        ))}
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '0.875rem', background: 'var(--cream-mid)', border: '1.5px solid var(--cream-dark)' }}>
          <input
            className="form-input"
            placeholder="Task description..."
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            autoFocus
            style={{ marginBottom: '0.5rem' }}
          />
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <select
              className="form-input form-select"
              value={newAssignee}
              onChange={e => setNewAssignee(e.target.value)}
              style={{ flex: 1, minWidth: '100px' }}
            >
              <option value="tracy">🌸 Tracy</option>
              <option value="dustin">💙 Dustin</option>
            </select>
            <select
              className="form-input form-select"
              value={newPriority}
              onChange={e => setNewPriority(e.target.value)}
              style={{ flex: 1, minWidth: '100px' }}
            >
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleAdd} style={{ marginTop: '0.5rem', width: '100%' }}>
            Save Task
          </button>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="empty-state"><div className="empty-icon">✅</div>All done!</div>
      )}

      {filtered.map(t => {
        const member = MEMBERS[t.assignedTo] || MEMBERS.tracy;
        const pc = PRIORITY_COLORS[t.priority] || PRIORITY_COLORS.medium;
        return (
          <div
            key={t.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 0',
              borderBottom: '1px solid var(--cream-dark)',
              opacity: t.completed ? 0.6 : 1,
            }}
          >
            <label className="checkbox-wrap" style={{ flex: 1, cursor: 'pointer' }}>
              <input type="checkbox" checked={t.completed} onChange={() => toggleHouseTodo(t.id)} />
              <div className={`checkbox-box ${t.completed ? 'checked' : ''}`} />
              <span className={`checkbox-label ${t.completed ? 'done' : ''}`}>{t.task}</span>
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', flexShrink: 0 }}>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  background: member.bg,
                  color: member.color,
                  padding: '0.15rem 0.4rem',
                  borderRadius: '99px',
                  border: `1px solid ${member.border}`,
                  whiteSpace: 'nowrap',
                }}
              >
                {member.emoji}
              </span>
              <span
                className={`tag tag-${t.priority}`}
              >
                {pc.label}
              </span>
            </div>
            <button className="delete-btn" onClick={() => deleteHouseTodo(t.id)}>×</button>
          </div>
        );
      })}
    </div>
  );
}

/* =============================================
   MAIN COMPONENT
   ============================================= */

const TABS = [
  { key: 'groceries', label: '🛒 Groceries' },
  { key: 'owen', label: '⭐ Owen' },
  { key: 'kona', label: '🐾 Kona' },
  { key: 'house', label: '🏠 House' },
];

export default function TodoLists({ groceries, owenTodos, konaTodos, houseTodos, handlers, today }) {
  const [activeTab, setActiveTab] = useState('groceries');

  return (
    <div className="fade-in">
      <div className="tab-strip">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`tab-btn ${activeTab === t.key ? 'active' : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="card">
        {activeTab === 'groceries' && (
          <GroceriesTab groceries={groceries} handlers={handlers} />
        )}
        {activeTab === 'owen' && (
          <OwenTab owenTodos={owenTodos} handlers={handlers} />
        )}
        {activeTab === 'kona' && (
          <KonaTab konaTodos={konaTodos} handlers={handlers} />
        )}
        {activeTab === 'house' && (
          <HouseTab houseTodos={houseTodos} handlers={handlers} />
        )}
      </div>
    </div>
  );
}
