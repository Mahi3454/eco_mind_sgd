export const BADGES = [
  {
    id: 'first_calc',
    name: 'Carbon Explorer',
    description: 'Completed your first carbon footprint calculation',
    icon: '🌱',
    color: 'from-eco-600 to-eco-400',
    xp: 50,
    condition: (stats) => stats.calculationsCount >= 1,
  },
  {
    id: 'streak_7',
    name: '7-Day Streak',
    description: 'Logged your footprint for 7 consecutive days',
    icon: '🔥',
    color: 'from-orange-600 to-yellow-400',
    xp: 100,
    condition: (stats) => stats.streak >= 7,
  },
  {
    id: 'low_carbon',
    name: 'Low Carbon Hero',
    description: 'Achieved a footprint below 3,000 kg CO₂ annually',
    icon: '🏆',
    color: 'from-yellow-600 to-yellow-400',
    xp: 200,
    condition: (stats) => stats.lastFootprint?.total < 3000,
  },
  {
    id: 'chat_5',
    name: 'Climate Student',
    description: 'Had 5+ conversations with the AI Climate Coach',
    icon: '🤖',
    color: 'from-blue-600 to-cyan-400',
    xp: 75,
    condition: (stats) => stats.chatCount >= 5,
  },
  {
    id: 'score_80',
    name: 'Eco Champion',
    description: 'Achieved a sustainability score of 80 or above',
    icon: '⭐',
    color: 'from-eco-700 to-eco-300',
    xp: 300,
    condition: (stats) => stats.sustainabilityScore >= 80,
  },
  {
    id: 'reduced_10',
    name: 'Impact Reducer',
    description: 'Reduced emissions by 10% from your baseline',
    icon: '📉',
    color: 'from-purple-600 to-pink-400',
    xp: 150,
    condition: (stats) => stats.reductionPercent >= 10,
  },
  {
    id: 'ev_scenario',
    name: 'Future Driver',
    description: 'Explored the EV switch scenario',
    icon: '⚡',
    color: 'from-cyan-600 to-blue-400',
    xp: 50,
    condition: (stats) => stats.scenariosExplored?.includes('ev'),
  },
  {
    id: 'solar_scenario',
    name: 'Sun Powered',
    description: 'Explored the solar energy scenario',
    icon: '☀️',
    color: 'from-yellow-500 to-orange-400',
    xp: 50,
    condition: (stats) => stats.scenariosExplored?.includes('solar'),
  },
]

export function checkBadges(stats, earnedIds = []) {
  return BADGES.map(badge => ({
    ...badge,
    earned: earnedIds.includes(badge.id) || badge.condition(stats),
  }))
}

export function calculateLevel(xp) {
  const level = Math.floor(xp / 100) + 1
  const progress = (xp % 100)
  return { level, progress, nextLevelXp: 100 }
}
