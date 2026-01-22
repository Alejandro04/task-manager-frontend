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
      const data = await TaskService.getTasks();
      setTasks(data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (data: CreateTaskDTO) => {
    await TaskService.createTask(data);
    await loadTasks();
  };

  const handleUpdateTask = async (data: CreateTaskDTO) => {
    if (!editingTask) return;
    await TaskService.updateTask(editingTask.id, data as UpdateTaskDTO);
    await loadTasks();
    setEditingTask(null);
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await TaskService.deleteTask(taskId);
      await loadTasks();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleMarkDone = async (taskId: string) => {
    try {
      await TaskService.markAsDone(taskId);
      await loadTasks();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to mark task as done');
    }
  };

  const handleStatusChange = async (taskId: string, status: TaskStatus) => {
    try {
      await TaskService.updateStatus(taskId, status);
      await loadTasks();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update task status');
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleEditTask = (task: Task) => {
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
            <Alert severity="error" sx={{ mb: 2 }}>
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
