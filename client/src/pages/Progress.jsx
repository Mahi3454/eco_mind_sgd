import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, Target, Calendar } from 'lucide-react'
import EmissionTrendChart from '../components/charts/EmissionTrendChart'
import ScenarioChart from '../components/charts/ScenarioChart'
import { generateMonthlyTrend, simulateScenario } from '../utils/carbonCalc'
import api from '../services/api'

export default function Progress() {
  const [footprint, setFootprint] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/footprint/latest')
      .then(res => setFootprint(res.data.footprint))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const trend = footprint ? generateMonthlyTrend(footprint.total) : []
  const scenarios = footprint ? [
    { name: 'Current', total: Math.round(footprint.total / 1000 * 10) / 10 },
    { name: '+ EV', total: Math.round(simulateScenario(footprint, 'ev').newTotal / 1000 * 10) / 10 },
    { name: '+ Solar', total: Math.round(simulateScenario(footprint, 'solar').newTotal / 1000 * 10) / 10 },
    { name: '+ Plant-based', total: Math.round(simulateScenario(footprint, 'plant_based').newTotal / 1000 * 10) / 10 },
    { name: 'All changes', total: Math.round(simulateScenario({ ...footprint, total: simulateScenario(simulateScenario(footprint, 'ev'), 'solar').newTotal }, 'plant_based').newTotal / 1000 * 10) / 10 },
  ] : []

  const parisTarget = 2.0
  const currentTonnes = footprint ? footprint.total / 1000 : 0
  const toTarget = Math.max(0, currentTonnes - parisTarget)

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
        <p className="section-label mb-1">Progress Tracker</p>
        <h1 className="text-3xl font-serif text-white">Your climate journey</h1>
      </motion.div>

      {!footprint ? (
        <div className="glass-card p-12 text-center">
          <p className="text-gray-400">Complete the carbon calculator to start tracking your progress.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: TrendingDown, label: 'Annual Footprint', value: `${currentTonnes.toFixed(1)}t CO₂`, color: 'text-eco-400' },
              { icon: Target, label: 'Paris 1.5°C Target', value: `${parisTarget}t CO₂`, color: 'text-blue-400' },
              { icon: Calendar, label: 'Reduction Needed', value: `${toTarget.toFixed(1)}t CO₂`, color: 'text-orange-400' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5 flex items-center gap-4"
              >
                <div className="p-3 rounded-xl bg-white/5">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">{item.label}</div>
                  <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Paris alignment bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-white">Paris Agreement Alignment</h2>
              <span className="text-sm text-gray-400">{currentTonnes.toFixed(1)}t / {parisTarget}t target</span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (parisTarget / currentTonnes) * 100)}%` }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-eco-700 to-eco-400 rounded-full"
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>0t</span>
              <span className="text-eco-400">2t Paris Target</span>
              <span>{Math.ceil(currentTonnes)}t</span>
            </div>
          </motion.div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6"
            >
              <h2 className="font-semibold text-white mb-4">Monthly Emission Trend</h2>
              <EmissionTrendChart data={trend} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-6"
            >
              <h2 className="font-semibold text-white mb-2">Scenario Impact (tonnes/yr)</h2>
              <p className="text-xs text-gray-500 mb-4">What if you made these changes?</p>
              <ScenarioChart scenarios={scenarios} />
            </motion.div>
          </div>

          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6"
          >
            <h2 className="font-semibold text-white mb-4">Recommended Next Steps</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: '⚡', title: 'Switch to EV or public transit', impact: 'High impact', saving: `-${(simulateScenario(footprint,'ev').saved/1000).toFixed(1)}t/yr` },
                { icon: '☀️', title: 'Install solar panels', impact: 'High impact', saving: `-${(simulateScenario(footprint,'solar').saved/1000).toFixed(1)}t/yr` },
                { icon: '🥗', title: 'Reduce meat consumption', impact: 'Medium impact', saving: `-${(simulateScenario(footprint,'plant_based').saved/1000).toFixed(1)}t/yr` },
              ].map(rec => (
                <div key={rec.title} className="bg-white/5 rounded-xl p-4 space-y-2">
                  <span className="text-2xl">{rec.icon}</span>
                  <div className="font-medium text-white text-sm">{rec.title}</div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400">{rec.impact}</span>
                    <span className="text-xs text-eco-400 font-medium">{rec.saving}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
