import PropTypes from 'prop-types';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { format } from 'date-fns';

const priorityColor = {
  low: 'default',
  medium: 'primary',
  high: 'error'
};

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const dueDate = task.dueDate ? format(new Date(task.dueDate), 'MMM d, yyyy') : null;

  return (
    <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', position: 'relative' }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <Stack spacing={1} flex={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton color={task.completed ? 'success' : 'default'} onClick={onToggleComplete}>
                {task.completed ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
              </IconButton>
              <Typography
                variant="h6"
                sx={{ textDecoration: task.completed ? 'line-through' : 'none', transition: 'all 0.2s ease' }}
              >
                {task.title}
              </Typography>
            </Stack>
            {task.description && (
              <Typography variant="body2" color="text.secondary">
                {task.description}
              </Typography>
            )}
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip label={task.category} color="secondary" size="small" />
              <Chip label={`Priority: ${task.priority}`} color={priorityColor[task.priority]} size="small" />
              {dueDate && <Chip label={`Due ${dueDate}`} size="small" />}
            </Stack>
          </Stack>
        </Stack>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Tooltip title="Edit">
          <IconButton onClick={onEdit}>
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton color="error" onClick={onDelete}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
      {task.completed && (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: 'success.main',
            opacity: 0.05,
            borderRadius: 2,
            pointerEvents: 'none'
          }}
        />
      )}
    </Card>
  );
};

TaskCard.propTypes = {
  task: PropTypes.shape({
    _id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    category: PropTypes.string,
    priority: PropTypes.oneOf(['low', 'medium', 'high']),
    dueDate: PropTypes.string,
    completed: PropTypes.bool
  }).isRequired,
  onToggleComplete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

export default TaskCard;
