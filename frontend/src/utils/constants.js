// API Configuration — uses env var in production, '/api' in dev (Vite proxy)
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Task Status Values
export const TASK_STATUS = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed'
};

export const STATUS_OPTIONS = [
  { value: '', label: 'All Tasks' },
  { value: 'Pending', label: 'Pending' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed', label: 'Completed' }
];

// Sort Options
export const SORT_OPTIONS = [
  { value: 'desc', label: 'Newest First' },
  { value: 'asc', label: 'Oldest First' }
];

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

// Status Color Mapping
export const STATUS_COLORS = {
  'Pending': {
    bg: 'bg-warning-400/15',
    text: 'text-warning-600',
    darkText: 'dark:text-warning-400',
    dot: 'bg-warning-500',
    border: 'border-warning-400/30',
  },
  'In Progress': {
    bg: 'bg-primary-400/15',
    text: 'text-primary-600',
    darkText: 'dark:text-primary-400',
    dot: 'bg-primary-500',
    border: 'border-primary-400/30',
  },
  'Completed': {
    bg: 'bg-success-400/15',
    text: 'text-success-600',
    darkText: 'dark:text-success-400',
    dot: 'bg-success-500',
    border: 'border-success-400/30',
  }
};

// Validation Rules
export const VALIDATION = {
  TITLE_MIN: 3,
  TITLE_MAX: 100,
  DESCRIPTION_MIN: 20,
  PASSWORD_MIN: 6,
  NAME_MIN: 2,
  NAME_MAX: 50
};
