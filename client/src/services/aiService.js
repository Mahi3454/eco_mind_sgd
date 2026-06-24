import api from './api'

export async function sendChatMessage(messages, userFootprint) {
  const res = await api.post('/ai/chat', { messages, userFootprint })
  return res.data.reply
}

export async function getRecommendations(footprintData) {
  const res = await api.post('/ai/recommendations', { footprintData })
  return res.data.recommendations
}

export async function getScenarioAnalysis(scenario, footprintData) {
  const res = await api.post('/ai/scenario', { scenario, footprintData })
  return res.data.analysis
}
