import { useState, useCallback } from 'react';
import taskService from '../services/taskService';

/**
 * Custom hook for task operations with loading and error state management.
 */
const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getTasks(params);
      setTasks(data.tasks);
      setPagination({
        page: data.page,
        pages: data.pages,
        total: data.total,
        limit: data.limit
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const data = await taskService.getStats();
      setStats(data.stats);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.createTask(taskData);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTask = useCallback(async (id, taskData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.updateTask(id, taskData);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update task';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await taskService.deleteTask(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete task';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    tasks,
    stats,
    pagination,
    loading,
    error,
    fetchTasks,
    fetchStats,
    createTask,
    updateTask,
    deleteTask,
    setError
  };
};

export default useTasks;
