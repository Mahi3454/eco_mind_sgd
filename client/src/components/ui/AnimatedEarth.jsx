import { motion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'

export default function AnimatedEarth({ size = 300 }) {
  const { isDark } = useTheme()

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Outer glow ring */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.2) 0%, transparent 70%)' }}
      />

      {/* Main sphere */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="earth-glow relative rounded-full overflow-hidden"
        style={{ width: size, height: size }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 35% 35%, #22c55e 0%, #16a34a 30%, #166534 60%, #052e16 100%)'
              : 'radial-gradient(circle at 35% 35%, #86efac 0%, #22c55e 30%, #16a34a 60%, #166534 100%)',
          }}
        />

        {/* Continent-like patches */}
        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100">
          <ellipse cx="30" cy="40" rx="15" ry="10" fill="#052e16" opacity="0.5" transform="rotate(-20 30 40)" />
          <ellipse cx="60" cy="55" rx="12" ry="8" fill="#052e16" opacity="0.4" transform="rotate(15 60 55)" />
          <ellipse cx="45" cy="25" rx="8" ry="5" fill="#052e16" opacity="0.3" />
          <ellipse cx="70" cy="30" rx="6" ry="4" fill="#052e16" opacity="0.3" transform="rotate(30 70 30)" />
          <ellipse cx="20" cy="65" rx="7" ry="5" fill="#052e16" opacity="0.3" transform="rotate(-10 20 65)" />
        </svg>

        {/* Shine */}
        <div className="absolute top-[15%] left-[20%] w-[25%] h-[20%] rounded-full bg-white/20 blur-sm" />
      </motion.div>

      {/* Floating leaf 1 */}
      <motion.div
        animate={{ y: [-8, 8, -8], x: [4, -4, 4], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[15%] right-[8%] text-xl"
        aria-hidden="true"
      >🍃</motion.div>

      {/* Floating leaf 2 */}
      <motion.div
        animate={{ y: [5, -10, 5], x: [-3, 5, -3], rotate: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-[25%] left-[5%] text-lg"
        aria-hidden="true"
      >🌿</motion.div>

      {/* Floating cloud */}
      <motion.div
        animate={{ x: [-10, 10, -10], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute top-[30%] left-[-5%] text-2xl"
        aria-hidden="true"
      >☁️</motion.div>

      {/* Floating cloud 2 */}
      <motion.div
        animate={{ x: [8, -8, 8], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[20%] right-[0%] text-xl"
        aria-hidden="true"
      >☁️</motion.div>

      {/* Sparkle particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30 - i * 10, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.8,
            ease: 'easeInOut'
          }}
          className="absolute w-1.5 h-1.5 rounded-full bg-eco-400"
          style={{
            left: `${20 + i * 15}%`,
            bottom: `${10 + i * 5}%`,
          }}
        />
      ))}
    </div>
  )
}
