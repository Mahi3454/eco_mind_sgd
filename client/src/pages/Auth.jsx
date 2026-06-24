import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Leaf, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export default function Auth() {
  const [tab, setTab] = useState('signin')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const { isDark } = useTheme()
  const navigate = useNavigate()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.email || !form.password) return toast.error('Please fill in all fields')
    if (tab === 'register' && !form.name) return toast.error('Name is required')
    setLoading(true)
    try {
      if (tab === 'signin') {
        await login(form.email, form.password)
      } else {
        await register(form.name, form.email, form.password)
      }
      toast.success('Welcome to EcoMind!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${
      isDark ? 'bg-hero-dark' : 'bg-hero-light'
    }`}>
      {/* Logo */}
      <Link to="/" className="fixed top-6 left-6 flex items-center gap-2 group">
        <div className="w-9 h-9 bg-eco-500 rounded-full flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition-shadow">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        <span className="font-semibold text-lg text-white">Eco<span className="text-eco-400">Mind</span></span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-8 space-y-6">
          <div>
            <h1 className="text-2xl font-serif text-white mb-1">
              {tab === 'signin' ? 'Welcome to EcoMind' : 'Create your account'}
            </h1>
            <p className="text-gray-400 text-sm">
              {tab === 'signin' ? 'Start tracking, understanding, and reducing your carbon footprint.' : 'Join thousands building a lower-carbon life.'}
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex bg-white/5 rounded-full p-1 gap-1">
            {[['signin','Sign in'],['register','Create account']].map(([t, label]) => (
              <button key={t} onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
                  tab === t ? 'bg-gray-900 text-white shadow' : 'text-gray-400 hover:text-white'
                }`}>
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Name</label>
                <input value={form.name} onChange={set('name')} placeholder="Your name"
                  className="input-field" autoComplete="name" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
              <input value={form.email} onChange={set('email')} type="email" placeholder="you@example.com"
                className="input-field" autoComplete="email" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
              <div className="relative">
                <input value={form.password} onChange={set('password')} type={showPw ? 'text' : 'password'}
                  placeholder="••••••••" className="input-field pr-10" autoComplete={tab === 'signin' ? 'current-password' : 'new-password'}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
                <button type="button" onClick={() => setShowPw(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <button onClick={handleSubmit} disabled={loading} className="eco-btn w-full disabled:opacity-70 disabled:cursor-not-allowed">
            {loading ? 'Please wait...' : tab === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          By continuing, you agree to our terms of service and privacy policy.
        </p>
      </motion.div>
    </div>
  )
}
