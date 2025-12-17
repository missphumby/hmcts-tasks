# Task API - HMCTS Task Management

Backend for creating new caseworker tasks.

## Tech Stack
- Node.js
- Express
- SQLite + Sequelize ORM
- Jest + Supertest for testing

---

## API Endpoints

### Create Task
**POST** `/api/tasks`

#### Request Body
```json
{
  "title": "Example Task",
  "description": "Optional text",
  "status": "pending | in-progress | done",
  "dueDate": "2025-01-12T10:00:00Z"
}

Success Response

201 Created
{
  "id": 1,
  "title": "Example Task",
  "description": "Optional text",
  "status": "pending",
  "dueDate": "2025-01-12T10:00:00.000Z",
  "updatedAt": "...",
  "createdAt": "..."
}
Error Response

400 Bad Request
{
  "errors": [
    "Title is required"
  ]
}
```

###  Get Task by ID

**GET**  `/api/tasks/:id`

#### Success Response
```json

200 OK
{
  "id": 1,
  "title": "Example Task",
  "description": "Optional text",
  "status": "pending",
  "dueDate": "2025-01-12T10:00:00.000Z",
  "updatedAt": "...",
  "createdAt": "..."
}

Error Response
404 Not Found
{
  "error": "Task not found"
}
```
### Update Task

**PUT** `/api/tasks/:id`

```json
Request Body
{
  "title": "Updated Task",
  "description": "Updated text",
  "status": "pending | in-progress | done",
  "dueDate": "2025-01-15T15:00:00Z"
}

Success Response
200 OK
{
  "id": 1,
  "title": "Updated Task",
  "description": "Updated text",
  "status": "in-progress",
  "dueDate": "2025-01-15T15:00:00.000Z",
  "updatedAt": "...",
  "createdAt": "..."
}

Error Response
404 Not Found
{
  "error": "Task not found"
}
```
### Delete Task

**DELETE** `/api/tasks/:id`

```json
Success Response
200 OK
{
  "message": "Task deleted successfully"
}

Error Response
404 Not Found
{
  "error": "Task not found"
}

```

###  Setup Instructions
npm install
npm run dev

### Run Tests
npm test

###  Database

SQLite database stored locally in:
/backend/database.sqlite
