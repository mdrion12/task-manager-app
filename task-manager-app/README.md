# Mini Task Manager

A small React app built with Vite that demonstrates `useState`, `useRef`,
`useEffect`, React Router, and the Context API.

## Features

- **useState & Immutability** — tasks are stored as an array of
  `{ id, title, completed }` objects. Every update (add, delete, edit,
  toggle) creates a new array/object instead of mutating state directly.
- **useRef** — the task input is auto-focused on page load and after
  adding a task; a task count is written directly to the DOM via
  `innerText`; the inline edit field auto-focuses and selects its text
  when editing starts.
- **useEffect + API Call** — on first load (if there's nothing saved yet),
  the app fetches 5 sample tasks from
  `https://jsonplaceholder.typicode.com/todos?_limit=5` using `async/await`,
  with a loading state shown while the request is in flight.
- **Toggle Complete** — clicking a task toggles its `completed` status
  immutably using `.map()`.
- **Delete Task** — a delete button on each task removes it immutably
  using `.filter()`.
- **Edit Task** — a pencil icon switches a task into inline-edit mode;
  save with the checkmark or **Enter**, cancel with **✕** or **Escape**.
- **Filter Tasks** — All / Active / Completed filter buttons, plus a
  "Clear completed" action to bulk-remove finished tasks.
- **Persistence** — tasks are saved to `localStorage` via a custom
  `useLocalStorage` hook, so your list survives a page refresh.
- **React Router** — two routes: `/` (task list) and `/about` (static
  page), with a `NavLink`-based navbar that highlights the active route.
- **Context API** — a `ThemeContext` provides light/dark mode across the
  app, toggled by a button in the navbar.

## Project Structure

```
mini-task-manager/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── context/
    │   └── ThemeContext.jsx
    ├── hooks/
    │   └── useLocalStorage.js
    ├── components/
    │   ├── Navbar.jsx
    │   ├── TaskItem.jsx
    │   └── FilterBar.jsx
    ├── pages/
    │   ├── TaskList.jsx
    │   └── About.jsx
    └── styles/
        └── index.css
```

## How to Run

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the dev server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`.

3. **Build for production** (optional)

   ```bash
   npm run build
   npm run preview
   ```

## Requirements

- Node.js 18+ and npm installed.

## Tech Stack

- React 18
- React Router 6
- Vite (build tool / dev server)
