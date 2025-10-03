import { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { formatISO, parseISO } from 'date-fns';
import { DEFAULT_CATEGORIES } from '../constants/categories.js';

const priorities = [
  { label: 'Low', value: 'low' },
  { label: 'Medium', value: 'medium' },
  { label: 'High', value: 'high' }
];

const emptyState = {
  title: '',
  description: '',
  category: import.meta.env.VITE_DEFAULT_CATEGORY || DEFAULT_CATEGORIES[0],
  priority: 'medium',
  dueDate: ''
};

const TaskForm = ({ onSubmit, categories = DEFAULT_CATEGORIES, initialTask, onCancel }) => {
  const [values, setValues] = useState(emptyState);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialTask) {
      setValues({
        title: initialTask.title || '',
        description: initialTask.description || '',
        category: initialTask.category || emptyState.category,
        priority: initialTask.priority || 'medium',
        dueDate: initialTask.dueDate ? formatISO(new Date(initialTask.dueDate), { representation: 'date' }) : ''
      });
    } else {
      setValues(emptyState);
    }
  }, [initialTask]);

  const availableCategories = useMemo(() => {
    const merged = new Set([
      import.meta.env.VITE_DEFAULT_CATEGORY || DEFAULT_CATEGORIES[0],
      ...DEFAULT_CATEGORIES,
      ...(categories || [])
    ]);
    return Array.from(merged);
  }, [categories]);

  const handleChange = (eventOrValue, field) => {
    if (typeof eventOrValue === 'object' && eventOrValue?.target) {
      const { name, value } = eventOrValue.target;
      setValues((prev) => ({ ...prev, [name]: value }));
    } else {
      setValues((prev) => ({ ...prev, [field]: eventOrValue }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(null);

    if (!values.title.trim()) {
      setError('Title is required');
      return;
    }

    const payload = {
      ...values,
      dueDate: values.dueDate ? formatISO(new Date(values.dueDate)) : null
    };

    onSubmit(payload)
      .then(() => {
        if (!initialTask) {
          setValues(emptyState);
        }
      })
      .catch(() => setError('Something went wrong. Please try again.'));
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Typography variant="h6">{initialTask ? 'Edit task' : 'Create a new task'}</Typography>
        <TextField
          label="Title"
          name="title"
          value={values.title}
          onChange={handleChange}
          required
        />
        <TextField
          label="Description"
          name="description"
          value={values.description}
          onChange={handleChange}
          multiline
          rows={3}
        />
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              label="Category"
              name="category"
              value={values.category}
              onChange={handleChange}
              fullWidth
            >
              {availableCategories.map((category) => (
                <MenuItem value={category} key={category}>
                  {category}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              label="Priority"
              name="priority"
              value={values.priority}
              onChange={handleChange}
              fullWidth
            >
              {priorities.map((priority) => (
                <MenuItem value={priority.value} key={priority.value}>
                  {priority.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DesktopDatePicker
            label="Due date"
            value={values.dueDate ? parseISO(values.dueDate) : null}
            onChange={(value) => handleChange(value ? value.toISOString().slice(0, 10) : '', 'dueDate')}
            slotProps={{ textField: { fullWidth: true } }}
          />
        </LocalizationProvider>
        {error && (
          <Typography color="error" variant="body2">
            {error}
          </Typography>
        )}
        <Stack direction="row" spacing={1} justifyContent="flex-end">
          {initialTask && (
            <Button variant="outlined" onClick={onCancel} color="inherit">
              Cancel
            </Button>
          )}
          <Button variant="contained" type="submit">
            {initialTask ? 'Save changes' : 'Add task'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

TaskForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  categories: PropTypes.arrayOf(PropTypes.string),
  initialTask: PropTypes.shape({
    _id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    category: PropTypes.string,
    priority: PropTypes.string,
    dueDate: PropTypes.string
  }),
  onCancel: PropTypes.func
};

export default TaskForm;
