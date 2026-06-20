import { STATUS_OPTIONS, SORT_OPTIONS } from '../utils/constants';
import { HiOutlineChevronDown } from 'react-icons/hi';

const FilterBar = ({ status, sort, onStatusChange, onSortChange }) => {
  return (
    <div className="flex flex-wrap items-center gap-3" id="filter-bar">
      {/* Status Filter Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
        {STATUS_OPTIONS.map((option) => (
          <button
            key={option.value}
            id={`filter-${option.value || 'all'}`}
            onClick={() => onStatusChange(option.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              status === option.value
                ? 'bg-white dark:bg-surface-700 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-300'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Sort Dropdown with custom chevron */}
      <div className="relative flex items-center">
        <select
          id="sort-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort tasks"
          className="appearance-none bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-sm text-surface-700 dark:text-surface-300 rounded-lg pl-3 py-1.5 pr-8 focus:outline-none focus:ring-2 focus:ring-primary-400/50 cursor-pointer"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <HiOutlineChevronDown
          className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

export default FilterBar;
