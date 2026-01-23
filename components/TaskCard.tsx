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
  Button,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
  PlayArrow as PlayArrowIcon,
  Archive as ArchiveIcon,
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
  onStatusChange,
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
  const canEdit = task.status !== 'DONE' || isOwner;

  // Determinar qué acciones de estado están disponibles
  const getStatusActions = () => {
    const actions = [];

    switch (task.status) {
      case 'PENDING':
        // De PENDING solo puede ir a IN_PROGRESS
        actions.push({
          label: 'Start Task',
          icon: <PlayArrowIcon />,
          color: 'primary' as const,
          nextStatus: 'IN_PROGRESS' as TaskStatus,
          tooltip: 'Start working on this task',
        });
        break;

      case 'IN_PROGRESS':
        // De IN_PROGRESS puede ir a DONE (solo el owner)
        if (isOwner) {
          actions.push({
            label: 'Mark as Done',
            icon: <CheckCircleIcon />,
            color: 'success' as const,
            nextStatus: 'DONE' as TaskStatus,
            tooltip: 'Mark this task as completed',
            useLegacyAction: true, // Usar el endpoint /mark-as-done
          });
        }
        break;

      case 'DONE':
        // De DONE puede ir a ARCHIVED
        actions.push({
          label: 'Archive',
          icon: <ArchiveIcon />,
          color: 'warning' as const,
          nextStatus: 'ARCHIVED' as TaskStatus,
          tooltip: 'Archive this task',
        });
        break;

      case 'ARCHIVED':
        // ARCHIVED es estado final
        break;
    }

    return actions;
  };

  const statusActions = getStatusActions();

  const handleStatusAction = (action: any) => {
    if (action.useLegacyAction) {
      // Usar el endpoint específico mark-as-done
      onMarkDone(task.id);
    } else {
      // Usar el endpoint genérico de cambio de estado
      onStatusChange(task.id, action.nextStatus);
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="h6" component="h2">
            {task.title}
          </Typography>
          <Chip
            label={task.status.replace('_', ' ')}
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
      
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        {/* Botones de transición de estado */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {statusActions.map((action, index) => (
            <Tooltip key={index} title={action.tooltip}>
              <Button
                variant="contained"
                color={action.color}
                size="small"
                startIcon={action.icon}
                onClick={() => handleStatusAction(action)}
              >
                {action.label}
              </Button>
            </Tooltip>
          ))}
        </Box>

        {/* Botones de edición y eliminación */}
        <Box>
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
        </Box>
      </CardActions>
    </Card>
  );
}
