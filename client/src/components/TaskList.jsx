import PropTypes from 'prop-types';
import Grid from '@mui/material/Unstable_Grid2';
import { Alert, Box, Skeleton, Stack } from '@mui/material';
import TaskCard from './TaskCard.jsx';

const TaskList = ({ tasks, loading, onEdit, onDelete, onToggleComplete }) => {
  if (loading) {
    return (
      <Stack spacing={2} sx={{ mt: 2 }}>
        {[...Array(3)].map((_, index) => (
          <Skeleton key={index} variant="rounded" height={120} />
        ))}
      </Stack>
    );
  }

  if (!tasks.length) {
    return (
      <Alert severity="info" sx={{ mt: 2 }}>
        Nothing here yet. Start by adding your first task!
      </Alert>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        {tasks.map((task) => (
          <Grid xs={12} sm={6} lg={4} key={task._id}>
            <TaskCard
              task={task}
              onEdit={() => onEdit(task)}
              onDelete={() => onDelete(task)}
              onToggleComplete={() => onToggleComplete(task)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(PropTypes.object).isRequired,
  loading: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleComplete: PropTypes.func.isRequired
};

export default TaskList;
