import { useNavigate } from 'react-router-dom';
import { HiOutlinePlusCircle, HiOutlineClipboardList, HiOutlineAdjustments } from 'react-icons/hi';

/**
 * Empty state component.
 *
 * @param {string}   title
 * @param {string}   message
 * @param {boolean}  showClearFilters  - When true, shows "Clear Filters" CTA instead of "Create"
 * @param {function} onClearFilters    - Callback for clearing filters
 */
const EmptyState = ({
  title = 'No Tasks Found',
  message = 'Get started by creating your first task.',
  showClearFilters = false,
  onClearFilters,
}) => {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in"
      id="empty-state"
    >
      {/* Illustration */}
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 flex items-center justify-center">
          {showClearFilters ? (
            <HiOutlineAdjustments className="w-12 h-12 text-primary-400 dark:text-primary-500" />
          ) : (
            <HiOutlineClipboardList className="w-12 h-12 text-primary-400 dark:text-primary-500" />
          )}
        </div>
        {!showClearFilters && (
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-surface-100 dark:bg-surface-800 border-2 border-white dark:border-surface-900 flex items-center justify-center">
            <span className="text-lg">✨</span>
          </div>
        )}
      </div>

      <h3 className="text-xl font-bold text-surface-800 dark:text-surface-200 mb-2">{title}</h3>
      <p className="text-sm text-surface-500 dark:text-surface-400 mb-6 max-w-sm">{message}</p>

      {showClearFilters ? (
        <button
          id="clear-filters-btn"
          onClick={onClearFilters}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-surface-200 dark:border-surface-700 text-sm font-medium text-surface-600 dark:text-surface-400 hover:bg-surface-50 dark:hover:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-surface-400 transition-colors"
        >
          <HiOutlineAdjustments className="w-5 h-5" />
          Clear Filters
        </button>
      ) : (
        <button
          id="create-first-task-btn"
          onClick={() => navigate('/tasks/new')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 dark:focus:ring-offset-surface-950 transition-all duration-200"
        >
          <HiOutlinePlusCircle className="w-5 h-5" />
          Create Your First Task
        </button>
      )}
    </div>
  );
};

export default EmptyState;
