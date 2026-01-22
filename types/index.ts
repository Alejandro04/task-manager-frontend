/**
 * Task Status Enum
 * Represents the possible states of a task
 */
export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  ARCHIVED = 'ARCHIVED',
}

/**
 * Task Interface
 * Represents a task in the system
 */
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Create Task DTO
 */
export interface CreateTaskDTO {
  title: string;
  description?: string;
}

/**
 * Update Task DTO
 */
export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

/**
 * User Interface
 */
export interface User {
  id: string;
  email: string;
  username: string;
}

/**
 * Auth Response
 */
export interface AuthResponse {
  accessToken: string;
  idToken: string;
  refreshToken: string;
  user: User;
}

/**
 * Login Credentials
 */
export interface LoginCredentials {
  username: string;
  password: string;
}

/**
 * Register Credentials
 */
export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}
