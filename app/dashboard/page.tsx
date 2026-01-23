'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Box,
  Typography,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  Fab,
} from '@mui/material';
import {
  Add as AddIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { TaskCard } from '@/components/TaskCard';
import { TaskFormDialog } from '@/components/TaskFormDialog';
import { useAuth } from '@/contexts/AuthContext';
import { TaskService } from '@/lib/services/task.service';
import type { Task, CreateTaskDTO, TaskStatus, UpdateTaskDTO } from '@/types';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentTab, setCurrentTab] = useState<TaskStatus | 'ALL'>('ALL');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // ✅ El servicio ya normaliza las tareas (_id -> id)
      const data = await TaskService.getTasks();
      console.log('Dashboard: Loaded and normalized tasks:', data);
      
      setTasks(data);
    } catch (err: any) {
      console.error('Dashboard: Error loading tasks:', err);
      setError(err.response?.data?.message || err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (data: CreateTaskDTO) => {
    try {
      console.log('Dashboard: Creating task:', data);
      const newTask = await TaskService.createTask(data);
      console.log('Dashboard: Task created:', newTask);
      
      setOpenDialog(false);
      await loadTasks();
    } catch (err: any) {
      console.error('Dashboard: Error creating task:', err);
      alert(err.response?.data?.message || err.message || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (data: CreateTaskDTO) => {
    if (!editingTask?.id) {
      console.error('Dashboard: Cannot update task - no editing task or ID');
      alert('Error: Task ID is missing');
      return;
    }

    try {
      console.log('Dashboard: Updating task:', editingTask.id, data);
      const updatedTask = await TaskService.updateTask(editingTask.id, data as UpdateTaskDTO);
      console.log('Dashboard: Task updated:', updatedTask);
      
      setEditingTask(null);
      setOpenDialog(false);
      await loadTasks();
    } catch (err: any) {
      console.error('Dashboard: Error updating task:', err);
      alert(err.response?.data?.message || err.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!taskId) {
      console.error('Dashboard: Cannot delete task - no ID provided');
      alert('Error: Task ID is missing');
      return;
    }

    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
      console.log('Dashboard: Deleting task:', taskId);
      await TaskService.deleteTask(taskId);
      await loadTasks();
    } catch (err: any) {
      console.error('Dashboard: Error deleting task:', err);
      alert(err.response?.data?.message || err.message || 'Failed to delete task');
    }
  };

  const handleMarkDone = async (taskId: string) => {
    if (!taskId) {
      console.error('Dashboard: Cannot mark task as done - no ID provided');
      alert('Error: Task ID is missing');
      return;
    }

    try {
      console.log('Dashboard: Marking task as done:', taskId);
      await TaskService.markAsDone(taskId);
      await loadTasks();
    } catch (err: any) {
      console.error('Dashboard: Error marking task as done:', err);
      alert(err.response?.data?.message || err.message || 'Failed to mark task as done');
    }
  };

  const handleStatusChange = async (taskId: string, status: TaskStatus) => {
    if (!taskId) {
      console.error('Dashboard: Cannot update status - no ID provided');
      alert('Error: Task ID is missing');
      return;
    }

    try {
      console.log('Dashboard: Updating task status:', taskId, status);
      await TaskService.updateStatus(taskId, status);
      await loadTasks();
    } catch (err: any) {
      console.error('Dashboard: Error updating task status:', err);
      alert(err.response?.data?.message || err.message || 'Failed to update task status');
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleEditTask = (task: Task) => {
    if (!task?.id) {
      console.error('Dashboard: Cannot edit task - no ID');
      alert('Error: Task ID is missing');
      return;
    }
    console.log('Dashboard: Editing task:', task);
    setEditingTask(task);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingTask(null);
  };

  const filteredTasks = currentTab === 'ALL'
    ? tasks
    : tasks.filter((task) => task.status === currentTab);

  return (
    <ProtectedRoute>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Task Manager
            </Typography>
            <Typography variant="body2" sx={{ mr: 2 }}>
              {user?.username}
            </Typography>
            <IconButton color="inherit" onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <Box sx={{ mb: 3 }}>
            <Tabs
              value={currentTab}
              onChange={(_, value) => setCurrentTab(value)}
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab label="All" value="ALL" />
              <Tab label="Pending" value="PENDING" />
              <Tab label="In Progress" value="IN_PROGRESS" />
              <Tab label="Done" value="DONE" />
              <Tab label="Archived" value="ARCHIVED" />
            </Tabs>
          </Box>

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <CircularProgress />
            </Box>
          ) : filteredTasks.length === 0 ? (
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Typography variant="body1" color="text.secondary">
                No tasks found. Create your first task!
              </Typography>
            </Box>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                currentUserId={user?.id || ''}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onMarkDone={handleMarkDone}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </Container>

        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => setOpenDialog(true)}
        >
          <AddIcon />
        </Fab>

        <TaskFormDialog
          open={openDialog}
          onClose={handleCloseDialog}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          initialData={editingTask ? { title: editingTask.title, description: editingTask.description } : undefined}
          title={editingTask ? 'Edit Task' : 'Create Task'}
        />
      </Box>
    </ProtectedRoute>
  );
}
