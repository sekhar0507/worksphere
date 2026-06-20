import { useAuth } from '../context/AuthContext';
import DarkModeToggle from './DarkModeToggle';
import { HiOutlineLogout, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';

const Navbar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-30 glass border-b border-surface-200 dark:border-surface-700/50">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        {/* Left: Menu toggle + Logo */}
        <div className="flex items-center gap-3">
          <button
            id="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100 dark:hover:text-surface-300 dark:hover:bg-surface-800 transition-colors"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? (
              <HiOutlineX className="w-5 h-5" />
            ) : (
              <HiOutlineMenu className="w-5 h-5" />
            )}
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
              <span className="text-white text-sm font-bold">W</span>
            </div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent hidden sm:block">
              WorkSphere
            </h1>
          </div>
        </div>

        {/* Right: User info + Dark mode + Logout */}
        <div className="flex items-center gap-3 md:gap-4">
          <DarkModeToggle />
          
          {user && (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-xs font-semibold shadow-md">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-surface-700 dark:text-surface-300 max-w-[120px] truncate">
                  {user.name}
                </span>
              </div>
              <button
                id="logout-btn"
                onClick={logout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-surface-500 hover:text-danger-500 hover:bg-danger-400/10 focus:outline-none focus:ring-2 focus:ring-danger-400 transition-all duration-200"
                title="Logout"
              >
                <HiOutlineLogout className="w-4 h-4" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
