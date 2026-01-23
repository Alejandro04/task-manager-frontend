import type { Task } from '@/types';

/**
 * Backend Task Response (MongoDB format)
 */
interface BackendTask {
  _id: string;
  title: string;
  description?: string;
  status: string;
  ownerId: string;
  ownerEmail?: string;
  version: number;
  isMarkedAsDone: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

/**
 * Maps a backend task (with _id) to frontend task (with id)
 */
export function mapBackendTaskToFrontend(backendTask: BackendTask): Task {
  return {
    id: backendTask._id, // ✅ Mapear _id a id
    title: backendTask.title,
    description: backendTask.description,
    status: backendTask.status as any,
    ownerId: backendTask.ownerId,
    createdAt: backendTask.createdAt,
    updatedAt: backendTask.updatedAt,
  };
}

/**
 * Maps an array of backend tasks to frontend tasks
 */
export function mapBackendTasksToFrontend(backendTasks: BackendTask[]): Task[] {
  return backendTasks.map(mapBackendTaskToFrontend);
}

/**
 * Type guard to check if an object is a backend task
 */
export function isBackendTask(obj: any): obj is BackendTask {
  return obj && typeof obj === 'object' && '_id' in obj;
}

/**
 * Safely map task - handles both _id and id formats
 */
export function normalizeTask(task: any): Task | null {
  if (!task) {
    console.error('normalizeTask: task is null or undefined');
    return null;
  }

  // Si ya tiene 'id', devolver como está
  if (task.id) {
    return task as Task;
  }

  // Si tiene '_id', mapear a 'id'
  if (task._id) {
    return mapBackendTaskToFrontend(task);
  }

  console.error('normalizeTask: task has neither id nor _id', task);
  return null;
}

/**
 * Normalize an array of tasks
 */
export function normalizeTasks(tasks: any[]): Task[] {
  return tasks
    .map(normalizeTask)
    .filter((task): task is Task => task !== null);
}
