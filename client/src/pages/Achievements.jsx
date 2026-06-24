import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AchievementsGrid from '../components/achievements/AchievementsGrid'
import api from '../services/api'

export default function Achievements() {
  const [stats, setStats] = useState({})
  const [earnedIds, setEarnedIds] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/footprint/latest').catch(() => ({ data: {} })),
      api.get('/achievements').catch(() => ({ data: { earned: [] } }))
    ]).then(([fpRes, achRes]) => {
      const fp = fpRes.data.footprint
      setStats({
        calculationsCount: fp ? 1 : 0,
        lastFootprint: fp,
        sustainabilityScore: fp ? Math.round(fp.total / 100) : 0,
        streak: 1,
        chatCount: 0,
        reductionPercent: 0,
        scenariosExplored: [],
      })
      setEarnedIds(achRes.data.earned || [])
    }).finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-eco-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="section-label mb-1">Achievements</p>
        <h1 className="text-3xl font-serif text-white">Your eco milestones</h1>
        <p className="text-gray-400 mt-2">Earn badges as you reduce your carbon footprint and build sustainable habits.</p>
      </motion.div>
      <AchievementsGrid stats={stats} earnedIds={earnedIds} />
    </div>
  )
}
