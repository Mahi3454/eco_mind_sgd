import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Calculator, Bot, TrendingDown, Star, Zap, Globe, Leaf } from 'lucide-react'
import AnimatedEarth from '../components/ui/AnimatedEarth'
import { useTheme } from '../context/ThemeContext'

const FEATURES = [
  { icon: Calculator, title: 'Carbon Calculator', desc: 'Measure your annual footprint across transport, home, diet, and shopping in minutes.', color: 'from-eco-700 to-eco-500' },
  { icon: Bot, title: 'AI Climate Coach', desc: 'Chat with an empathetic AI that knows your data and recommends realistic actions.', color: 'from-blue-700 to-blue-500' },
  { icon: TrendingDown, title: 'Live Dashboard', desc: 'Recharts-powered visualizations that update in real time as you log new activities.', color: 'from-purple-700 to-purple-500' },
  { icon: Zap, title: 'Scenario Simulator', desc: 'What if you switch to an EV, cut a flight, or install solar? See the impact instantly.', color: 'from-yellow-700 to-yellow-500' },
  { icon: TrendingDown, title: 'Predictive Trends', desc: "Forecast where you're headed and stay aligned with the Paris 1.5°C target.", color: 'from-pink-700 to-pink-500' },
  { icon: Star, title: 'Badges & Streaks', desc: 'Earn achievements as you reduce emissions and build sustainable habits that last.', color: 'from-orange-700 to-orange-500' },
]

const STATS = [
  { value: '7.6T', label: 'kg CO₂ average global footprint/year' },
  { value: '2°C', label: 'warming limit target (Paris Agreement)' },
  { value: '50%', label: 'reduction needed by 2030' },
]

export default function Landing() {
  const { isDark } = useTheme()

  return (
    <div className={`min-h-screen ${isDark ? 'bg-dark-50' : 'bg-gradient-to-b from-eco-50 to-white'}`}>

      {/* Hero */}
      <section className={`relative min-h-screen flex items-center pt-16 overflow-hidden ${
        isDark ? 'bg-hero-dark' : 'bg-hero-light'
      }`}>
        {/* Particle dots */}
        <div className="particles-bg" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-eco-500/30"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
              animate={{ y: [-20, 20, -20], opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eco-500/10 border border-eco-500/20 text-eco-400 text-sm font-medium"
            >
              <Leaf className="w-4 h-4" />
              Powered by AI · Aligned with UN SDG 13
            </motion.div>

            <h1 className="text-5xl sm:text-6xl font-serif leading-tight text-white">
              Take action on{' '}
              <em className="not-italic text-eco-400">climate change</em>,{' '}
              one decision at a time.
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
              EcoMind AI measures your carbon footprint, coaches you with an AI climate expert, and turns complex data into clear, achievable steps toward a lower-carbon life.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/auth" className="eco-btn flex items-center gap-2 text-base">
                Start your journey <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/auth?tab=calculator" className="eco-btn-outline text-base">
                Try the calculator
              </Link>
            </div>

            <div className="flex gap-8 pt-4">
              {STATS.map(s => (
                <div key={s.value}>
                  <div className="text-2xl font-bold text-eco-400">{s.value}</div>
                  <div className="text-xs text-gray-400 mt-0.5 max-w-[100px]">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Animated Earth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            className="flex justify-center"
          >
            <AnimatedEarth size={350} />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className={`py-24 ${isDark ? 'bg-dark-100' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="section-label mb-3">Everything you need</p>
            <h2 className={`text-4xl font-serif ${isDark ? 'text-white' : 'text-gray-900'}`}>
              A complete climate toolkit,<br />designed for action.
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl border ${
                  isDark
                    ? 'bg-dark-200 border-white/5 hover:border-eco-500/30'
                    : 'bg-gray-50 border-gray-100 hover:border-eco-300'
                } transition-all duration-300 hover:shadow-lg group`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className={`font-semibold text-lg mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{f.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-24 ${isDark ? 'bg-hero-dark' : 'bg-eco-gradient-light'}`}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Globe className="w-16 h-16 text-eco-400 mx-auto" />
            <h2 className="text-4xl font-serif text-white">Your journey to net zero starts now.</h2>
            <p className="text-gray-300 text-lg">Join thousands of climate-conscious individuals making data-driven decisions for a sustainable future.</p>
            <Link to="/auth" className="eco-btn inline-flex items-center gap-2 text-base">
              Get started free <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 border-t ${isDark ? 'border-white/5 bg-dark-50' : 'border-gray-100 bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-eco-500" />
            <span>EcoMind AI — Aligned with UN SDG 13 Climate Action</span>
          </div>
          <span>© 2025 EcoMind AI. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}
