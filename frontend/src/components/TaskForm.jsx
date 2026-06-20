import { VALIDATION, TASK_STATUS } from '../utils/constants';

/**
 * Shared task form used by both AddTask and EditTask pages.
 *
 * @param {object} props
 * @param {object} props.formData        - { title, description, status }
 * @param {object} props.errors          - Field-level validation errors
 * @param {string} props.apiError        - API-level error message
 * @param {boolean} props.loading        - Submission in progress
 * @param {string} props.submitLabel     - Label for the submit button
 * @param {string} props.loadingLabel    - Label while submitting
 * @param {function} props.onChange      - Field change handler
 * @param {function} props.onSubmit      - Form submit handler
 * @param {function} props.onCancel      - Cancel handler
 */
const TaskForm = ({
  formData,
  errors,
  apiError,
  loading,
  submitLabel = 'Submit',
  loadingLabel = 'Saving...',
  onChange,
  onSubmit,
  onCancel,
}) => {
  const inputBase =
    'w-full px-4 py-2.5 rounded-xl bg-surface-50 dark:bg-surface-900 border text-sm text-surface-800 dark:text-surface-200 placeholder-surface-400 focus:outline-none focus:ring-2 transition-all duration-200';
  const inputNormal =
    'border-surface-200 dark:border-surface-700 focus:ring-primary-400/50 focus:border-primary-400';
  const inputError = 'border-danger-400 focus:ring-danger-400/50';

  return (
    <>
      {apiError && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-xl bg-danger-400/10 border border-danger-400/20 text-danger-600 dark:text-danger-400 text-sm"
        >
          {apiError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        {/* Title */}
        <div>
          <label
            htmlFor="task-title"
            className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5"
          >
            Task Title
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={onChange}
            placeholder="e.g., Build Login Page"
            aria-describedby={errors.title ? 'title-error' : undefined}
            aria-invalid={!!errors.title}
            className={`${inputBase} ${errors.title ? inputError : inputNormal}`}
          />
          <div className="flex justify-between mt-1.5">
            {errors.title && (
              <p id="title-error" role="alert" className="text-xs text-danger-500">
                {errors.title}
              </p>
            )}
            <p className="text-xs text-surface-400 ml-auto">
              {formData.title.length}/{VALIDATION.TITLE_MAX}
            </p>
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5"
          >
            Description
          </label>
          <textarea
            id="task-description"
            name="description"
            value={formData.description}
            onChange={onChange}
            placeholder="Provide a detailed description of the task (minimum 20 characters)"
            rows={5}
            aria-describedby={errors.description ? 'description-error' : undefined}
            aria-invalid={!!errors.description}
            className={`${inputBase} resize-none ${errors.description ? inputError : inputNormal}`}
          />
          <div className="flex justify-between mt-1.5">
            {errors.description && (
              <p id="description-error" role="alert" className="text-xs text-danger-500">
                {errors.description}
              </p>
            )}
            <p
              className={`text-xs ml-auto ${
                formData.description.length < VALIDATION.DESCRIPTION_MIN
                  ? 'text-surface-400'
                  : 'text-success-500'
              }`}
            >
              {formData.description.length} characters
            </p>
          </div>
        </div>

        {/* Status */}
        <div>
          <label
            htmlFor="task-status"
            className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5"
          >
            Status
          </label>
          <select
            id="task-status"
            name="status"
            value={formData.status}
            onChange={onChange}
            className="w-full px-4 py-2.5 rounded-xl bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 text-sm text-surface-800 dark:text-surface-200 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-all duration-200 cursor-pointer"
          >
            <option value={TASK_STATUS.PENDING}>Pending</option>
            <option value={TASK_STATUS.IN_PROGRESS}>In Progress</option>
            <option value={TASK_STATUS.COMPLETED}>Completed</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-4 border-t border-surface-100 dark:border-surface-700/50">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl border border-surface-200 dark:border-surface-700 text-sm font-medium text-surface-600 dark:text-surface-400 hover:bg-surface-50 dark:hover:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-surface-400 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 dark:focus:ring-offset-surface-800 transition-all duration-200"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2 justify-center">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {loadingLabel}
              </span>
            ) : (
              submitLabel
            )}
          </button>
        </div>
      </form>
    </>
  );
};

export default TaskForm;
