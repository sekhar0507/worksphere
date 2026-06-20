import { HiOutlinePencil, HiOutlineTrash, HiOutlineCheckCircle } from 'react-icons/hi';
import { STATUS_COLORS } from '../utils/constants';

const TaskCard = ({ task, onEdit, onDelete, onComplete }) => {
  const statusStyle = STATUS_COLORS[task.status] || STATUS_COLORS['Pending'];
  const isCompleted = task.status === 'Completed';

  return (
    <div className="bg-white dark:bg-surface-800/80 rounded-2xl border border-surface-200 dark:border-surface-700/50 p-5 hover:shadow-lg hover:shadow-surface-200/50 dark:hover:shadow-surface-900/50 hover:border-primary-300 dark:hover:border-primary-700/50 transition-all duration-300 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3
          className={`text-base font-semibold text-surface-800 dark:text-surface-200 line-clamp-2 ${
            isCompleted ? 'line-through opacity-60' : ''
          }`}
        >
          {task.title}
        </h3>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusStyle.bg} ${statusStyle.text} ${statusStyle.darkText}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
          {task.status}
        </span>
      </div>

      {/* Description */}
      <p
        className={`text-sm text-surface-500 dark:text-surface-400 mb-4 line-clamp-3 ${
          isCompleted ? 'line-through opacity-50' : ''
        }`}
      >
        {task.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-surface-100 dark:border-surface-700/50">
        <span className="text-xs text-surface-400 dark:text-surface-500">
          {new Date(task.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>

        {/* Actions always visible — removed opacity-0/group-hover (inaccessible on touch) */}
        <div className="flex items-center gap-1">
          {!isCompleted && (
            <button
              id={`complete-task-${task._id}`}
              onClick={() => onComplete(task._id)}
              className="p-2 rounded-lg text-success-500 hover:bg-success-400/10 focus:outline-none focus:ring-2 focus:ring-success-400 transition-colors"
              title="Mark as completed"
              aria-label={`Mark "${task.title}" as completed`}
            >
              <HiOutlineCheckCircle className="w-[18px] h-[18px]" />
            </button>
          )}
          <button
            id={`edit-task-${task._id}`}
            onClick={() => onEdit(task._id)}
            className="p-2 rounded-lg text-primary-500 hover:bg-primary-400/10 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-colors"
            title="Edit task"
            aria-label={`Edit "${task.title}"`}
          >
            <HiOutlinePencil className="w-[18px] h-[18px]" />
          </button>
          <button
            id={`delete-task-${task._id}`}
            onClick={() => onDelete(task._id)}
            className="p-2 rounded-lg text-danger-500 hover:bg-danger-400/10 focus:outline-none focus:ring-2 focus:ring-danger-400 transition-colors"
            title="Delete task"
            aria-label={`Delete "${task.title}"`}
          >
            <HiOutlineTrash className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
