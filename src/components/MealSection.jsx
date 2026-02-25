import { useState } from 'react'
import { ChevronDown, ChevronUp, Plus } from 'lucide-react'
import FoodCard from './FoodCard'

const MEAL_LABELS = { breakfast: '早餐', lunch: '午餐', dinner: '晚餐', snack: '零食' }
const MEAL_ICONS = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' }

export default function MealSection({ type, foods, onAdd, onDelete }) {
  const [expanded, setExpanded] = useState(true)
  const total = foods.reduce((s, f) => s + (f.calories || 0), 0)

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-3">
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer"
        onClick={() => setExpanded(e => !e)}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{MEAL_ICONS[type]}</span>
          <span className="font-semibold text-gray-700">{MEAL_LABELS[type]}</span>
          <span className="text-xs text-gray-400 ml-1">{Math.round(total)} kcal</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={e => { e.stopPropagation(); onAdd(type) }}
            className="w-7 h-7 rounded-full bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-100 transition-colors"
          >
            <Plus size={16} />
          </button>
          {expanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
        </div>
      </div>
      {expanded && (
        <div className="px-4 pb-2">
          {foods.length === 0 ? (
            <div className="text-xs text-gray-300 py-2 text-center">点击 + 添加食物</div>
          ) : (
            foods.map(f => <FoodCard key={f.id} food={f} onDelete={onDelete} />)
          )}
        </div>
      )}
    </div>
  )
}
