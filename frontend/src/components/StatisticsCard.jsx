const StatisticsCard = ({ title, value, icon: Icon, color, delay = 0 }) => {
  const colorMap = {
    blue: {
      bg: 'from-primary-500 to-primary-600',
      shadow: 'shadow-primary-500/25',
      iconBg: 'bg-white/20'
    },
    amber: {
      bg: 'from-amber-400 to-amber-500',
      shadow: 'shadow-amber-500/25',
      iconBg: 'bg-white/20'
    },
    indigo: {
      bg: 'from-indigo-500 to-indigo-600',
      shadow: 'shadow-indigo-500/25',
      iconBg: 'bg-white/20'
    },
    emerald: {
      bg: 'from-emerald-500 to-emerald-600',
      shadow: 'shadow-emerald-500/25',
      iconBg: 'bg-white/20'
    }
  };

  const styles = colorMap[color] || colorMap.blue;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${styles.bg} p-5 text-white shadow-xl ${styles.shadow} animate-fade-in hover:scale-[1.03] transition-transform duration-300`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background decoration */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
      <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/5" />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-white/80 mb-1">{title}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <div className={`${styles.iconBg} p-3 rounded-xl`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default StatisticsCard;
