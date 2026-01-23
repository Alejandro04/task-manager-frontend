'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  IconButton,
  Box,
  Tooltip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';
import type { Task, TaskStatus } from '@/types';

interface TaskCardProps {
  task: Task;
  currentUserId: string;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onMarkDone: (taskId: string) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
}

const statusColors: Record<TaskStatus, 'default' | 'primary' | 'success' | 'warning'> = {
  PENDING: 'default',
  IN_PROGRESS: 'primary',
  DONE: 'success',
  ARCHIVED: 'warning',
};

export function TaskCard({
  task,
  currentUserId,
  onEdit,
  onDelete,
  onMarkDone,
}: TaskCardProps) {
  // ✅ Con el mapper, task.id siempre existe
  // Pero mantenemos una validación defensiva mínima
  if (!task?.id) {
    console.error('TaskCard: Task without ID (this should not happen with mapper):', task);
    return (
      <Card sx={{ mb: 2, bgcolor: 'error.light' }}>
        <CardContent>
          <Typography variant="body2" color="error">
            Error: Task data is invalid. Please refresh the page.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const isOwner = task.ownerId === currentUserId;
  const canMarkDone = isOwner && task.status !== 'DONE' && task.status !== 'ARCHIVED';
  const canEdit = task.status !== 'DONE' || isOwner;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="h6" component="h2">
            {task.title}
          </Typography>
          <Chip
            label={task.status}
            color={statusColors[task.status]}
            size="small"
          />
        </Box>
        
        {task.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {task.description}
          </Typography>
        )}
        
        <Typography variant="caption" color="text.secondary">
          Created: {format(new Date(task.createdAt), 'PPp')}
        </Typography>

        {/* Debug info solo en desarrollo */}
        {process.env.NODE_ENV === 'development' && (
          <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1 }}>
            ID: {task.id}
          </Typography>
        )}
      </CardContent>
      
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        {canMarkDone && (
          <Tooltip title="Mark as Done">
            <IconButton
              onClick={() => onMarkDone(task.id)}
              color="success"
              size="small"
            >
              <CheckCircleIcon />
            </IconButton>
          </Tooltip>
        )}
        
        {canEdit && (
          <Tooltip title="Edit Task">
            <IconButton
              onClick={() => onEdit(task)}
              color="primary"
              size="small"
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
        )}
        
        <Tooltip title="Delete Task">
          <IconButton
            onClick={() => onDelete(task.id)}
            color="error"
            size="small"
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
