import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Car, Home, UtensilsCrossed, ShoppingBag, ChevronRight, ChevronLeft, Check } from 'lucide-react'
import { calculateTotalFootprint } from '../../utils/carbonCalc'

const STEPS = [
  { id: 'transport', label: 'Transport', icon: Car },
  { id: 'home', label: 'Home Energy', icon: Home },
  { id: 'diet', label: 'Diet', icon: UtensilsCrossed },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
]

function InputField({ label, type = 'number', value, onChange, min = 0, step = 1, options, helper }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-gray-300">{label}</label>
      {options ? (
        <select value={value} onChange={e => onChange(e.target.value)}
          className="input-field bg-dark-300/50 text-white border-white/10">
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : (
        <input type={type} value={value} onChange={e => onChange(Number(e.target.value))}
          min={min} step={step} className="input-field bg-dark-300/50 text-white border-white/10" />
      )}
      {helper && <p className="text-xs text-gray-500">{helper}</p>}
    </div>
  )
}

export default function CarbonCalculator({ onComplete }) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({
    transport: { carType: 'petrol', carKmPerWeek: 100, flightsPerYear: 2, flightType: 'short', busHoursPerWeek: 2 },
    home: { electricityKwh: 300, energySource: 'grid', gasM3: 50, numPeople: 2 },
    diet: { beefMealsPerWeek: 3, chickenMealsPerWeek: 4, fishMealsPerWeek: 2, dairyServingsPerDay: 2, dietType: 'omnivore' },
    shopping: { clothingItemsPerYear: 20, electronicsPerYear: 2, onlineOrdersPerMonth: 8 },
  })

  const update = (section, field, value) => {
    setData(d => ({ ...d, [section]: { ...d[section], [field]: value } }))
  }

  const handleFinish = () => {
    const result = calculateTotalFootprint(data)
    onComplete?.(result, data)
  }

  const StepIcon = STEPS[step].icon

  return (
    <div className="space-y-6">
      {/* Step indicators */}
      <div className="flex items-center gap-2">
        {STEPS.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={s.id} className="flex items-center gap-2">
              <button onClick={() => i < step && setStep(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  i === step ? 'bg-eco-500 text-white' :
                  i < step ? 'bg-eco-500/20 text-eco-400 cursor-pointer hover:bg-eco-500/30' :
                  'bg-white/5 text-gray-500 cursor-default'
                }`}>
                {i < step ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && <div className={`h-px w-4 sm:w-8 ${i < step ? 'bg-eco-500' : 'bg-white/10'}`} />}
            </div>
          )
        })}
      </div>

      {/* Form */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="space-y-4"
        >
          {step === 0 && (
            <>
              <InputField label="Car type" value={data.transport.carType} onChange={v => update('transport','carType',v)}
                options={[{value:'none',label:'No car'},{value:'petrol',label:'Petrol/Gas'},{value:'diesel',label:'Diesel'},{value:'hybrid',label:'Hybrid'},{value:'electric',label:'Electric'}]} />
              {data.transport.carType !== 'none' && (
                <InputField label="Km driven per week" value={data.transport.carKmPerWeek} onChange={v => update('transport','carKmPerWeek',v)} helper="Average weekly distance" />
              )}
              <InputField label="Flights per year" value={data.transport.flightsPerYear} onChange={v => update('transport','flightsPerYear',v)} />
              <InputField label="Average flight type" value={data.transport.flightType} onChange={v => update('transport','flightType',v)}
                options={[{value:'short',label:'Short haul (<3h)'},{value:'medium',label:'Medium haul (3-6h)'},{value:'long',label:'Long haul (>6h)'}]} />
              <InputField label="Bus hours per week" value={data.transport.busHoursPerWeek} onChange={v => update('transport','busHoursPerWeek',v)} step={0.5} />
            </>
          )}

          {step === 1 && (
            <>
              <InputField label="Monthly electricity usage (kWh)" value={data.home.electricityKwh} onChange={v => update('home','electricityKwh',v)} helper="Check your electricity bill" />
              <InputField label="Energy source" value={data.home.energySource} onChange={v => update('home','energySource',v)}
                options={[{value:'grid',label:'Grid (mixed)'},{value:'solar',label:'Solar / Renewable'},{value:'coal',label:'Coal-heavy grid'}]} />
              <InputField label="Monthly natural gas (m³)" value={data.home.gasM3} onChange={v => update('home','gasM3',v)} />
              <InputField label="People in household" value={data.home.numPeople} onChange={v => update('home','numPeople',v)} min={1} />
            </>
          )}

          {step === 2 && (
            <>
              <InputField label="Diet type" value={data.diet.dietType} onChange={v => update('diet','dietType',v)}
                options={[{value:'omnivore',label:'Omnivore'},{value:'flexitarian',label:'Flexitarian'},{value:'vegetarian',label:'Vegetarian'},{value:'vegan',label:'Vegan'}]} />
              <InputField label="Beef meals per week" value={data.diet.beefMealsPerWeek} onChange={v => update('diet','beefMealsPerWeek',v)} />
              <InputField label="Chicken meals per week" value={data.diet.chickenMealsPerWeek} onChange={v => update('diet','chickenMealsPerWeek',v)} />
              <InputField label="Fish meals per week" value={data.diet.fishMealsPerWeek} onChange={v => update('diet','fishMealsPerWeek',v)} />
              <InputField label="Dairy servings per day" value={data.diet.dairyServingsPerDay} onChange={v => update('diet','dairyServingsPerDay',v)} step={0.5} />
            </>
          )}

          {step === 3 && (
            <>
              <InputField label="New clothing items per year" value={data.shopping.clothingItemsPerYear} onChange={v => update('shopping','clothingItemsPerYear',v)} />
              <InputField label="Electronics purchased per year" value={data.shopping.electronicsPerYear} onChange={v => update('shopping','electronicsPerYear',v)} />
              <InputField label="Online deliveries per month" value={data.shopping.onlineOrdersPerMonth} onChange={v => update('shopping','onlineOrdersPerMonth',v)} />
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between pt-2">
        <button onClick={() => setStep(s => s - 1)} disabled={step === 0}
          className="eco-btn-outline flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep(s => s + 1)} className="eco-btn flex items-center gap-2">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button onClick={handleFinish} className="eco-btn flex items-center gap-2">
            <Check className="w-4 h-4" /> Calculate
          </button>
        )}
      </div>
    </div>
  )
}
