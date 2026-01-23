import { apiClient } from './api-client';
import type { Task, CreateTaskDTO, UpdateTaskDTO, TaskStatus } from '@/types';
import { normalizeTask, normalizeTasks } from '@/lib/mappers/task.mapper';

export class TaskService {
  private static readonly BASE_PATH = '/tasks';

  static async getTasks(): Promise<Task[]> {
    console.log('TaskService.getTasks: Fetching tasks...');
    const response = await apiClient.get<any[]>(this.BASE_PATH);
    console.log('TaskService.getTasks: Raw response:', response.data);
    
    // ✅ Normalizar tareas (convertir _id a id)
    const normalizedTasks = normalizeTasks(response.data);
    console.log('TaskService.getTasks: Normalized tasks:', normalizedTasks);
    
    return normalizedTasks;
  }

  static async getTask(id: string): Promise<Task> {
    if (!id) {
      throw new Error('Task ID is required');
    }
    console.log('TaskService.getTask: Fetching task', id);
    const response = await apiClient.get<any>(`${this.BASE_PATH}/${id}`);
    
    // ✅ Normalizar tarea
    const normalizedTask = normalizeTask(response.data);
    if (!normalizedTask) {
      throw new Error('Failed to normalize task from backend');
    }
    
    return normalizedTask;
  }

  static async createTask(data: CreateTaskDTO): Promise<Task> {
    console.log('TaskService.createTask: Creating task with data:', data);
    const response = await apiClient.post<any>(this.BASE_PATH, data);
    console.log('TaskService.createTask: Raw response:', response.data);
    
    // ✅ Normalizar tarea creada
    const normalizedTask = normalizeTask(response.data);
    if (!normalizedTask) {
      console.error('TaskService.createTask: Failed to normalize task:', response.data);
      throw new Error('Server did not return a valid task');
    }
    
    console.log('TaskService.createTask: Normalized task:', normalizedTask);
    return normalizedTask;
  }

  static async updateTask(id: string, data: UpdateTaskDTO): Promise<Task> {
    if (!id) {
      throw new Error('Task ID is required');
    }
    console.log('TaskService.updateTask: Updating task', id, 'with data:', data);
    const response = await apiClient.patch<any>(`${this.BASE_PATH}/${id}`, data);
    console.log('TaskService.updateTask: Raw response:', response.data);
    
    // ✅ Normalizar tarea actualizada
    const normalizedTask = normalizeTask(response.data);
    if (!normalizedTask) {
      throw new Error('Failed to normalize updated task');
    }
    
    return normalizedTask;
  }

  static async deleteTask(id: string): Promise<void> {
    if (!id) {
      throw new Error('Task ID is required');
    }
    console.log('TaskService.deleteTask: Deleting task', id);
    await apiClient.delete(`${this.BASE_PATH}/${id}`);
    console.log('TaskService.deleteTask: Task deleted successfully');
  }

  /**
   * @deprecated Use updateStatus(id, TaskStatus.DONE) instead
   * This method is kept for backwards compatibility but will be removed in a future version.
   * 
   * @example
   * // ❌ Old way (deprecated)
   * await TaskService.markAsDone(taskId);
   * 
   * // ✅ New way (recommended)
   * await TaskService.updateStatus(taskId, TaskStatus.DONE);
   */
  static async markAsDone(id: string): Promise<Task> {
    if (!id) {
      throw new Error('Task ID is required');
    }
    console.warn(
      'TaskService.markAsDone is deprecated. Use updateStatus(id, TaskStatus.DONE) instead.'
    );
    
    // Delegamos al método unificado
    return this.updateStatus(id, 'DONE' as TaskStatus);
  }

  static async updateStatus(id: string, status: TaskStatus): Promise<Task> {
    if (!id) {
      throw new Error('Task ID is required');
    }
    console.log('TaskService.updateStatus: Updating status for task', id, 'to', status);
    const response = await apiClient.patch<any>(`${this.BASE_PATH}/${id}/status`, { status });
    console.log('TaskService.updateStatus: Raw response:', response.data);
    
    // ✅ Normalizar tarea con estado actualizado
    const normalizedTask = normalizeTask(response.data);
    if (!normalizedTask) {
      throw new Error('Failed to normalize task after status update');
    }
    
    return normalizedTask;
  }
}
