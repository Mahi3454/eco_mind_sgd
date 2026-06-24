import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bot, Sparkles } from 'lucide-react'
import AIChat from '../components/chat/AIChat'
import api from '../services/api'

const TIPS = [
  '🚗 Switching to an EV can cut transport emissions by up to 65%',
  '🥗 A plant-based diet can reduce food emissions by 50%',
  '☀️ Solar panels typically offset 70% of home energy use',
  '✈️ One long-haul flight can equal months of driving emissions',
  '🏠 Insulating your home reduces heating/cooling by up to 30%',
]

export default function Coach() {
  const [footprint, setFootprint] = useState(null)

  useEffect(() => {
    api.get('/footprint/latest')
      .then(res => setFootprint(res.data.footprint))
      .catch(() => {})
  }, [])

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="section-label mb-1">AI Climate Coach</p>
        <h1 className="text-3xl font-serif text-white">Your personal climate expert</h1>
        <p className="text-gray-400 mt-2">Powered by AI — I know your footprint data and can help you build a realistic action plan.</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 glass-card overflow-hidden"
        >
          <div className="flex items-center gap-3 p-4 border-b border-white/10">
            <div className="w-9 h-9 rounded-full bg-eco-500/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-eco-400" />
            </div>
            <div>
              <div className="font-medium text-white text-sm">EcoMind AI Coach</div>
              <div className="text-xs text-eco-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-eco-400 animate-pulse" />
                Online
              </div>
            </div>
          </div>
          <AIChat footprint={footprint} />
        </motion.div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Your data */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-5"
          >
            <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-eco-400" />
              Your footprint context
            </h2>
            {footprint ? (
              <div className="space-y-2">
                {[
                  { label: 'Total annual', value: `${(footprint.total/1000).toFixed(1)}t CO₂` },
                  { label: 'Transport', value: `${(footprint.transport/1000).toFixed(1)}t` },
                  { label: 'Home energy', value: `${(footprint.home/1000).toFixed(1)}t` },
                  { label: 'Diet', value: `${(footprint.diet/1000).toFixed(1)}t` },
                  { label: 'Shopping', value: `${(footprint.shopping/1000).toFixed(1)}t` },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">{item.label}</span>
                    <span className="text-eco-400 font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No footprint data yet. Complete the calculator first for personalized coaching.</p>
            )}
          </motion.div>

          {/* Quick facts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-5"
          >
            <h2 className="font-semibold text-white mb-3">Climate Quick Facts</h2>
            <div className="space-y-3">
              {TIPS.map((tip, i) => (
                <p key={i} className="text-sm text-gray-400 leading-relaxed border-l-2 border-eco-500/30 pl-3">
                  {tip}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
