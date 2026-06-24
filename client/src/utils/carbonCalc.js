// Emission factors (kg CO2e per unit)
export const EMISSION_FACTORS = {
  transport: {
    car_petrol: 0.171,      // per km
    car_diesel: 0.168,
    car_electric: 0.053,
    car_hybrid: 0.106,
    motorcycle: 0.114,
    bus: 0.089,
    train: 0.041,
    subway: 0.028,
    flight_short: 0.255,    // per km
    flight_medium: 0.195,
    flight_long: 0.150,
  },
  home: {
    electricity: 0.233,     // per kWh (global avg)
    natural_gas: 2.04,      // per m3
    heating_oil: 2.52,      // per litre
    solar: 0.041,           // per kWh
    wood_pellet: 0.039,     // per kg
  },
  diet: {
    beef: 27.0,             // per kg of food
    lamb: 39.2,
    pork: 12.1,
    chicken: 6.9,
    fish: 6.1,
    eggs: 4.8,
    dairy: 3.2,
    vegetables: 2.0,
    grains: 1.4,
    fruits: 1.1,
  },
  shopping: {
    clothing: 20.0,         // per item
    electronics: 70.0,      // per item
    furniture: 150.0,       // per item
    online_delivery: 0.5,   // per package
  }
}

export function calculateTransportEmissions(data) {
  const {
    carType = 'none', carKmPerWeek = 0,
    motorKmPerWeek = 0,
    busHoursPerWeek = 0, trainHoursPerWeek = 0,
    flightsPerYear = 0, flightType = 'short'
  } = data

  let annual = 0
  if (carType !== 'none') {
    annual += (carKmPerWeek * 52) * (EMISSION_FACTORS.transport[`car_${carType}`] || 0.171)
  }
  annual += (motorKmPerWeek * 52) * EMISSION_FACTORS.transport.motorcycle
  annual += (busHoursPerWeek * 52 * 40) * EMISSION_FACTORS.transport.bus
  annual += (trainHoursPerWeek * 52 * 80) * EMISSION_FACTORS.transport.train
  annual += flightsPerYear * 800 * EMISSION_FACTORS.transport[`flight_${flightType}`]

  return Math.round(annual)
}

export function calculateHomeEmissions(data) {
  const {
    electricityKwh = 0, energySource = 'grid',
    gasM3 = 0, numPeople = 1
  } = data

  let annual = 0
  const factor = energySource === 'solar' ? EMISSION_FACTORS.home.solar : EMISSION_FACTORS.home.electricity
  annual += (electricityKwh / numPeople) * factor
  annual += gasM3 * EMISSION_FACTORS.home.natural_gas

  return Math.round(annual)
}

export function calculateDietEmissions(data) {
  const {
    beefMealsPerWeek = 0, chickenMealsPerWeek = 0,
    fishMealsPerWeek = 0, dairyServingsPerDay = 0,
    dietType = 'omnivore'
  } = data

  const portionKg = 0.15
  let annual = 0

  annual += beefMealsPerWeek * 52 * portionKg * EMISSION_FACTORS.diet.beef
  annual += chickenMealsPerWeek * 52 * portionKg * EMISSION_FACTORS.diet.chicken
  annual += fishMealsPerWeek * 52 * portionKg * EMISSION_FACTORS.diet.fish
  annual += dairyServingsPerDay * 365 * 0.2 * EMISSION_FACTORS.diet.dairy

  if (dietType === 'vegan') annual *= 0.5
  if (dietType === 'vegetarian') annual *= 0.7

  return Math.round(annual)
}

export function calculateShoppingEmissions(data) {
  const {
    clothingItemsPerYear = 0,
    electronicsPerYear = 0,
    onlineOrdersPerMonth = 0
  } = data

  let annual = 0
  annual += clothingItemsPerYear * EMISSION_FACTORS.shopping.clothing
  annual += electronicsPerYear * EMISSION_FACTORS.shopping.electronics
  annual += onlineOrdersPerMonth * 12 * EMISSION_FACTORS.shopping.online_delivery

  return Math.round(annual)
}

export function calculateTotalFootprint(formData) {
  const transport = calculateTransportEmissions(formData.transport || {})
  const home = calculateHomeEmissions(formData.home || {})
  const diet = calculateDietEmissions(formData.diet || {})
  const shopping = calculateShoppingEmissions(formData.shopping || {})
  const total = transport + home + diet + shopping

  return {
    transport, home, diet, shopping, total,
    breakdown: [
      { name: 'Transport', value: transport, color: '#22c55e' },
      { name: 'Home', value: home, color: '#16a34a' },
      { name: 'Diet', value: diet, color: '#4ade80' },
      { name: 'Shopping', value: shopping, color: '#86efac' },
    ]
  }
}

export function getSustainabilityScore(totalKgCO2) {
  // Global avg ~7000kg, low carbon ~2000kg
  if (totalKgCO2 <= 1000) return 100
  if (totalKgCO2 <= 2000) return 90
  if (totalKgCO2 <= 3000) return 75
  if (totalKgCO2 <= 5000) return 60
  if (totalKgCO2 <= 7000) return 45
  if (totalKgCO2 <= 10000) return 30
  return 15
}

export function getScoreLabel(score) {
  if (score >= 80) return { label: 'Climate Champion', color: 'text-eco-400' }
  if (score >= 60) return { label: 'Eco Conscious', color: 'text-green-400' }
  if (score >= 40) return { label: 'Making Progress', color: 'text-yellow-400' }
  if (score >= 20) return { label: 'Needs Improvement', color: 'text-orange-400' }
  return { label: 'High Impact', color: 'text-red-400' }
}

export function generateMonthlyTrend(total) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const base = total / 12
  return months.map((month, i) => ({
    month,
    emissions: Math.round(base * (0.85 + Math.random() * 0.35)),
    target: Math.round(base * 0.7)
  }))
}

export function simulateScenario(footprint, scenario) {
  const { total, transport, home, diet, shopping } = footprint
  switch (scenario) {
    case 'ev':
      return { saved: Math.round(transport * 0.65), newTotal: total - Math.round(transport * 0.65) }
    case 'no_flights':
      return { saved: Math.round(transport * 0.4), newTotal: total - Math.round(transport * 0.4) }
    case 'solar':
      return { saved: Math.round(home * 0.7), newTotal: total - Math.round(home * 0.7) }
    case 'plant_based':
      return { saved: Math.round(diet * 0.5), newTotal: total - Math.round(diet * 0.5) }
    default:
      return { saved: 0, newTotal: total }
  }
}
