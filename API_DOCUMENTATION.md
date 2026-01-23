# Task Manager - Documentación de la API

## Descripción General

Esta aplicación utiliza una arquitectura RESTful para la gestión de tareas. Todos los endpoints están diseñados siguiendo las mejores prácticas de diseño de APIs REST.

## Base URL

```
API_URL definida en lib/config.ts
```

## Autenticación

Todas las solicitudes requieren un token JWT en el header `Authorization`:

```
Authorization: Bearer <token>
```

El token se obtiene mediante el flujo de autenticación con AWS Cognito.

## Endpoints de Tareas

### 1. Obtener todas las tareas

```http
GET /tasks
```

**Headers:**
- `Authorization: Bearer <token>`

**Respuesta exitosa (200 OK):**
```json
[
  {
    "_id": "uuid-123",
    "title": "Mi tarea",
    "description": "Descripción de la tarea",
    "status": "pending",
    "priority": "high",
    "dueDate": "2024-12-31T23:59:59Z",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

**Nota:** El frontend normaliza automáticamente `_id` a `id` mediante el mapper.

---

### 2. Obtener una tarea específica

```http
GET /tasks/:id
```

**Parámetros de URL:**
- `id` (string, required): ID de la tarea

**Headers:**
- `Authorization: Bearer <token>`

**Respuesta exitosa (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "Mi tarea",
  "description": "Descripción de la tarea",
  "status": "pending",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

---

### 3. Crear una nueva tarea

```http
POST /tasks
```

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: application/json`

**Body:**
```json
{
  "title": "Nueva tarea",
  "description": "Descripción de la tarea",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

**Campos del body:**
- `title` (string, required): Título de la tarea
- `description` (string, optional): Descripción detallada
- `priority` (string, required): Prioridad - valores: "low", "medium", "high"
- `dueDate` (string ISO 8601, optional): Fecha de vencimiento

**Respuesta exitosa (201 Created):**
```json
{
  "_id": "uuid-nuevo",
  "title": "Nueva tarea",
  "description": "Descripción de la tarea",
  "status": "pending",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

### 4. Actualizar una tarea (Actualización parcial)

```http
PATCH /tasks/:id
```

**Parámetros de URL:**
- `id` (string, required): ID de la tarea

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: application/json`

**Body (todos los campos son opcionales):**
```json
{
  "title": "Título actualizado",
  "description": "Descripción actualizada",
  "priority": "low",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

**Respuesta exitosa (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "Título actualizado",
  "description": "Descripción actualizada",
  "status": "pending",
  "priority": "low",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:35:00Z"
}
```

**Nota importante sobre PATCH vs PUT:**
- Se utiliza **PATCH** porque solo se actualizan los campos enviados en el body
- **PUT** se usaría si se requiriera enviar el objeto completo para reemplazarlo
- PATCH es más eficiente y flexible para actualizaciones parciales
- Sigue las convenciones RESTful estándar

---

### 5. Actualizar el estado de una tarea

```http
PATCH /tasks/:id/status
```

**Parámetros de URL:**
- `id` (string, required): ID de la tarea

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: application/json`

**Body:**
```json
{
  "status": "completed"
}
```

**Estados válidos:**
- `pending`: Pendiente
- `in-progress`: En progreso
- `completed`: Completada

**Respuesta exitosa (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "Mi tarea",
  "description": "Descripción",
  "status": "completed",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:40:00Z"
}
```

---

### 6. Marcar una tarea como completada

```http
POST /tasks/:id/mark-as-done
```

**Parámetros de URL:**
- `id` (string, required): ID de la tarea

**Headers:**
- `Authorization: Bearer <token>`

**Body:** No requiere body

**Respuesta exitosa (200 OK):**
```json
{
  "_id": "uuid-123",
  "title": "Mi tarea",
  "description": "Descripción",
  "status": "completed",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:45:00Z"
}
```

**Nota:** Este endpoint es un atajo conveniente para cambiar el estado a "completed" sin necesidad de enviar un body.

---

### 7. Eliminar una tarea

```http
DELETE /tasks/:id
```

**Parámetros de URL:**
- `id` (string, required): ID de la tarea

**Headers:**
- `Authorization: Bearer <token>`

**Respuesta exitosa (204 No Content):**
Sin contenido en el body.

---

## Códigos de Estado HTTP

La API utiliza los siguientes códigos de estado:

- **200 OK**: Solicitud exitosa
- **201 Created**: Recurso creado exitosamente
- **204 No Content**: Solicitud exitosa sin contenido en la respuesta
- **400 Bad Request**: Datos de entrada inválidos
- **401 Unauthorized**: Token de autenticación inválido o ausente
- **404 Not Found**: Recurso no encontrado
- **500 Internal Server Error**: Error del servidor

## Manejo de Errores

Todas las respuestas de error incluyen un objeto JSON con información detallada:

```json
{
  "error": "Mensaje de error",
  "message": "Descripción detallada del error",
  "statusCode": 400
}
```

## Normalización de Datos

El frontend utiliza un mapper (`lib/mappers/task.mapper.ts`) que realiza las siguientes transformaciones:

1. **Convierte `_id` a `id`**: El backend usa `_id` (convención de MongoDB), pero el frontend usa `id`
2. **Valida la estructura**: Asegura que todos los campos requeridos estén presentes
3. **Maneja valores por defecto**: Proporciona valores por defecto para campos opcionales

### Ejemplo de normalización:

**Respuesta del backend:**
```json
{
  "_id": "uuid-123",
  "title": "Tarea",
  "status": "pending"
}
```

**Después de la normalización:**
```json
{
  "id": "uuid-123",
  "_id": "uuid-123",
  "title": "Tarea",
  "status": "pending"
}
```

## Implementación en el Cliente

El servicio de tareas (`lib/services/task.service.ts`) encapsula todas las llamadas a la API:

```typescript
import { TaskService } from '@/lib/services/task.service';

// Obtener todas las tareas
const tasks = await TaskService.getTasks();

// Crear una tarea
const newTask = await TaskService.createTask({
  title: "Nueva tarea",
  description: "Descripción",
  priority: "high"
});

// Actualizar una tarea (PATCH)
const updatedTask = await TaskService.updateTask(taskId, {
  title: "Título actualizado"
});

// Marcar como completada
const doneTask = await TaskService.markAsDone(taskId);

// Cambiar estado
const taskWithNewStatus = await TaskService.updateStatus(taskId, "in-progress");

// Eliminar tarea
await TaskService.deleteTask(taskId);
```

## Mejores Prácticas

1. **Siempre validar el ID**: Antes de realizar operaciones, verificar que el ID exista
2. **Usar PATCH para actualizaciones parciales**: Más eficiente que enviar el objeto completo
3. **Manejo de errores**: Siempre envolver las llamadas en try-catch
4. **Logging**: El servicio incluye logging detallado para debugging
5. **Normalización**: Confiar en el mapper para manejar diferencias entre backend y frontend

## Seguridad

- Todos los endpoints requieren autenticación JWT
- Los tokens expiran después de un tiempo determinado
- El token se renueva automáticamente mediante el contexto de autenticación
- Nunca exponer el token en logs o URLs
