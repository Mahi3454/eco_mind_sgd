require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const mongoose = require('mongoose')
const rateLimit = require('express-rate-limit')
const path = require('path')

const authRoutes = require('./routes/auth')
const footprintRoutes = require('./routes/footprint')
const aiRoutes = require('./routes/ai')
const achievementsRoutes = require('./routes/achievements')

const app = express()
const PORT = process.env.PORT || 5000

// Security middleware
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({ origin: process.env.NODE_ENV === 'production' ? false : '*' }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, message: 'Too many requests' })
const aiLimiter = rateLimit({ windowMs: 60 * 1000, max: 20, message: 'AI rate limit exceeded' })
app.use('/api/', limiter)
app.use('/api/ai/', aiLimiter)

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/footprint', footprintRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/achievements', achievementsRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), env: process.env.NODE_ENV })
})

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')))
  app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../client/dist/index.html')))
}

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' })
})

// Connect MongoDB and start
const startServer = async () => {
  try {
    if (process.env.MONGODB_URI && !process.env.MONGODB_URI.includes('localhost')) {
      await mongoose.connect(process.env.MONGODB_URI)
      console.log('✅ MongoDB connected')
    } else {
      try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecomind')
        console.log('✅ MongoDB connected (local)')
      } catch {
        console.warn('⚠️  MongoDB not available — running without persistence')
      }
    }
    app.listen(PORT, () => {
      console.log(`🌱 EcoMind server running on http://localhost:${PORT}`)
      console.log(`   OpenAI: ${process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY.includes('your-') ? '✅ configured' : '❌ not configured (using fallback)'}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err)
    process.exit(1)
  }
}

startServer()
