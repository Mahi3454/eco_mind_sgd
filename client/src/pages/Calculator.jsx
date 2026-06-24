import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CalculatorForm from '../components/calculator/CalculatorForm'
import EmissionPieChart from '../components/charts/EmissionPieChart'
import ScoreRing from '../components/ui/ScoreRing'
import { getSustainabilityScore, simulateScenario } from '../utils/carbonCalc'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import toast from 'react-hot-toast'

const SCENARIOS = [
  { id: 'ev', icon: '⚡', title: 'Switch to EV', desc: 'Replace your petrol/diesel car with an electric vehicle' },
  { id: 'no_flights', icon: '✈️', title: 'Reduce Flights by 50%', desc: 'Cut your annual flights in half' },
  { id: 'solar', icon: '☀️', title: 'Install Solar Panels', desc: 'Generate your own renewable electricity' },
  { id: 'plant_based', icon: '🥗', title: 'Go Plant-Based', desc: 'Shift to a vegetarian or vegan diet' },
]

export default function Calculator() {
  const { user } = useAuth()
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleComplete = async (footprint, rawData) => {
    setResult({ footprint, rawData })
  }

  const handleSave = async () => {
    if (!result) return
    setSaving(true)
    try {
      await api.post('/footprint', { ...result.footprint, rawData: result.rawData })
      setSaved(true)
      toast.success('Footprint saved to your profile!')
    } catch {
      toast.error('Failed to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const score = result ? getSustainabilityScore(result.footprint.total) : 0

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="section-label mb-1">Carbon Calculator</p>
        <h1 className="text-3xl font-serif text-white">Measure your impact</h1>
        <p className="text-gray-400 mt-2">Answer a few questions about your lifestyle to calculate your annual carbon footprint.</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
          <CalculatorForm onComplete={handleComplete} />
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {result ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Score + total */}
              <div className="glass-card p-6 flex flex-col items-center gap-4">
                <h2 className="font-semibold text-white self-start">Your Results</h2>
                <ScoreRing score={score} size={160} />
                <div className="w-full grid grid-cols-2 gap-3 text-center">
                  {result.footprint.breakdown?.map(b => (
                    <div key={b.name} className="bg-white/5 rounded-xl p-3">
                      <div className="text-eco-400 font-semibold">{(b.value / 1000).toFixed(2)}t</div>
                      <div className="text-xs text-gray-400">{b.name}</div>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">{(result.footprint.total / 1000).toFixed(2)}t</div>
                  <div className="text-sm text-gray-400">CO₂ per year</div>
                  <div className="text-xs text-gray-500 mt-1">Global average: 7.0t · Paris target: 2.0t</div>
                </div>
              </div>

              {/* Breakdown chart */}
              <div className="glass-card p-6">
                <h2 className="font-semibold text-white mb-2">Emission Breakdown</h2>
                <EmissionPieChart data={result.footprint.breakdown || []} />
              </div>

              {/* Scenario simulator */}
              <div className="glass-card p-6">
                <h2 className="font-semibold text-white mb-4">Scenario Simulator</h2>
                <p className="text-sm text-gray-400 mb-4">See how lifestyle changes could reduce your footprint:</p>
                <div className="space-y-3">
                  {SCENARIOS.map(s => {
                    const sim = simulateScenario(result.footprint, s.id)
                    const pct = Math.round((sim.saved / result.footprint.total) * 100)
                    return (
                      <div key={s.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl">
                        <span className="text-2xl">{s.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-white text-sm">{s.title}</div>
                          <div className="text-xs text-gray-400">{s.desc}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-eco-400 font-semibold text-sm">-{(sim.saved / 1000).toFixed(1)}t</div>
                          <div className="text-xs text-gray-500">{pct}% less</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                {!saved ? (
                  <button onClick={handleSave} disabled={saving} className="eco-btn flex-1 disabled:opacity-70">
                    {saving ? 'Saving...' : 'Save to my profile'}
                  </button>
                ) : (
                  <div className="flex-1 flex items-center justify-center gap-2 py-3 text-eco-400 font-medium">
                    <CheckCircle className="w-5 h-5" /> Saved!
                  </div>
                )}
                <Link to="/coach" className="eco-btn-outline flex items-center gap-2">
                  Get AI tips <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass-card p-12 flex flex-col items-center justify-center text-center gap-4"
            >
              <div className="text-6xl">🌍</div>
              <h2 className="text-xl font-semibold text-white">Your results will appear here</h2>
              <p className="text-gray-400 text-sm">Complete the calculator on the left to see your carbon footprint breakdown.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
