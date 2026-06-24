import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Leaf, Zap, TrendingDown, ShoppingBag, ArrowRight, RefreshCw } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ScoreRing from '../components/ui/ScoreRing'
import StatCard from '../components/ui/StatCard'
import EmissionPieChart from '../components/charts/EmissionPieChart'
import EmissionTrendChart from '../components/charts/EmissionTrendChart'
import { getSustainabilityScore, generateMonthlyTrend } from '../utils/carbonCalc'
import api from '../services/api'

export default function Dashboard() {
  const { user } = useAuth()
  const [footprint, setFootprint] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/footprint/latest')
      .then(res => setFootprint(res.data.footprint))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const score = footprint ? getSustainabilityScore(footprint.total) : 0
  const trend = footprint ? generateMonthlyTrend(footprint.total) : []

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <p className="section-label mb-1">Your Dashboard</p>
          <h1 className="text-3xl font-serif text-white">
            Welcome back, {user?.name?.split(' ')[0]}
          </h1>
        </div>
        <Link to="/calculator" className="eco-btn flex items-center gap-2 text-sm">
          <RefreshCw className="w-4 h-4" /> Recalculate
        </Link>
      </motion.div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-eco-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : !footprint ? (
        /* Empty state */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 text-center max-w-md mx-auto"
        >
          <div className="text-5xl mb-4">🌱</div>
          <h2 className="text-xl font-semibold text-white mb-2">Calculate your footprint</h2>
          <p className="text-gray-400 text-sm mb-6">Get personalized insights by completing your first carbon footprint calculation.</p>
          <Link to="/calculator" className="eco-btn inline-flex items-center gap-2">
            Start Calculator <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-6">
          {/* Top row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Score */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-6 flex flex-col items-center gap-4"
            >
              <p className="section-label">Sustainability Score</p>
              <ScoreRing score={score} size={180} />
              <p className="text-sm text-gray-400 text-center">
                Your annual footprint: <span className="text-eco-400 font-semibold">{(footprint.total / 1000).toFixed(1)}t CO₂</span>
              </p>
            </motion.div>

            {/* Stats */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              <StatCard icon={Leaf} label="Annual Footprint" value={(footprint.total / 1000).toFixed(1)} unit="tonnes CO₂" color="eco" delay={0.1} />
              <StatCard icon={Zap} label="Transport" value={(footprint.transport / 1000).toFixed(1)} unit="t CO₂" color="blue" delay={0.2} />
              <StatCard icon={TrendingDown} label="Home Energy" value={(footprint.home / 1000).toFixed(1)} unit="t CO₂" color="orange" delay={0.3} />
              <StatCard icon={ShoppingBag} label="Diet & Shopping" value={((footprint.diet + footprint.shopping) / 1000).toFixed(1)} unit="t CO₂" color="purple" delay={0.4} />
            </div>
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <h2 className="font-semibold text-white mb-4">Emission Sources</h2>
              <EmissionPieChart data={footprint.breakdown || []} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6"
            >
              <h2 className="font-semibold text-white mb-4">Monthly Trend</h2>
              <EmissionTrendChart data={trend} />
            </motion.div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { to: '/coach', icon: '🤖', title: 'Talk to AI Coach', desc: 'Get personalized reduction tips' },
              { to: '/progress', icon: '📊', title: 'View Progress', desc: 'Track your improvement over time' },
              { to: '/achievements', icon: '🏆', title: 'Achievements', desc: 'See your eco badges and streaks' },
            ].map(item => (
              <Link key={item.to} to={item.to}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-card p-5 flex items-center gap-4 hover:border-eco-500/30 transition-all cursor-pointer"
                >
                  <span className="text-3xl">{item.icon}</span>
                  <div>
                    <div className="font-medium text-white text-sm">{item.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{item.desc}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-500 ml-auto" />
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
