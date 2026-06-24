const express = require('express')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')
const router = express.Router()

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' })
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' })
    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ message: 'Email already registered' })
    const user = await User.create({ name, email, password })
    const token = signToken(user._id)
    res.status(201).json({ token, user: user.toSafeObject() })
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' })
    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }
    // Update streak
    const now = new Date()
    const lastActive = new Date(user.lastActive)
    const daysDiff = Math.floor((now - lastActive) / (1000 * 60 * 60 * 24))
    if (daysDiff === 1) user.streak += 1
    else if (daysDiff > 1) user.streak = 1
    user.lastActive = now
    await user.save()
    const token = signToken(user._id)
    res.json({ token, user: user.toSafeObject() })
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message })
  }
})

// Get current user
router.get('/me', auth, (req, res) => {
  res.json({ user: req.user.toSafeObject() })
})

// Update profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, email } = req.body
    const user = await User.findByIdAndUpdate(req.user._id, { name, email }, { new: true })
    res.json({ user: user.toSafeObject() })
  } catch (err) {
    res.status(500).json({ message: 'Update failed' })
  }
})

module.exports = router
