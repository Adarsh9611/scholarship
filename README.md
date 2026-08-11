# Clarity – Scholarship Management App

A React frontend for the Clarity MERN stack scholarship management platform.

## File Structure

```
clarity-app/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx               # Entry point
    ├── App.jsx                # Router + layout
    ├── components/
    │   ├── Sidebar.jsx        # Collapsible sidebar nav
    │   └── Navbar.jsx         # Top bar with search & notifications
    └── pages/
        ├── Dashboard.jsx      # Overview: stats, score, timeline, expenses
        ├── Scholarships.jsx   # Browse & filter scholarships (with modal)
        ├── MyApplications.jsx # Track application statuses (table + tabs)
        ├── EssayGenerator.jsx # AI essay generator UI with templates
        ├── ExpenseTracker.jsx # Add/delete expenses, category breakdown
        ├── BurnRate.jsx       # Runway simulator + spend vs income chart
        └── Profile.jsx        # Editable student profile with clarity score
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Stats, clarity score ring, recommendations, timeline |
| Scholarships | `/scholarships` | Card grid with filters + detail modal |
| Applications | `/applications` | Status table with tabs and progress bars |
| Essay Generator | `/essay-generator` | Template-based AI essay UI |
| Expense Tracker | `/expenses` | Add/filter expenses, budget bar |
| Burn Rate | `/burn-rate` | Interactive runway simulator + chart |
| Profile | `/profile` | Editable profile with completeness breakdown |

## Tech Stack

- **React 18** with hooks
- **React Router v6** for navigation
- **Vite** for dev server & build
- **Inline styles** (no CSS framework needed)
- **Google Fonts** — Space Grotesk + Inter

## Connect to Backend

Replace static data in each page with API calls to your Express server:

```js
// Example: fetch scholarships
const res = await fetch("http://localhost:5000/api/scholarships");
const data = await res.json();
```
