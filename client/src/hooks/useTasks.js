import { useCallback, useEffect, useMemo, useState } from 'react';
import { formatISO } from 'date-fns';
import {
  createTask as createTaskRequest,
  deleteTask as deleteTaskRequest,
  fetchTasks,
  updateTask as updateTaskRequest
} from '../services/taskService.js';

const LOCAL_STORAGE_KEY = 'taskflow-cache-v1';

const readCache = () => {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    console.warn('Failed to read cache', error);
    return null;
  }
};

const writeCache = (tasks) => {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn('Failed to update cache', error);
  }
};

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setTasks(cached);
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchTasks(categoryFilter);
        setTasks(data);
        writeCache(data);
      } catch (err) {
        console.error('Failed to fetch tasks', err);
        setError('Unable to sync with the server. Showing cached tasks.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [categoryFilter]);

  const tasksByCategory = useMemo(() => {
    if (categoryFilter === 'all') return tasks;
    return tasks.filter((task) => task.category === categoryFilter);
  }, [tasks, categoryFilter]);

  const mergeAndCache = useCallback((updater) => {
    setTasks((prev) => {
      const next = updater(prev);
      writeCache(next);
      return next;
    });
  }, []);

  const addTask = useCallback(async (payload) => {
    const uniqueId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    const tempId = `temp-${uniqueId}`;
    const newTask = {
      ...payload,
      _id: tempId,
      completed: false,
      createdAt: formatISO(new Date()),
      updatedAt: formatISO(new Date())
    };

    mergeAndCache((prev) => [newTask, ...prev]);

    try {
      const created = await createTaskRequest(payload);
      mergeAndCache((prev) => {
        const withoutTemp = prev.filter((task) => task._id !== tempId);
        return [created, ...withoutTemp];
      });
    } catch (err) {
      console.error('Failed to create task', err);
      setError('Unable to save task. Please try again.');
      mergeAndCache((prev) => prev.filter((task) => task._id !== tempId));
      throw err;
    }
  }, [mergeAndCache]);

  const editTask = useCallback(
    async (id, updates) => {
      let rollback;
      mergeAndCache((prev) => {
        const next = prev.map((task) => {
          if (task._id === id) {
            const updated = { ...task, ...updates, updatedAt: formatISO(new Date()) };
            rollback = task;
            return updated;
          }
          return task;
        });
        return next;
      });

      try {
        const saved = await updateTaskRequest(id, updates);
        mergeAndCache((prev) => prev.map((task) => (task._id === id ? saved : task)));
      } catch (err) {
        console.error('Failed to update task', err);
        setError('Unable to update task. Restoring previous value.');
        mergeAndCache((prev) => prev.map((task) => (task._id === id ? rollback : task)));
        throw err;
      }
    },
    [mergeAndCache]
  );

  const toggleComplete = useCallback(
    (id) => {
      const task = tasks.find((item) => item._id === id);
      if (!task) return;
      return editTask(id, { completed: !task.completed });
    },
    [tasks, editTask]
  );

  const removeTask = useCallback(
    async (id) => {
      let removed;
      mergeAndCache((prev) => {
        const next = prev.filter((task) => {
          if (task._id === id) {
            removed = task;
            return false;
          }
          return true;
        });
        return next;
      });

      try {
        await deleteTaskRequest(id);
      } catch (err) {
        console.error('Failed to delete task', err);
        setError('Unable to delete task. Restoring previous value.');
        mergeAndCache((prev) => [removed, ...prev]);
        throw err;
      }
    },
    [mergeAndCache]
  );

  return {
    tasks: tasksByCategory,
    rawTasks: tasks,
    loading,
    error,
    categoryFilter,
    setCategoryFilter,
    addTask,
    editTask,
    removeTask,
    toggleComplete,
    clearError: () => setError(null)
  };
};
