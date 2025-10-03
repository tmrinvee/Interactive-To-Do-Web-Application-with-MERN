# TaskFlow To-Do Application

A full-stack to-do management experience built with the MERN stack and Material UI. TaskFlow lets you create, categorize, edit, complete, and delete tasks with real-time updates, offline-friendly local storage caching, and a polished responsive interface.

## Features

- **Task management** – create, update, delete, and mark tasks as complete with server persistence.
- **Categorization & filters** – organize tasks by category and quickly switch views.
- **Priority & due dates** – track urgency with priority chips and optional due dates.
- **Responsive UI** – React + Material UI design optimised for desktop, tablet, and mobile.
- **Local caching** – instant feedback with optimistic UI and local storage fallback when offline.
- **Secure API** – Express + Mongoose backend with validation, CORS, Helmet, and structured error handling.

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB instance (local or hosted)

## Project structure

```
├── server/          # Express + MongoDB backend
├── client/          # Vite + React + Material UI frontend
└── README.md
```

## Setup

1. **Install dependencies** (from the project root):

   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

2. **Configure environment variables**:

   - Copy `.env.example` to `.env` inside both `server/` and `client/`.
   - Update the values as needed. For the backend set `MONGODB_URI` to your MongoDB connection string and `CLIENT_ORIGIN` to the frontend URL.

3. **Run the backend**:

   ```bash
   cd server
   npm run dev
   ```

   The API defaults to `http://localhost:5000`.

4. **Run the frontend** (in a second terminal):

   ```bash
   cd client
   npm run dev
   ```

   Vite serves the UI at `http://localhost:5173` and proxies `/api` to the backend.

## Available scripts

### Server

- `npm run dev` – start the API with hot reload via nodemon.
- `npm start` – run the API in production mode.
- `npm run lint` – lint the backend source with ESLint.

### Client

- `npm run dev` – start the Vite dev server with hot reload.
- `npm run build` – create a production build in `dist/`.
- `npm run preview` – locally preview the production build.
- `npm run lint` – lint frontend source files.

## API overview

- `GET /api/health` – health check endpoint.
- `GET /api/tasks?category=Work` – list tasks (optionally filtered by category).
- `POST /api/tasks` – create a task.
- `PUT /api/tasks/:id` – update an existing task.
- `DELETE /api/tasks/:id` – delete a task.

Request bodies support the following fields:

| Field       | Type    | Notes                              |
|-------------|---------|------------------------------------|
| `title`     | string  | Required, 120 characters max.      |
| `description` | string | Optional, 500 characters max.      |
| `category`  | string  | Optional, defaults to "General".  |
| `priority`  | string  | One of `low`, `medium`, `high`.    |
| `dueDate`   | ISO date string | Optional (nullable).         |
| `completed` | boolean | Managed by the API / UI.           |

## Dev tips

- The frontend caches the most recent task list in `localStorage` under `taskflow-cache-v1` to keep working offline.
- Update `client/vite.config.js` if you need to proxy to a different backend host during development.
- For production, build the client and serve it via your preferred hosting, pointing it at the deployed API by setting `VITE_API_URL`.

## License

MIT
