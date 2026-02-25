import { useState } from 'react'
import { X, Minus, Plus } from 'lucide-react'

export default function FoodDetail({ food, mealType, onConfirm, onClose }) {
  const [servings, setServings] = useState(1)

  const scaled = {
    calories: Math.round(food.calories * servings),
    carbs: +(food.carbs * servings).toFixed(1),
    protein: +(food.protein * servings).toFixed(1),
    fat: +(food.fat * servings).toFixed(1),
  }

  const handleConfirm = () => {
    onConfirm(mealType, {
      ...food,
      ...scaled,
      unit: servings === 1 ? food.unit : `${servings}x ${food.unit}`,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end z-50" onClick={onClose}>
      <div
        className="bg-white w-full rounded-t-3xl p-6 pb-8"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{food.image || '🍽️'}</span>
            <div>
              <div className="font-bold text-gray-800 text-lg">{food.name}</div>
              <div className="text-xs text-gray-400">{food.unit}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={22} />
          </button>
        </div>

        {/* 营养信息 */}
        <div className="grid grid-cols-4 gap-2 mb-5">
          {[
            { label: '热量', value: scaled.calories, unit: 'kcal', color: 'text-green-600' },
            { label: '碳水', value: scaled.carbs, unit: 'g', color: 'text-blue-500' },
            { label: '蛋白质', value: scaled.protein, unit: 'g', color: 'text-orange-500' },
            { label: '脂肪', value: scaled.fat, unit: 'g', color: 'text-yellow-500' },
          ].map(item => (
            <div key={item.label} className="bg-gray-50 rounded-xl p-2.5 text-center">
              <div className={`font-bold text-sm ${item.color}`}>{item.value}</div>
              <div className="text-xs text-gray-400">{item.unit}</div>
              <div className="text-xs text-gray-500 mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>

        {/* 份量选择 */}
        <div className="flex items-center justify-between mb-5 bg-gray-50 rounded-2xl p-3">
          <span className="text-sm text-gray-600">份量</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setServings(s => Math.max(0.5, +(s - 0.5).toFixed(1)))}
              className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600"
            >
              <Minus size={16} />
            </button>
            <span className="font-bold text-gray-800 w-8 text-center">{servings}</span>
            <button
              onClick={() => setServings(s => +(s + 0.5).toFixed(1))}
              className="w-8 h-8 rounded-full bg-green-500 shadow-sm flex items-center justify-center text-white"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full bg-green-500 text-white font-semibold py-3.5 rounded-2xl hover:bg-green-600 transition-colors"
        >
          添加到{mealType === 'breakfast' ? '早餐' : mealType === 'lunch' ? '午餐' : mealType === 'dinner' ? '晚餐' : '零食'}
        </button>
      </div>
    </div>
  )
}
