import api from './api';

/**
 * Task API service layer.
 * All task-related API calls go through this service.
 */
const taskService = {
  /**
   * Get tasks with optional search, filter, sort, and pagination.
   */
  getTasks: async (params = {}) => {
    const { data } = await api.get('/tasks', { params });
    return data;
  },

  /**
   * Get single task by ID.
   */
  getTaskById: async (id) => {
    const { data } = await api.get(`/tasks/${id}`);
    return data;
  },

  /**
   * Create a new task.
   */
  createTask: async (taskData) => {
    const { data } = await api.post('/tasks', taskData);
    return data;
  },

  /**
   * Update an existing task.
   */
  updateTask: async (id, taskData) => {
    const { data } = await api.put(`/tasks/${id}`, taskData);
    return data;
  },

  /**
   * Delete a task.
   */
  deleteTask: async (id) => {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  },

  /**
   * Get task statistics.
   */
  getStats: async () => {
    const { data } = await api.get('/tasks/stats');
    return data;
  }
};

export default taskService;
