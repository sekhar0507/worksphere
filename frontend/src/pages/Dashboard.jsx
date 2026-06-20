import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineRefresh,
  HiOutlineCheckCircle,
  HiOutlinePlusCircle,
} from 'react-icons/hi';
import useTasks from '../hooks/useTasks';
import useToast from '../hooks/useToast';
import StatisticsCard from '../components/StatisticsCard';
import TaskTable from '../components/TaskTable';
import TaskCard from '../components/TaskCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';
import ConfirmModal from '../components/ConfirmModal';

const Dashboard = () => {
  const navigate = useNavigate();
  const { tasks, stats, pagination, loading, fetchTasks, fetchStats, updateTask, deleteTask } =
    useTasks();
  const { toast, showToast, hideToast } = useToast();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('desc');
  const [page, setPage] = useState(1);

  // Confirm delete modal state
  const [confirmDelete, setConfirmDelete] = useState({ open: false, taskId: null });

  const loadTasks = useCallback(() => {
    const params = { page, limit: 10, sort };
    if (status) params.status = status;
    if (search) params.search = search;
    fetchTasks(params);
  }, [page, sort, status, search, fetchTasks]);

  useEffect(() => {
    loadTasks();
    fetchStats();
  }, [loadTasks, fetchStats]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handleSortChange = (value) => {
    setSort(value);
    setPage(1);
  };

  const handleEdit = (id) => {
    navigate(`/tasks/edit/${id}`);
  };

  const handleComplete = async (id) => {
    try {
      await updateTask(id, { status: 'Completed' });
      showToast('Task marked as completed!');
      loadTasks();
      fetchStats();
    } catch {
      showToast('Failed to complete task', 'error');
    }
  };

  // Open confirm modal instead of window.confirm
  const handleDeleteRequest = (id) => {
    setConfirmDelete({ open: true, taskId: id });
  };

  const handleDeleteConfirm = async () => {
    const id = confirmDelete.taskId;
    setConfirmDelete({ open: false, taskId: null });
    try {
      await deleteTask(id);
      showToast('Task deleted successfully');
      loadTasks();
      fetchStats();
    } catch {
      showToast('Failed to delete task', 'error');
    }
  };

  const handleDeleteCancel = () => {
    setConfirmDelete({ open: false, taskId: null });
  };

  const statCards = [
    { title: 'Total Tasks', value: stats.total, icon: HiOutlineClipboardList, color: 'blue' },
    { title: 'Pending', value: stats.pending, icon: HiOutlineClock, color: 'amber' },
    { title: 'In Progress', value: stats.inProgress, icon: HiOutlineRefresh, color: 'indigo' },
    { title: 'Completed', value: stats.completed, icon: HiOutlineCheckCircle, color: 'emerald' },
  ];

  const isFiltering = !!(search || status);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toast */}
      <Toast toast={toast} onClose={hideToast} />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={confirmDelete.open}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Manage and track your tasks
          </p>
        </div>
        <button
          id="add-task-btn"
          onClick={() => navigate('/tasks/new')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 dark:focus:ring-offset-surface-950 transition-all duration-200"
        >
          <HiOutlinePlusCircle className="w-5 h-5" />
          Add Task
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, index) => (
          <StatisticsCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
            delay={index * 100}
          />
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="w-full md:w-72">
          <SearchBar value={search} onChange={handleSearch} />
        </div>
        <FilterBar
          status={status}
          sort={sort}
          onStatusChange={handleStatusChange}
          onSortChange={handleSortChange}
        />
      </div>

      {/* Task List */}
      {loading ? (
        <Loader text="Loading tasks..." />
      ) : tasks.length === 0 ? (
        <EmptyState
          title={isFiltering ? 'No matching tasks' : 'No Tasks Found'}
          message={
            isFiltering
              ? 'Try adjusting your search or filter criteria.'
              : 'Get started by creating your first task.'
          }
          showClearFilters={isFiltering}
          onClearFilters={() => {
            setSearch('');
            setStatus('');
            setPage(1);
          }}
        />
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <TaskTable
              tasks={tasks}
              onEdit={handleEdit}
              onDelete={handleDeleteRequest}
              onComplete={handleComplete}
            />
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden grid grid-cols-1 gap-4">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDeleteRequest}
                onComplete={handleComplete}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.pages}
            onPageChange={setPage}
          />

          {/* Results count */}
          <p className="text-center text-xs text-surface-400 dark:text-surface-500">
            Showing {tasks.length} of {pagination.total} tasks
          </p>
        </>
      )}
    </div>
  );
};

export default Dashboard;
