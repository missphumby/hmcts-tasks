# Task Management Application

A full-stack task management application built with React, Express, and Sequelize.  
The system allows users to create, view, update, and delete tasks with validation and clear user feedback.

---
### Task Form
![Form screenshot](./frontend/src/assets/taskform.png)

### Tasks List
![Tasks Screenshot](./frontend/src/assets/tasks.png)

## Tech Stack

**Frontend**
- React (Vite)
- CSS Modules
- Axios

**Backend**
- Node.js
- Express
- Sequelize
- SQLite (development)

**Testing**
- Jest
- Supertest

---

## Features

- Create, read, update, and delete tasks
- Form validation with user-friendly error messages
- Loading and success states for improved UX
- Delete confirmation to prevent accidental actions
- Automated backend tests

---

## API Endpoints

| Method | Endpoint | Description |
|------|---------|------------|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a task by ID |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

---

## Setup Instructions

### Backend
```bash
cd backend
npm install
npm run dev
```
### frontend
```bash
cd ../frontend
npm install
npm run dev
```

# The frontend will start on http://localhost:5173 (Vite default)
