# Copilot instructions

## Repository layout

- `frontend/`: React 19 + Vite application using JavaScript and JSX.
- `backend/`: CommonJS Node.js/Express API using Mongoose.
- The frontend and backend are separate npm projects; run install, scripts, and lint/build commands from their respective directories.

## Setup and commands

Run all commands on Windows from the repository root unless noted otherwise.

```powers
# Frontend
cd frontend
npm install
npm run dev
npm run build
npm run lint
npm run preview

# Backend
cd backend
npm install
npm run dev
npm start
```

- `npm run dev` in `frontend/` starts Vite with hot module replacement.
- `npm run dev` in `backend/` runs `server.js` through Nodemon.
- `npm start` in `backend/` runs `node server.js`.
- There is currently no test runner or test script in either package. Do not report `npm test` as available, and run the relevant build/lint command instead when validating changes.
- The frontend currently has no single-file test command. If a test framework is added later, use package-script filtering rather than inventing a repository-wide command.

## Architecture

The backend is a small Express REST API:

- `backend/server.js` loads environment variables, enables CORS and JSON request parsing, mounts task routes at `/api/tasks`, and starts the MongoDB connection.
- `backend/config/db.js` owns the Mongoose connection.
- `backend/models/Task.js` defines the persisted task schema.
- `backend/routes/taskRoutes.js` currently contains the task CRUD handlers directly; there are no separate controller or service layers.

Task schema behavior:

- `title` is required and trimmed.
- `description` defaults to an empty string.
- `status` is one of `To Do`, `In Progress`, or `Completed`, defaulting to `To Do`.
- `priority` is one of `Low`, `Medium`, or `High`, defaulting to `Medium`.
- Mongoose timestamps add `createdAt` and `updatedAt`.

API routes:

- `POST /api/tasks`
- `GET /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

The frontend entry chain is `frontend/src/main.jsx` -> `frontend/src/App.jsx`. `App.jsx` and `App.css` are the current Vite starter UI and are not yet implemented against the task API. Axios is installed but no API client module or endpoint integration exists yet.

## Environment and runtime

- `backend/.env` supplies `PORT` and `MONGO_URI`. The server defaults to port `5000`.
- `backend/server.js` calls `dotenv.config()` and requires `MONGO_URI` for startup.
- The backend sets custom DNS servers in `server.js`; keep this in mind when diagnosing database or network startup failures.
- Keep secrets out of source and diffs. Local environment configuration should remain uncommitted.

## Code conventions

- Backend modules use CommonJS: `require(...)` and `module.exports`; do not mix in ES module syntax unless the package is intentionally migrated.
- Route handlers live in `backend/routes/*.js` and perform validation, Mongoose operations, and HTTP responses in place until a controller/service structure is introduced.
- Preserve the existing Mongoose validation and enum values when changing task fields.
- Backend errors use HTTP 400 for invalid request/database errors and 404 when a task ID does not exist; missing titles use 400.
- Frontend modules use ES modules and JSX.
- Frontend linting uses `frontend/eslint.config.js`; generated `dist/` output is ignored.
- Global CSS variables and the responsive styles live in `frontend/src/index.css` and `frontend/src/App.css`. Component styles may be nested in CSS files, but prefer the existing CSS organization rather than introducing a separate styling system.
