# 🏡 Frazier Family Dashboard

A warm, mobile-first family dashboard built with React + Vite. Tracks everyone's schedules, meals, todos, and notes — all stored locally in the browser.

## Family Members

| Member | Emoji | Role |
|--------|-------|------|
| Tracy  | 🌸    | Rose theme |
| Dustin | 💙    | Slate blue theme |
| Owen   | ⭐    | Yellow theme (the kid!) |
| Kona   | 🐾    | Tan theme (the dog!) |

## Features

- **🌅 Morning Glance** — Daily greeting, today's schedule, tonight's dinner, top todos at a glance
- **📅 Weekly Rundown** — 7-day calendar grid with events and editable meal planner
- **⏰ Today's Schedule** — Time-blocked day view with current time indicator, add/delete events
- **✅ To-Do Lists** — Groceries (by category), Owen's tasks, Kona's routine, and House chores
- **📝 Family Notes** — Colorful sticky notes for the whole family

## How to Run Locally

```bash
# Install dependencies
npm install

# Start dev server (opens at http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## How to Deploy to Vercel

**Option 1 — Vercel CLI:**
```bash
npm install -g vercel
vercel deploy
```

**Option 2 — GitHub integration:**
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Vite — just click Deploy
5. The `vercel.json` file handles client-side routing automatically

## How to Reset Data

All data is stored in `localStorage` under these keys:

| Key | Contents |
|-----|----------|
| `fd_seeded` | Whether seed data has been loaded |
| `fd_events` | Calendar events |
| `fd_meals` | Meal plans by date |
| `fd_groceries` | Grocery list |
| `fd_owen` | Owen's tasks |
| `fd_kona` | Kona's routine |
| `fd_house` | House chores |
| `fd_notes` | Family notes |

**To reset everything** (restores seed data on next load):

Open browser DevTools → Console, then run:
```js
['fd_seeded','fd_events','fd_meals','fd_groceries','fd_owen','fd_kona','fd_house','fd_notes']
  .forEach(k => localStorage.removeItem(k));
location.reload();
```

Or go to DevTools → Application → Local Storage → select your site → delete all `fd_*` keys → refresh.

## Tech Stack

- **React 18** with hooks
- **Vite 5** for fast dev/build
- **Pure CSS** — no UI library, all custom with CSS variables
- **localStorage** for persistence — no backend needed
- **Google Fonts** — Nunito for that warm, friendly feel
