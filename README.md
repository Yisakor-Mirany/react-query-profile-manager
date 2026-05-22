# React Query Profile Manager

A **User Profile Editor** built with React Hook Form and TanStack Query (React Query), backed by a JSON Server mock REST API. Demonstrates enterprise-level patterns for form state management, server-state synchronisation, cache invalidation, and simulated server-side conflict errors.

---

## Project Overview

| Concern | Solution |
|---|---|
| UI | React 18 + Vite |
| Form state | React Hook Form |
| Server state + caching | TanStack Query v5 |
| Mock REST API | JSON Server |
| HTTP client | Axios |
| Styling | Vanilla CSS (design tokens) |

Key behaviours:
- Fetches profile data from `http://localhost:3001/profile` on mount
- Pre-populates the form via `reset()` once data resolves
- Validates username (required) and email (required + pattern)
- PUT-saves changes; save button disabled until the form is dirty
- Invalidates the TanStack Query cache on success and syncs form baseline
- Simulates a **409 Conflict** when `conflict@example.com` is submitted, wiring the error into the email field via `setError`

---

## Prerequisites

- Node.js >= 18
- npm >= 9

---

## Installation

```bash
git clone https://github.com/yisakor-mirany/react-query-profile-manager.git
cd react-query-profile-manager
npm install
```

---

## Running the App

### Option A — Start everything at once

```bash
npm start
```

This runs JSON Server and the Vite dev server concurrently via the `concurrently` package.

### Option B — Separate terminals

**Terminal 1 — JSON Server (mock API):**

```bash
npm run server
# Listening on http://localhost:3001
```

**Terminal 2 — Vite dev server:**

```bash
npm run dev
# Open http://localhost:5173
```

---

## JSON Server Setup

The mock database lives in `db.json` at the project root:

```json
{
  "profile": {
    "username": "johndoe",
    "email": "john@example.com",
    "bio": "Frontend developer and React enthusiast.",
    "notifications": true
  }
}
```

JSON Server exposes:

| Method | Endpoint | Action |
|---|---|---|
| GET | `/profile` | Fetch profile |
| PUT | `/profile` | Replace profile |

---

## npm Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server on port 5173 |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run server` | Start JSON Server on port 3001 |
| `npm start` | Start both servers concurrently |

---

## Folder Structure

```
react-query-profile-manager/
├── db.json                     # JSON Server mock database
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── api/
    │   └── profileApi.js       # Axios calls + 409 conflict simulation
    ├── components/
    │   ├── ErrorMessage.jsx
    │   ├── LoadingSpinner.jsx
    │   ├── ProfileForm.jsx     # Main form component
    │   └── SuccessMessage.jsx
    ├── hooks/
    │   └── useProfile.js       # useQuery + useMutation encapsulation
    ├── App.jsx
    ├── index.css               # Design-token-based styles
    └── main.jsx                # QueryClient bootstrap
```

---

## Technologies Used

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [TanStack Query v5](https://tanstack.com/query/latest)
- [React Hook Form v7](https://react-hook-form.com/)
- [JSON Server](https://github.com/typicode/json-server)
- [Axios](https://axios-http.com/)
- [Concurrently](https://github.com/open-cli-tools/concurrently)

---

## Simulated 409 Conflict

To trigger the conflict error flow, submit the form with:

```
Email: conflict@example.com
```

The API layer rejects the mutation with a mocked 409 response. The `onError` callback in the form calls `setError("email", ...)` to display the inline validation message without a page reload.

---

## Screenshots

> _Add screenshots here after running the app._

| State | Screenshot |
|---|---|
| Initial load | _(placeholder)_ |
| Dirty form (save enabled) | _(placeholder)_ |
| Validation errors | _(placeholder)_ |
| 409 Conflict error | _(placeholder)_ |
| Success banner | _(placeholder)_ |

---

## Suggested Commit Messages

```
feat: scaffold vite project with react and dependencies
feat: add json server db and profile api module
feat: configure tanstack query client in main.jsx
feat: implement useProfile hook with useQuery and useMutation
feat: build ProfileForm with react-hook-form validation
feat: add 409 conflict simulation and setError wiring
feat: add loading, error, and success ui components
style: add responsive css with design tokens
docs: add readme with setup and usage instructions
```
