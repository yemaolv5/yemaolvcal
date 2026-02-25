import { useState } from 'react'
import { Search as SearchIcon, X, Camera } from 'lucide-react'
import { foodDatabase } from '../data/foodDatabase'
import FoodDetail from './FoodDetail'
import ImageUpload from './ImageUpload'

const CATEGORIES = ['全部', '主食', '蔬菜', '肉类', '水果', '乳制品', '零食', '饮品']

export default function Search({ mealType, onAdd, onClose, apiKey }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('全部')
  const [selected, setSelected] = useState(null)
  const [showCamera, setShowCamera] = useState(false)

  const filtered = foodDatabase.filter(f => {
    const matchCat = category === '全部' || f.category === category
    const matchQ = !query || f.name.includes(query)
    return matchCat && matchQ
  })

  if (showCamera) {
    return <ImageUpload mealType={mealType} onAdd={onAdd} onClose={() => setShowCamera(false)} apiKey={apiKey} />
  }

  if (selected) {
    return <FoodDetail food={selected} mealType={mealType} onConfirm={onAdd} onClose={() => setSelected(null)} />
  }

  return (
    <div className="fixed inset-0 bg-white z-40 flex flex-col">
      {/* 顶部搜索栏 */}
      <div className="px-4 pt-12 pb-3 bg-white shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-2xl px-3 py-2.5">
            <SearchIcon size={16} className="text-gray-400" />
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="搜索食物..."
              className="flex-1 bg-transparent text-sm outline-none text-gray-700"
            />
            {query && <button onClick={() => setQuery('')}><X size={14} className="text-gray-400" /></button>}
          </div>
          <button
            onClick={() => setShowCamera(true)}
            className="w-10 h-10 bg-green-500 rounded-2xl flex items-center justify-center text-white"
          >
            <Camera size={18} />
          </button>
          <button onClick={onClose} className="text-gray-500 text-sm font-medium px-1">取消</button>
        </div>

        {/* 分类 Tab */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 食物列表 */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {filtered.length === 0 ? (
          <div className="text-center text-gray-400 text-sm mt-12">没有找到相关食物</div>
        ) : (
          filtered.map(food => (
            <button
              key={food.id}
              onClick={() => setSelected(food)}
              className="w-full flex items-center justify-between py-3 border-b border-gray-50 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{food.image}</span>
                <div>
                  <div className="text-sm font-medium text-gray-800">{food.name}</div>
                  <div className="text-xs text-gray-400">{food.unit} · {food.category}</div>
                </div>
              </div>
              <span className="text-sm font-semibold text-green-600">{food.calories} kcal</span>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
