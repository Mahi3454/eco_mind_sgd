import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, unit, trend, color = 'eco', delay = 0 }) {
  const colorMap = {
    eco: 'bg-eco-500/10 text-eco-400',
    blue: 'bg-blue-500/10 text-blue-400',
    orange: 'bg-orange-500/10 text-orange-400',
    purple: 'bg-purple-500/10 text-purple-400',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card dark:glass-card light:glass-card-light p-5 hover:border-eco-500/30 transition-colors duration-300"
    >
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${trend < 0 ? 'bg-eco-500/10 text-eco-400' : 'bg-red-500/10 text-red-400'}`}>
            {trend < 0 ? '↓' : '↑'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">
          {value} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{unit}</span>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{label}</div>
      </div>
    </motion.div>
  )
}
