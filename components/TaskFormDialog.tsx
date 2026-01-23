'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import type { CreateTaskDTO } from '@/types';

interface TaskFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTaskDTO) => Promise<void>;
  initialData?: CreateTaskDTO;
  title: string;
}

export function TaskFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
  title,
}: TaskFormDialogProps) {
  const [formData, setFormData] = useState<CreateTaskDTO>({
    title: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ Actualizar el formulario cuando cambie initialData o cuando se abra el modal
  useEffect(() => {
    if (open) {
      if (initialData) {
        // Si hay datos iniciales (modo edición), cargarlos en el formulario
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
        });
      } else {
        // Si no hay datos iniciales (modo creación), limpiar el formulario
        setFormData({
          title: '',
          description: '',
        });
      }
      // Limpiar cualquier error previo al abrir el modal
      setError(null);
    }
  }, [open, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
      // Los datos se limpiarán automáticamente cuando se abra el modal la próxima vez
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              fullWidth
              autoFocus
              placeholder="Enter task title"
            />
            <TextField
              label="Description"
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              multiline
              rows={4}
              fullWidth
              placeholder="Enter task description (optional)"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={loading}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
