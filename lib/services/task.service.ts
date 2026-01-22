import { apiClient } from './api-client';
import type { Task, CreateTaskDTO, UpdateTaskDTO, TaskStatus } from '@/types';

export class TaskService {
  private static readonly BASE_PATH = '/tasks';

  static async getTasks(): Promise<Task[]> {
    const response = await apiClient.get<Task[]>(this.BASE_PATH);
    return response.data;
  }

  static async getTask(id: string): Promise<Task> {
    const response = await apiClient.get<Task>(`${this.BASE_PATH}/${id}`);
    return response.data;
  }

  static async createTask(data: CreateTaskDTO): Promise<Task> {
    const response = await apiClient.post<Task>(this.BASE_PATH, data);
    return response.data;
  }

  static async updateTask(id: string, data: UpdateTaskDTO): Promise<Task> {
    const response = await apiClient.put<Task>(`${this.BASE_PATH}/${id}`, data);
    return response.data;
  }

  static async deleteTask(id: string): Promise<void> {
    await apiClient.delete(`${this.BASE_PATH}/${id}`);
  }

  static async markAsDone(id: string): Promise<Task> {
    const response = await apiClient.post<Task>(`${this.BASE_PATH}/${id}/mark-done`);
    return response.data;
  }

  static async updateStatus(id: string, status: TaskStatus): Promise<Task> {
    const response = await apiClient.patch<Task>(`${this.BASE_PATH}/${id}/status`, { status });
    return response.data;
  }
}
