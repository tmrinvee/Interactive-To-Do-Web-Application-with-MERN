import { useEffect, useMemo, useState } from 'react';
import {
  AppBar,
  Box,
  Container,
  IconButton,
  Paper,
  Snackbar,
  Tab,
  Tabs,
  Toolbar,
  Typography
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { DEFAULT_CATEGORIES } from './constants/categories.js';
import { useTasks } from './hooks/useTasks.js';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

const App = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const {
    tasks,
    rawTasks,
    loading,
    error,
    categoryFilter,
    setCategoryFilter,
    addTask,
    editTask,
    removeTask,
    toggleComplete,
    clearError
  } = useTasks();

  const [editingTask, setEditingTask] = useState(null);
  const [showCreate, setShowCreate] = useState(!isSmallScreen);

  useEffect(() => {
    if (!isSmallScreen) {
      setShowCreate(true);
    }
  }, [isSmallScreen]);

  const categories = useMemo(() => {
    const userCategories = rawTasks.map((task) => task.category).filter(Boolean);
    return Array.from(new Set([...DEFAULT_CATEGORIES, ...userCategories])).sort();
  }, [rawTasks]);

  const handleCreate = (payload) => addTask(payload);

  const handleEdit = (payload) => {
    if (!editingTask) return Promise.resolve();
    return editTask(editingTask._id, payload).then(() => setEditingTask(null));
  };

  const handleDelete = (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"? This cannot be undone.`);
    if (!confirmed) return;
    removeTask(task._id);
  };

  const handleToggleComplete = (task) => toggleComplete(task._id);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" elevation={0} color="transparent" sx={{ backdropFilter: 'blur(12px)' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            TaskFlow
          </Typography>
          {isSmallScreen && (
            <IconButton color="primary" onClick={() => setShowCreate((prev) => !prev)}>
              {showCreate ? <CloseIcon /> : <AddIcon />}
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
          {(!isSmallScreen || showCreate) && (
            <TaskForm
              onSubmit={editingTask ? handleEdit : handleCreate}
              categories={categories}
              initialTask={editingTask}
              onCancel={() => setEditingTask(null)}
            />
          )}
        </Paper>

        <Paper
          elevation={0}
          sx={{ mt: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}
        >
          <Box sx={{ px: 2, py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Tabs
              value={categoryFilter}
              onChange={(_, value) => value && setCategoryFilter(value)}
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab label="All" value="all" />
              {categories.map((category) => (
                <Tab key={category} label={category} value={category} />
              ))}
            </Tabs>
          </Box>

          <Box sx={{ p: 2 }}>
            <TaskList
              tasks={tasks}
              loading={loading}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
            />
          </Box>
        </Paper>
      </Container>

      <Snackbar
        open={Boolean(error)}
        onClose={clearError}
        autoHideDuration={5000}
        message={error}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
};

export default App;
