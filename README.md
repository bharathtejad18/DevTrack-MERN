# DevTrack – Smart Developer Task Management System

DevTrack is a full-stack task management application built using the MERN stack. It helps developers organize, track, update, and manage development tasks through a clean and responsive dashboard.

## Features

- Create new tasks with titles, descriptions, and priorities.
- View all tasks in a dashboard.
- Update task details and status.
- Delete unnecessary tasks.
- Search tasks by title.
- Filter tasks by status and priority.
- Dashboard summary cards.
- Responsive design for desktop and mobile screens.
- MongoDB Atlas database integration.

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Application Architecture

DevTrack follows a client-server architecture using the MERN stack.

1. React.js provides the frontend user interface.
2. Axios sends HTTP requests from the frontend.
3. Node.js and Express.js handle backend API requests.
4. Mongoose manages database operations.
5. MongoDB Atlas stores task information.

**Application flow:**

React.js → Axios → Express.js / Node.js → Mongoose → MongoDB Atlas

## Project Structure

```text
DevTrack-MERN/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── .github/
├── screenshots/
│   └── dashboard.png
├── .gitignore
├── README.md
└── CODE0_ACTIVITY_LOG.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/bharathtejad18/DevTrack-MERN.git
cd DevTrack-MERN
```

### 2. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

http://localhost:5173/

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Testing

The following functionality has been manually tested:

- Task creation and retrieval.
- Task editing and deletion.
- Search functionality.
- Status filtering.
- Priority filtering.
- Responsive dashboard layout.
- MongoDB Atlas connectivity.

## AI Development Experience – Code0

I used the Code0 VS Code extension during development to assist with understanding the existing codebase, planning the application structure and implementing frontend components.

Code0 supported development activities, while I independently reviewed the generated changes, ran the application and manually verified the main functionality.

### Code0 Development Activities

**1. Project Planning and Requirement Analysis**

- Used Code0 to prepare an implementation plan for the React dashboard.
- Defined the frontend files and scope of implementation.
- Outcome: Created a clear frontend development plan.

**2. Existing Codebase Inspection**

- Used Code0 to inspect the frontend structure, package configuration, backend Task model and API routes.
- Outcome: Improved understanding of the existing application architecture and API integration.

**3. React Dashboard Implementation**

- Used Code0 to assist with implementing the React dashboard in `App.jsx` and `App.css`.
- Integrated the existing task API using Axios.
- Outcome: Implemented dashboard statistics, task management, search and filtering functionality.

### Independent Verification

I independently verified the implementation by:

- Running the frontend and backend applications.
- Testing task creation, retrieval, updating and deletion.
- Checking search and filtering functionality.
- Checking MongoDB Atlas connectivity.
- Checking the responsive dashboard layout.

For additional details, see [CODE0_ACTIVITY_LOG.md](CODE0_ACTIVITY_LOG.md).

## Known Limitations

- User authentication and authorization are not implemented.
- Team collaboration and task assignment are not implemented.
- Deployment is not currently configured.

These features are potential improvements for future versions.

## Future Improvements

- User authentication and authorization.
- Team collaboration.
- Task assignment.
- Due dates and reminders.
- Bug reporting and tracking workflow.
- Cloud deployment.

## Application Screenshot

![DevTrack Dashboard](screenshots/dashboard.png)

## Author

**Bharath Teja**

GitHub: https://github.com/bharathtejad18