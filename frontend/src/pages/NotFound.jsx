import { Link } from 'react-router-dom';
import { HiOutlineHome } from 'react-icons/hi';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center animate-fade-in bg-surface-50 dark:bg-surface-950">
      <div className="relative mb-8">
        <span className="text-8xl font-black bg-gradient-to-br from-primary-400 to-accent-400 bg-clip-text text-transparent select-none">
          404
        </span>
      </div>
      <h1 className="text-2xl font-bold text-surface-800 dark:text-surface-200 mb-3">
        Page Not Found
      </h1>
      <p className="text-surface-500 dark:text-surface-400 mb-8 max-w-md text-sm leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you
        back on track.
      </p>
      <Link
        to="/dashboard"
        id="go-dashboard"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 dark:focus:ring-offset-surface-950 transition-all duration-200"
      >
        <HiOutlineHome className="w-5 h-5" />
        Go to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
