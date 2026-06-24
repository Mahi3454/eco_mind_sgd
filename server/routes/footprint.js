const express = require('express')
const Footprint = require('../models/Footprint')
const auth = require('../middleware/auth')
const router = express.Router()

// Save footprint
router.post('/', auth, async (req, res) => {
  try {
    const { total, transport, home, diet, shopping, breakdown, rawData } = req.body
    const fp = await Footprint.create({ user: req.user._id, total, transport, home, diet, shopping, breakdown, rawData })
    res.status(201).json({ footprint: fp })
  } catch (err) {
    res.status(500).json({ message: 'Failed to save footprint', error: err.message })
  }
})

// Get latest footprint
router.get('/latest', auth, async (req, res) => {
  try {
    const fp = await Footprint.findOne({ user: req.user._id }).sort({ createdAt: -1 })
    res.json({ footprint: fp })
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch footprint' })
  }
})

// Get all footprints (history)
router.get('/history', auth, async (req, res) => {
  try {
    const fps = await Footprint.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(12)
    res.json({ footprints: fps })
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch history' })
  }
})

module.exports = router
