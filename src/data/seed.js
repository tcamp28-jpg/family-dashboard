function fmt(d) {
  return d.toISOString().split('T')[0];
}

function getThisWeekDates() {
  const today = new Date();
  const day = today.getDay();
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - day + i);
    dates.push(fmt(d));
  }
  return dates; // [Sun, Mon, Tue, Wed, Thu, Fri, Sat]
}

function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return fmt(d);
}

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function generateSeedData() {
  const w = getThisWeekDates();
  const nextThu = addDays(w[4], 7);

  const events = [
    // Tracy
    { id: uid(), title: 'Yoga', person: 'tracy', date: w[1], time: '07:00', duration: 60, location: 'Community Center' },
    { id: uid(), title: 'Grocery Run', person: 'tracy', date: w[3], time: '10:00', duration: 90, location: 'Whole Foods' },
    // Dustin
    { id: uid(), title: 'Late Meeting', person: 'dustin', date: w[2], time: '18:00', duration: 90, location: 'Office' },
    { id: uid(), title: 'Soccer with Owen', person: 'dustin', date: w[6], time: '10:00', duration: 120, location: 'Riverside Park' },
    // Owen school Mon–Fri
    { id: uid(), title: 'School', person: 'owen', date: w[1], time: '08:00', duration: 420, location: 'Jefferson Elementary' },
    { id: uid(), title: 'School', person: 'owen', date: w[2], time: '08:00', duration: 420, location: 'Jefferson Elementary' },
    { id: uid(), title: 'School', person: 'owen', date: w[3], time: '08:00', duration: 420, location: 'Jefferson Elementary' },
    { id: uid(), title: 'School', person: 'owen', date: w[4], time: '08:00', duration: 420, location: 'Jefferson Elementary' },
    { id: uid(), title: 'School', person: 'owen', date: w[5], time: '08:00', duration: 420, location: 'Jefferson Elementary' },
    { id: uid(), title: 'Soccer Practice', person: 'owen', date: w[4], time: '16:00', duration: 90, location: 'Riverside Park' },
    { id: uid(), title: 'Reading Log Due', person: 'owen', date: w[5], time: '08:00', duration: 30 },
    { id: uid(), title: 'Soccer with Dad', person: 'owen', date: w[6], time: '10:00', duration: 120, location: 'Riverside Park' },
    // Kona daily walks
    ...w.map(date => ({ id: uid(), title: 'Morning Walk', person: 'kona', date, time: '07:00', duration: 30 })),
    // Kona vet next week
    { id: uid(), title: 'Vet Appointment 🏥', person: 'kona', date: nextThu, time: '14:00', duration: 60, location: 'Happy Paws Vet' },
  ];

  const meals = {
    [w[2]]: { meal: 'Taco Tuesday 🌮', cook: 'Tracy' },
    [w[5]]: { meal: 'Pizza Night 🍕', cook: '' },
    [w[6]]: { meal: 'Dustin Grills 🔥', cook: 'Dustin' },
  };

  const groceries = [
    { id: uid(), item: 'Apples', category: 'Produce', completed: false },
    { id: uid(), item: 'Bananas', category: 'Produce', completed: false },
    { id: uid(), item: 'Broccoli', category: 'Produce', completed: false },
    { id: uid(), item: 'Milk', category: 'Dairy', completed: false },
    { id: uid(), item: 'Greek Yogurt', category: 'Dairy', completed: false },
    { id: uid(), item: 'Cheddar Cheese', category: 'Dairy', completed: false },
    { id: uid(), item: 'Chicken Breasts', category: 'Meat', completed: false },
    { id: uid(), item: 'Coffee', category: 'Pantry', completed: false },
    { id: uid(), item: 'Pasta', category: 'Pantry', completed: false },
    { id: uid(), item: 'Taco Supplies', category: 'Pantry', completed: false },
    { id: uid(), item: "Owen's Fruit Pouches", category: 'Snacks', completed: false },
    { id: uid(), item: 'Goldfish Crackers', category: 'Snacks', completed: false },
    { id: uid(), item: 'Dog Food', category: 'Pet', completed: false },
    { id: uid(), item: 'Dog Treats', category: 'Pet', completed: false },
  ];

  const owenTodos = [
    { id: uid(), task: 'Math worksheet', type: 'homework', completed: false, dueDate: w[5] },
    { id: uid(), task: 'Reading log (20 min/night)', type: 'reading', completed: false, dueDate: w[5] },
    { id: uid(), task: 'Book report', type: 'homework', completed: false, dueDate: w[5] },
    { id: uid(), task: 'Soccer practice Thursday', type: 'activity', completed: false, dueDate: null },
    { id: uid(), task: "Jake's birthday party Saturday", type: 'playdate', completed: false, dueDate: w[6] },
    { id: uid(), task: 'Library books to return', type: 'homework', completed: false, dueDate: null },
  ];

  const konaTodos = [
    { id: uid(), task: 'Morning walk', period: 'AM', completed: false },
    { id: uid(), task: 'Evening walk', period: 'PM', completed: false },
    { id: uid(), task: 'Breakfast feeding', period: 'AM', completed: false },
    { id: uid(), task: 'Dinner feeding', period: 'PM', completed: false },
    { id: uid(), task: 'Vet appointment (next Thursday 2pm)', period: null, completed: false },
    { id: uid(), task: 'Grooming due this month', period: null, completed: false },
    { id: uid(), task: 'Flea/tick medication', period: null, completed: false },
  ];

  const houseTodos = [
    { id: uid(), task: 'Weekly grocery run', assignedTo: 'tracy', priority: 'high', completed: false },
    { id: uid(), task: 'Mow the lawn', assignedTo: 'dustin', priority: 'medium', completed: false },
    { id: uid(), task: 'Do laundry', assignedTo: 'tracy', priority: 'high', completed: false },
    { id: uid(), task: 'Clean garage', assignedTo: 'dustin', priority: 'low', completed: false },
    { id: uid(), task: 'Pay electric bill', assignedTo: 'tracy', priority: 'high', completed: false },
    { id: uid(), task: 'Schedule HVAC service', assignedTo: 'dustin', priority: 'medium', completed: false },
    { id: uid(), task: "Owen's dentist appointment", assignedTo: 'tracy', priority: 'medium', completed: false },
    { id: uid(), task: 'Vacuum downstairs', assignedTo: 'dustin', priority: 'medium', completed: false },
  ];

  const notes = [
    { id: uid(), text: "📚 Owen's book report due Friday!", color: 'yellow', createdAt: new Date().toISOString() },
    { id: uid(), text: "📞 Call pediatrician re: Owen's checkup", color: 'pink', createdAt: new Date().toISOString() },
    { id: uid(), text: "🐾 Kona vet appt NEXT Thursday 2pm", color: 'tan', createdAt: new Date().toISOString() },
    { id: uid(), text: "🕐 Dustin late meeting Tuesday — solo dinner tonight!", color: 'blue', createdAt: new Date().toISOString() },
  ];

  return { events, meals, groceries, owenTodos, konaTodos, houseTodos, notes };
}
