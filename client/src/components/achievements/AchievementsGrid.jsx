import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { BADGES, calculateLevel } from '../../utils/achievements'

function BadgeCard({ badge, earned, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
      className={`relative glass-card p-5 text-center transition-all duration-300 ${
        earned
          ? 'border-eco-500/30 hover:border-eco-500/60 hover:shadow-[0_0_20px_rgba(34,197,94,0.1)]'
          : 'opacity-50 grayscale'
      }`}
    >
      {!earned && (
        <div className="absolute top-3 right-3">
          <Lock className="w-3.5 h-3.5 text-gray-500" />
        </div>
      )}
      <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center text-3xl mb-3 ${
        earned ? 'shadow-lg' : ''
      }`}>
        {badge.icon}
      </div>
      <h3 className="font-semibold text-white text-sm mb-1">{badge.name}</h3>
      <p className="text-xs text-gray-400 leading-relaxed">{badge.description}</p>
      {earned && (
        <div className="mt-3 text-xs text-eco-400 font-medium">+{badge.xp} XP</div>
      )}
    </motion.div>
  )
}

export default function AchievementsGrid({ stats = {}, earnedIds = [] }) {
  const badges = BADGES.map(b => ({ ...b, earned: earnedIds.includes(b.id) || b.condition(stats) }))
  const earnedCount = badges.filter(b => b.earned).length
  const totalXP = badges.filter(b => b.earned).reduce((s, b) => s + b.xp, 0)
  const { level, progress } = calculateLevel(totalXP)

  return (
    <div className="space-y-6">
      {/* Level bar */}
      <div className="glass-card p-5 flex items-center gap-5">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-eco-600 to-eco-400 flex items-center justify-center text-2xl font-bold text-white flex-shrink-0">
          {level}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-white">Level {level} Eco Warrior</span>
            <span className="text-sm text-gray-400">{totalXP} XP</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-eco-600 to-eco-400 rounded-full"
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">{progress}/100 XP to next level</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-eco-400">{earnedCount}/{badges.length}</div>
          <div className="text-xs text-gray-500">Badges</div>
        </div>
      </div>

      {/* Badge grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {badges.map((badge, i) => (
          <BadgeCard key={badge.id} badge={badge} earned={badge.earned} delay={i * 0.05} />
        ))}
      </div>
    </div>
  )
}
