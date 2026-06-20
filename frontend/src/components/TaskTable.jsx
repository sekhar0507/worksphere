import { HiOutlinePencil, HiOutlineTrash, HiOutlineCheckCircle } from 'react-icons/hi';
import { STATUS_COLORS } from '../utils/constants';

const TaskTable = ({ tasks, onEdit, onDelete, onComplete }) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-surface-200 dark:border-surface-700/50 bg-white dark:bg-surface-800/80">
      <table className="w-full" id="tasks-table">
        <thead>
          <tr className="border-b border-surface-200 dark:border-surface-700/50">
            <th className="text-left px-5 py-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
              Title
            </th>
            <th className="text-left px-5 py-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider hidden md:table-cell">
              Description
            </th>
            <th className="text-left px-5 py-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
              Status
            </th>
            <th className="text-left px-5 py-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider hidden sm:table-cell">
              Created
            </th>
            <th className="text-right px-5 py-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-100 dark:divide-surface-700/50">
          {tasks.map((task, index) => {
            const statusStyle = STATUS_COLORS[task.status] || STATUS_COLORS['Pending'];
            const isCompleted = task.status === 'Completed';
            return (
              <tr
                key={task._id}
                className="group hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-5 py-4">
                  <span
                    className={`text-sm font-medium text-surface-800 dark:text-surface-200 ${
                      isCompleted ? 'line-through opacity-60' : ''
                    }`}
                  >
                    {task.title}
                  </span>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span
                    className={`text-sm text-surface-500 dark:text-surface-400 line-clamp-2 max-w-xs ${
                      isCompleted ? 'line-through opacity-50' : ''
                    }`}
                  >
                    {task.description}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text} ${statusStyle.darkText}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                    {task.status}
                  </span>
                </td>
                <td className="px-5 py-4 hidden sm:table-cell">
                  <span className="text-sm text-surface-500 dark:text-surface-400">
                    {new Date(task.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </td>
                <td className="px-5 py-4">
                  {/* Actions always visible — opacity-0/group-hover inaccessible on touch */}
                  <div className="flex items-center justify-end gap-1">
                    {!isCompleted && (
                      <button
                        id={`table-complete-${task._id}`}
                        onClick={() => onComplete(task._id)}
                        className="p-2 rounded-lg text-success-500 hover:bg-success-400/10 focus:outline-none focus:ring-2 focus:ring-success-400 transition-colors"
                        title="Mark as completed"
                        aria-label={`Mark "${task.title}" as completed`}
                      >
                        <HiOutlineCheckCircle className="w-[18px] h-[18px]" />
                      </button>
                    )}
                    <button
                      id={`table-edit-${task._id}`}
                      onClick={() => onEdit(task._id)}
                      className="p-2 rounded-lg text-primary-500 hover:bg-primary-400/10 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-colors"
                      title="Edit task"
                      aria-label={`Edit "${task.title}"`}
                    >
                      <HiOutlinePencil className="w-[18px] h-[18px]" />
                    </button>
                    <button
                      id={`table-delete-${task._id}`}
                      onClick={() => onDelete(task._id)}
                      className="p-2 rounded-lg text-danger-500 hover:bg-danger-400/10 focus:outline-none focus:ring-2 focus:ring-danger-400 transition-colors"
                      title="Delete task"
                      aria-label={`Delete "${task.title}"`}
                    >
                      <HiOutlineTrash className="w-[18px] h-[18px]" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
