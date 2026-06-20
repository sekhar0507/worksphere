import { motion } from 'framer-motion';
import { HiOutlineChartBar, HiOutlineLightningBolt, HiOutlineUserGroup } from 'react-icons/hi';
import dashboardPreview from '../../assets/dashboard-preview.png';

const FEATURES = [
  {
    icon: HiOutlineChartBar,
    title: 'Real-time Analytics',
    desc: 'Track progress with live dashboards',
  },
  {
    icon: HiOutlineLightningBolt,
    title: 'Smart Workflows',
    desc: 'Automate and streamline your processes',
  },
  {
    icon: HiOutlineUserGroup,
    title: 'Team Collaboration',
    desc: 'Work together seamlessly',
  },
];

/* Framer Motion variants */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const brandingVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/**
 * Split-screen authentication layout.
 *
 * Desktop: branding panel (left 55%) | auth form (right 45%)
 * Mobile:  compact logo + auth form stacked
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - The auth form content
 * @param {string} props.title - Form heading (e.g. "Welcome back")
 * @param {string} props.subtitle - Form sub-heading
 */
const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex bg-surface-50 dark:bg-surface-950">
      {/* ====== Left: Branding Panel (hidden on mobile) ====== */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={brandingVariants}
        className="hidden lg:flex lg:w-[55%] xl:w-[55%] relative overflow-hidden auth-gradient-bg"
      >
        {/* Floating orbs */}
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between w-full p-10 xl:p-14">
          {/* Top: Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20">
              <span className="text-lg font-bold text-white">W</span>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">WorkSphere</span>
          </div>

          {/* Center: Hero content */}
          <div className="flex-1 flex flex-col justify-center max-w-lg py-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-3xl xl:text-4xl font-extrabold text-white leading-tight mb-4"
            >
              Organize projects, track progress, and collaborate
              <span className="text-blue-200"> efficiently.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="text-base text-blue-100/80 leading-relaxed mb-8"
            >
              Join thousands of teams who use WorkSphere to ship better products, faster.
            </motion.p>

            {/* Dashboard preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="mb-10"
            >
              <img
                src={dashboardPreview}
                alt="WorkSphere dashboard preview"
                className="dashboard-preview w-full max-w-md"
                loading="lazy"
              />
            </motion.div>

            {/* Feature cards */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="grid grid-cols-3 gap-3"
            >
              {FEATURES.map((feat) => (
                <motion.div key={feat.title} variants={itemVariants} className="feature-card">
                  <feat.icon className="w-6 h-6 text-blue-200 mb-2" />
                  <p className="text-sm font-semibold text-white mb-0.5">{feat.title}</p>
                  <p className="text-xs text-blue-100/60 leading-snug">{feat.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bottom: subtle copyright */}
          <p className="text-xs text-blue-200/40">
            © {new Date().getFullYear()} WorkSphere. All rights reserved.
          </p>
        </div>
      </motion.div>

      {/* ====== Right: Auth Form Panel ====== */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile-only compact header */}
        <div className="lg:hidden flex items-center gap-3 px-6 pt-6 pb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/25">
            <span className="text-lg font-bold text-white">W</span>
          </div>
          <span className="text-lg font-bold text-surface-900 dark:text-white tracking-tight">WorkSphere</span>
        </div>

        {/* Centered form area */}
        <div className="flex-1 flex items-center justify-center px-6 py-8 lg:py-12">
          {/* Background glows for form panel */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none lg:relative lg:hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary-400/8 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-accent-400/8 blur-3xl" />
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="relative w-full max-w-[480px]"
          >
            {/* Heading */}
            <motion.div variants={itemVariants} className="mb-8">
              {/* Desktop logo (hidden on mobile since we show it in header) */}
              <div className="hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-xl shadow-primary-500/25 mb-6">
                <span className="text-2xl font-bold text-white">W</span>
              </div>

              <h1 className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-white tracking-tight">
                {title}
              </h1>
              <p className="text-surface-500 dark:text-surface-400 mt-2 text-[0.9375rem]">
                {subtitle}
              </p>
            </motion.div>

            {/* Glassmorphism form card */}
            <motion.div
              variants={itemVariants}
              className="auth-glass-card rounded-2xl p-7 lg:p-8"
            >
              {children}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
