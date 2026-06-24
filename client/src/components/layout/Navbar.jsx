import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, Leaf, LogOut, User } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Calculator', path: '/calculator' },
  { label: 'AI Coach', path: '/coach' },
  { label: 'Progress', path: '/progress' },
  { label: 'Achievements', path: '/achievements' },
]

export default function Navbar() {
  const { isDark, toggle } = useTheme()
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 dark:bg-dark-100/80 backdrop-blur-md border-b border-gray-200/50 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-eco-500 rounded-full flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-shadow">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-lg text-gray-900 dark:text-white">
            Eco<span className="text-eco-500">Mind</span>
          </span>
        </Link>

        {/* Desktop nav */}
        {user && (
          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map(item => (
              <Link key={item.path} to={item.path} className={`nav-link text-sm ${location.pathname === item.path ? 'text-eco-500 dark:text-eco-400' : ''}`}>
                {item.label}
              </Link>
            ))}
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors" aria-label="Toggle theme">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {user ? (
            <div className="relative">
              <button onClick={() => setDropOpen(d => !d)} className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                <div className="w-8 h-8 rounded-full bg-eco-500 flex items-center justify-center text-white text-sm font-semibold">
                  {user.name?.[0]?.toUpperCase()}
                </div>
              </button>
              <AnimatePresence>
                {dropOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-200 border border-gray-200 dark:border-white/10 rounded-xl shadow-xl py-1"
                  >
                    <Link to="/profile" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5">
                      <User className="w-4 h-4" /> Profile
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-gray-50 dark:hover:bg-white/5">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/auth" className="eco-btn text-sm py-2 px-4">Get started</Link>
          )}

          {/* Mobile menu btn */}
          {user && (
            <button onClick={() => setMenuOpen(m => !m)} className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && user && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 dark:border-white/5 bg-white dark:bg-dark-100 px-4 pb-4"
          >
            {NAV_ITEMS.map(item => (
              <Link key={item.path} to={item.path} onClick={() => setMenuOpen(false)}
                className={`block py-3 nav-link ${location.pathname === item.path ? 'text-eco-500' : ''}`}>
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
