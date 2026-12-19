# DevTrack – Smart Developer Task Management System

DevTrack is a full-stack task management application built using the MERN stack. It helps developers organize, track, update, and manage development tasks through a clean and responsive dashboard.

## Features

- Create new tasks with titles, descriptions, and priorities.
- View all tasks in a dashboard.
- Update task details and status.
- Delete completed or unnecessary tasks.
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
├── .gitignore
└── README.md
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

## Future Improvements

- User authentication and authorization.
- Team collaboration.
- Task assignment.
- Due dates and reminders.
- Bug reporting and tracking workflow.

## Author

**Bharath Teja**

GitHub: https://github.com/bharathtejad18

## License

This project is open-source and available under the MIT License.## Application Screenshot

![DevTrack Dashboard](screenshots/dashboard.png)
