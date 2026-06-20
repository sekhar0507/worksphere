import { NavLink } from 'react-router-dom';
import { HiOutlineViewGrid, HiOutlinePlusCircle, HiOutlineClipboardList } from 'react-icons/hi';

const links = [
  { to: '/dashboard', icon: HiOutlineViewGrid, label: 'Dashboard' },
  { to: '/tasks/new', icon: HiOutlinePlusCircle, label: 'Add Task' },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-20 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-700/50 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-4">
          {/* Navigation */}
          <nav className="flex-1 space-y-1.5 mt-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25'
                      : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-200'
                  }`
                }
              >
                <link.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110`} />
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div className="pt-4 border-t border-surface-200 dark:border-surface-700/50">
            <div className="px-4 py-3">
              <p className="text-xs text-surface-400 dark:text-surface-500">
                WorkSphere v1.0.0
              </p>
              <p className="text-xs text-surface-400 dark:text-surface-600 mt-0.5">
                Task Management Portal
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
