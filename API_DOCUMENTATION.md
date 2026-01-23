# Task Manager - API Documentation

## Overview

This application uses a RESTful architecture for task management. All endpoints are designed following REST API best practices.

## Base URL

```
API_URL defined in lib/config.ts
```

## Authentication

All requests require a JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

The token is obtained through the AWS Cognito authentication flow.

## Task Endpoints

### 1. Get All Tasks

```http
GET /tasks
```

**Headers:**
- `Authorization: Bearer <token>`

**Successful Response (200 OK):**
```json
[
  {
    "_id": "uuid-123",
    "title": "My task",
    "description": "Task description",
    "status": "pending",
    "priority": "high",
    "dueDate": "2024-12-31T23:59:59Z",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

**Note:** The frontend automatically normalizes `_id` to `id` using the mapper.

---

### 2. Get a Specific Task

```http
GET /tasks/:id
```

**URL Parameters:**
- `id` (string, required): Task ID

**Headers:**
- `Authorization: Bearer <token>`

**Successful Response (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "My task",
  "description": "Task description",
  "status": "pending",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

---

### 3. Create a New Task

```http
POST /tasks
```

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: application/json`

**Body:**
```json
{
  "title": "New task",
  "description": "Task description",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

**Body Fields:**
- `title` (string, required): Task title
- `description` (string, optional): Detailed description
- `priority` (string, required): Priority - values: "low", "medium", "high"
- `dueDate` (string ISO 8601, optional): Due date

**Successful Response (201 Created):**
```json
{
  "_id": "uuid-new",
  "title": "New task",
  "description": "Task description",
  "status": "pending",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

### 4. Update a Task (Partial Update)

```http
PATCH /tasks/:id
```

**URL Parameters:**
- `id` (string, required): Task ID

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: application/json`

**Body (all fields are optional):**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "priority": "low",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

**Successful Response (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "Updated title",
  "description": "Updated description",
  "status": "pending",
  "priority": "low",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:35:00Z"
}
```

**Important note about PATCH vs PUT:**
- **PATCH** is used because only the fields sent in the body are updated
- **PUT** would be used if the complete object needed to be sent for replacement
- PATCH is more efficient and flexible for partial updates
- Follows standard RESTful conventions

---

### 5. Update Task Status

```http
PATCH /tasks/:id/status
```

**URL Parameters:**
- `id` (string, required): Task ID

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: application/json`

**Body:**
```json
{
  "status": "completed"
}
```

**Valid Statuses:**
- `pending`: Pending
- `in-progress`: In Progress
- `completed`: Completed

**Successful Response (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "My task",
  "description": "Description",
  "status": "completed",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:40:00Z"
}
```

---

### 6. Mark Task as Done

```http
POST /tasks/:id/mark-as-done
```

**URL Parameters:**
- `id` (string, required): Task ID

**Headers:**
- `Authorization: Bearer <token>`

**Body:** No body required

**Successful Response (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "My task",
  "description": "Description",
  "status": "completed",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:45:00Z"
}
```

**Note:** This endpoint is a convenient shortcut to change the status to "completed" without needing to send a body.

**⚠️ Deprecation Notice:** This endpoint is deprecated. Use `PATCH /tasks/:id/status` with `{"status": "completed"}` instead. This endpoint will be removed in a future version.

---

### 7. Delete a Task

```http
DELETE /tasks/:id
```

**URL Parameters:**
- `id` (string, required): Task ID

**Headers:**
- `Authorization: Bearer <token>`

**Successful Response (204 No Content):**
No content in the body.

---

## HTTP Status Codes

The API uses the following status codes:

- **200 OK**: Successful request
- **201 Created**: Resource successfully created
- **204 No Content**: Successful request with no content in response
- **400 Bad Request**: Invalid input data
- **401 Unauthorized**: Invalid or missing authentication token
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

## Error Handling

All error responses include a JSON object with detailed information:

```json
{
  "error": "Error message",
  "message": "Detailed error description",
  "statusCode": 400
}
```

## Data Normalization

The frontend uses a mapper (`lib/mappers/task.mapper.ts`) that performs the following transformations:

1. **Converts `_id` to `id`**: The backend uses `_id` (MongoDB convention), but the frontend uses `id`
2. **Validates structure**: Ensures all required fields are present
3. **Handles default values**: Provides default values for optional fields

### Normalization Example:

**Backend Response:**
```json
{
  "_id": "uuid-123",
  "title": "Task",
  "status": "pending"
}
```

**After Normalization:**
```json
{
  "id": "uuid-123",
  "_id": "uuid-123",
  "title": "Task",
  "status": "pending"
}
```

## Client Implementation

The task service (`lib/services/task.service.ts`) encapsulates all API calls:

```typescript
import { TaskService } from '@/lib/services/task.service';

// Get all tasks
const tasks = await TaskService.getTasks();

// Create a task
const newTask = await TaskService.createTask({
  title: "New task",
  description: "Description",
  priority: "high"
});

// Update a task (PATCH)
const updatedTask = await TaskService.updateTask(taskId, {
  title: "Updated title"
});

// Mark as done (DEPRECATED - use updateStatus instead)
const doneTask = await TaskService.markAsDone(taskId);

// Change status (RECOMMENDED)
const taskWithNewStatus = await TaskService.updateStatus(taskId, "in-progress");

// Delete task
await TaskService.deleteTask(taskId);
```

## Best Practices

1. **Always validate ID**: Before performing operations, verify that the ID exists
2. **Use PATCH for partial updates**: More efficient than sending the complete object
3. **Error handling**: Always wrap calls in try-catch
4. **Logging**: The service includes detailed logging for debugging
5. **Normalization**: Trust the mapper to handle differences between backend and frontend

## Security

- All endpoints require JWT authentication
- Tokens expire after a determined time
- The token is automatically renewed through the authentication context
- Never expose the token in logs or URLs
