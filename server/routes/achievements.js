const express = require('express')
const auth = require('../middleware/auth')
const router = express.Router()

router.get('/', auth, async (req, res) => {
  try {
    res.json({ earned: req.user.earnedBadges || [] })
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch achievements' })
  }
})

router.post('/earn', auth, async (req, res) => {
  try {
    const { badgeId } = req.body
    if (!req.user.earnedBadges.includes(badgeId)) {
      req.user.earnedBadges.push(badgeId)
      await req.user.save()
    }
    res.json({ earned: req.user.earnedBadges })
  } catch (err) {
    res.status(500).json({ message: 'Failed to update achievement' })
  }
})

module.exports = router
