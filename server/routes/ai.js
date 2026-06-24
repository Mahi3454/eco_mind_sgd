const express = require('express')
const auth = require('../middleware/auth')
const router = express.Router()
let OpenAI
try { OpenAI = require('openai') } catch {}

const getOpenAIClient = () => {
  if (!OpenAI || !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('your-')) return null
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
}

const SYSTEM_PROMPT = `You are EcoMind AI, an empathetic and knowledgeable climate coach. 
You help users understand and reduce their carbon footprint through actionable, science-based advice.
You are aligned with UN SDG 13 Climate Action and the Paris Agreement's 1.5°C target.
Be concise, warm, and practical. Reference the user's specific footprint data when provided.
Keep responses under 200 words unless the user asks for more detail.`

async function callOpenAI(messages, footprint) {
  const client = getOpenAIClient()
  if (!client) throw new Error('OpenAI not configured')

  const systemWithData = footprint
    ? `${SYSTEM_PROMPT}\n\nUser's current carbon footprint:\n- Total: ${(footprint.total/1000).toFixed(1)}t CO₂/year\n- Transport: ${(footprint.transport/1000).toFixed(1)}t\n- Home: ${(footprint.home/1000).toFixed(1)}t\n- Diet: ${(footprint.diet/1000).toFixed(1)}t\n- Shopping: ${(footprint.shopping/1000).toFixed(1)}t\nGlobal average is 7t. Paris target is 2t.`
    : SYSTEM_PROMPT

  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: systemWithData }, ...messages],
    max_tokens: 400,
    temperature: 0.7,
  })
  return res.choices[0].message.content
}

async function callHuggingFace(messages) {
  if (!process.env.HUGGINGFACE_API_KEY || process.env.HUGGINGFACE_API_KEY.includes('your-')) {
    throw new Error('HuggingFace not configured')
  }
  const axios = require('axios')
  const lastMsg = messages[messages.length - 1]?.content || ''
  const prompt = `You are an eco climate assistant. Answer briefly and helpfully: ${lastMsg}`

  const res = await axios.post(
    'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
    { inputs: prompt, parameters: { max_new_tokens: 200, temperature: 0.7 } },
    { headers: { Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}` } }
  )
  return res.data[0]?.generated_text?.replace(prompt, '').trim() || 'I can help you reduce your carbon footprint! Try reducing meat consumption, switching to public transport, or using renewable energy.'
}

function getFallbackReply(message) {
  const msg = message.toLowerCase()
  if (msg.includes('transport') || msg.includes('car') || msg.includes('ev')) {
    return "Switching to an EV or using public transport is one of the most impactful changes you can make. EVs reduce transport emissions by ~65% compared to petrol cars. Even reducing one car trip per day adds up significantly!"
  }
  if (msg.includes('diet') || msg.includes('food') || msg.includes('meat') || msg.includes('beef')) {
    return "Your diet is a powerful lever! Beef produces ~27kg CO₂ per kg of food, while vegetables produce ~2kg. Reducing beef to once a week and trying plant-based alternatives can cut your diet footprint by 30-50%."
  }
  if (msg.includes('solar') || msg.includes('energy') || msg.includes('electricity')) {
    return "Solar panels typically offset 70-90% of household electricity use. Combined with an EV, you can dramatically cut your emissions. Many countries offer incentives making the payback period just 5-8 years."
  }
  if (msg.includes('flight') || msg.includes('travel') || msg.includes('airplane')) {
    return "Aviation is one of the highest-impact activities. One return transatlantic flight can emit as much CO₂ as 3 months of driving. Consider video calls for business, train travel for shorter distances, and carbon offsetting when you must fly."
  }
  return "Great question! Some high-impact actions: (1) Reduce beef consumption — huge CO₂ savings, (2) Switch to renewable energy, (3) Use public transport or EVs, (4) Reduce flights. Would you like me to dive deeper into any of these?"
}

// Chat endpoint
router.post('/chat', auth, async (req, res) => {
  try {
    const { messages, userFootprint } = req.body
    if (!messages?.length) return res.status(400).json({ message: 'Messages required' })

    // Update chat count
    req.user.chatCount = (req.user.chatCount || 0) + 1
    await req.user.save()

    let reply
    try {
      reply = await callOpenAI(messages, userFootprint)
    } catch {
      try {
        reply = await callHuggingFace(messages)
      } catch {
        const lastMsg = messages[messages.length - 1]?.content || ''
        reply = getFallbackReply(lastMsg)
      }
    }

    res.json({ reply })
  } catch (err) {
    res.status(500).json({ message: 'AI service error', error: err.message })
  }
})

// Recommendations
router.post('/recommendations', auth, async (req, res) => {
  try {
    const { footprintData } = req.body
    const recs = [
      { priority: 'high', action: 'Switch to electric vehicle', saving: Math.round((footprintData?.transport || 2000) * 0.65), category: 'transport' },
      { priority: 'high', action: 'Install solar panels', saving: Math.round((footprintData?.home || 1500) * 0.7), category: 'home' },
      { priority: 'medium', action: 'Adopt plant-based diet', saving: Math.round((footprintData?.diet || 1000) * 0.5), category: 'diet' },
      { priority: 'medium', action: 'Reduce flights by 50%', saving: Math.round((footprintData?.transport || 2000) * 0.3), category: 'transport' },
      { priority: 'low', action: 'Buy second-hand clothing', saving: Math.round((footprintData?.shopping || 500) * 0.4), category: 'shopping' },
    ]
    res.json({ recommendations: recs })
  } catch (err) {
    res.status(500).json({ message: 'Failed to get recommendations' })
  }
})

// Scenario analysis
router.post('/scenario', auth, async (req, res) => {
  try {
    const { scenario, footprintData } = req.body
    const scenarioMap = {
      ev: { title: 'Switch to Electric Vehicle', reduction: 0.65, category: 'transport', description: 'EVs emit ~65% less CO₂ than petrol cars when charged on a typical grid, and even more on renewable energy.' },
      no_flights: { title: 'Reduce Flights by 50%', reduction: 0.4, category: 'transport', description: 'Aviation is highly carbon-intensive. Cutting flights in half significantly reduces your transport footprint.' },
      solar: { title: 'Install Solar Panels', reduction: 0.7, category: 'home', description: 'Solar panels can offset 70-90% of your electricity use, dramatically reducing your home energy footprint.' },
      plant_based: { title: 'Adopt Plant-Based Diet', reduction: 0.5, category: 'diet', description: 'Animal products, especially beef, are highly emission-intensive. A plant-based diet can cut food emissions by 50%.' },
    }
    const s = scenarioMap[scenario] || scenarioMap.ev
    const categoryEmission = footprintData?.[s.category] || 2000
    const saved = Math.round(categoryEmission * s.reduction)
    res.json({ analysis: { ...s, saved, newTotal: (footprintData?.total || 7000) - saved } })
  } catch (err) {
    res.status(500).json({ message: 'Scenario analysis failed' })
  }
})

module.exports = router
