import { Trash2 } from 'lucide-react'

export default function FoodCard({ food, onDelete }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
      <div className="flex items-center gap-2.5">
        <span className="text-2xl">{food.image || '🍽️'}</span>
        <div>
          <div className="text-sm font-medium text-gray-800">{food.name}</div>
          <div className="text-xs text-gray-400">{food.unit}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-green-600">{Math.round(food.calories)} kcal</span>
        {onDelete && (
          <button onClick={() => onDelete(food.id)} className="text-gray-300 hover:text-red-400 transition-colors">
            <Trash2 size={15} />
          </button>
        )}
      </div>
    </div>
  )
}
