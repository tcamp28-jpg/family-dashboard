import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateSeedData } from './data/seed';
import MorningGlance from './components/MorningGlance';
import WeeklyRundown from './components/WeeklyRundown';
import DailySchedule from './components/DailySchedule';
import TodoLists from './components/TodoLists';
import FamilyNotes from './components/FamilyNotes';
import AddEventModal from './components/AddEventModal';

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function fmt(d) {
  return d.toISOString().split('T')[0];
}

const TODAY = fmt(new Date());

function formatHeaderDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

const NAV_TABS = [
  { key: 'morning', icon: '🌅', label: 'Morning' },
  { key: 'week', icon: '📅', label: 'Week' },
  { key: 'today', icon: '⏰', label: 'Today' },
  { key: 'todos', icon: '✅', label: 'To-Dos' },
  { key: 'notes', icon: '📝', label: 'Notes' },
];

export default function App() {
  // Persistent state
  const [seeded, setSeeded] = useLocalStorage('fd_seeded', false);
  const [events, setEvents] = useLocalStorage('fd_events', []);
  const [meals, setMeals] = useLocalStorage('fd_meals', {});
  const [groceries, setGroceries] = useLocalStorage('fd_groceries', []);
  const [owenTodos, setOwenTodos] = useLocalStorage('fd_owen', []);
  const [konaTodos, setKonaTodos] = useLocalStorage('fd_kona', []);
  const [houseTodos, setHouseTodos] = useLocalStorage('fd_house', []);
  const [notes, setNotes] = useLocalStorage('fd_notes', []);

  // Seed on first load
  if (!seeded) {
    const seed = generateSeedData();
    setEvents(seed.events);
    setMeals(seed.meals);
    setGroceries(seed.groceries);
    setOwenTodos(seed.owenTodos);
    setKonaTodos(seed.konaTodos);
    setHouseTodos(seed.houseTodos);
    setNotes(seed.notes);
    setSeeded(true);
  }

  // UI state
  const [activeTab, setActiveTab] = useState('morning');
  const [selectedDate, setSelectedDate] = useState(TODAY);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);

  // ── Event handlers ──────────────────────────────

  const addEvent = (ev) => {
    setEvents(prev => [...prev, { ...ev, id: uid() }]);
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // ── Grocery handlers ─────────────────────────────

  const toggleGrocery = (id) => {
    setGroceries(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const addGrocery = (item, category) => {
    setGroceries(prev => [...prev, { id: uid(), item, category, completed: false }]);
  };

  const deleteGrocery = (id) => {
    setGroceries(prev => prev.filter(g => g.id !== id));
  };

  const clearCompletedGroceries = () => {
    setGroceries(prev => prev.filter(g => !g.completed));
  };

  // ── Owen handlers ────────────────────────────────

  const toggleOwenTodo = (id) => {
    setOwenTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addOwenTodo = (task, type, dueDate) => {
    setOwenTodos(prev => [...prev, { id: uid(), task, type, completed: false, dueDate: dueDate || null }]);
  };

  const deleteOwenTodo = (id) => {
    setOwenTodos(prev => prev.filter(t => t.id !== id));
  };

  // ── Kona handlers ────────────────────────────────

  const toggleKonaTodo = (id) => {
    setKonaTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addKonaTodo = (task, period) => {
    setKonaTodos(prev => [...prev, { id: uid(), task, period: period || null, completed: false }]);
  };

  const deleteKonaTodo = (id) => {
    setKonaTodos(prev => prev.filter(t => t.id !== id));
  };

  // ── House handlers ───────────────────────────────

  const toggleHouseTodo = (id) => {
    setHouseTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addHouseTodo = (task, assignedTo, priority) => {
    setHouseTodos(prev => [...prev, { id: uid(), task, assignedTo, priority, completed: false }]);
  };

  const deleteHouseTodo = (id) => {
    setHouseTodos(prev => prev.filter(t => t.id !== id));
  };

  // ── Meal handlers ────────────────────────────────

  const updateMeal = (date, meal, cook) => {
    if (!meal) {
      setMeals(prev => {
        const next = { ...prev };
        delete next[date];
        return next;
      });
    } else {
      setMeals(prev => ({ ...prev, [date]: { meal, cook } }));
    }
  };

  // ── Note handlers ────────────────────────────────

  const addNote = (text, color) => {
    setNotes(prev => [{ id: uid(), text, color, createdAt: new Date().toISOString() }, ...prev]);
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  // ── Navigation ───────────────────────────────────

  const handleSelectDay = (date) => {
    setSelectedDate(date);
    setActiveTab('today');
  };

  const handlers = {
    toggleGrocery, addGrocery, deleteGrocery, clearCompletedGroceries,
    toggleOwenTodo, addOwenTodo, deleteOwenTodo,
    toggleKonaTodo, addKonaTodo, deleteKonaTodo,
    toggleHouseTodo, addHouseTodo, deleteHouseTodo,
  };

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <h1>🏡 Frazier Family</h1>
        <span className="header-date">{formatHeaderDate(TODAY)}</span>
      </header>

      {/* Main content */}
      <main className="app-content">
        {activeTab === 'morning' && (
          <MorningGlance
            events={events}
            meals={meals}
            groceries={groceries}
            owenTodos={owenTodos}
            konaTodos={konaTodos}
            houseTodos={houseTodos}
            today={TODAY}
          />
        )}

        {activeTab === 'week' && (
          <WeeklyRundown
            events={events}
            meals={meals}
            onUpdateMeal={updateMeal}
            onSelectDay={handleSelectDay}
            weekOffset={weekOffset}
            onWeekOffsetChange={setWeekOffset}
          />
        )}

        {activeTab === 'today' && (
          <DailySchedule
            events={events}
            selectedDate={selectedDate}
            onDeleteEvent={deleteEvent}
            onAddEvent={() => setShowAddEvent(true)}
            today={TODAY}
          />
        )}

        {activeTab === 'todos' && (
          <TodoLists
            groceries={groceries}
            owenTodos={owenTodos}
            konaTodos={konaTodos}
            houseTodos={houseTodos}
            handlers={handlers}
            today={TODAY}
          />
        )}

        {activeTab === 'notes' && (
          <FamilyNotes
            notes={notes}
            onAddNote={addNote}
            onDeleteNote={deleteNote}
          />
        )}
      </main>

      {/* Bottom Nav */}
      <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
        {NAV_TABS.map(tab => (
          <button
            key={tab.key}
            className={`nav-item ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
            aria-label={tab.label}
            aria-current={activeTab === tab.key ? 'page' : undefined}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Add Event Modal */}
      {showAddEvent && (
        <AddEventModal
          onSave={addEvent}
          onClose={() => setShowAddEvent(false)}
          defaultDate={selectedDate}
        />
      )}
    </div>
  );
}
