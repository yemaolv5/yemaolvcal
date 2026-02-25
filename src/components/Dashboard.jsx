import CircularProgress from './CircularProgress'
import MacroCard from './MacroCard'
import MealSection from './MealSection'

export default function Dashboard({ totals, profile, byMealType, onAddFood, onRemoveFood }) {
  const remaining = Math.max(profile.targetCalories - totals.calories, 0)
  const pct = Math.round((totals.calories / profile.targetCalories) * 100)

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* 顶部问候 */}
      <div className="px-5 pt-12 pb-4">
        <div className="text-gray-400 text-sm">今日摄入</div>
        <div className="text-2xl font-bold text-gray-800">{profile.name} 的热量日记</div>
      </div>

      {/* 圆形进度卡片 */}
      <div className="mx-4 bg-white rounded-3xl shadow-sm p-5 mb-4">
        <div className="flex items-center justify-between">
          <div className="relative flex items-center justify-center">
            <CircularProgress value={totals.calories} max={profile.targetCalories} size={140} strokeWidth={12} />
            <div className="absolute text-center">
              <div className="text-2xl font-bold text-gray-800">{Math.round(totals.calories)}</div>
              <div className="text-xs text-gray-400">kcal</div>
            </div>
          </div>
          <div className="flex-1 ml-5 space-y-3">
            <div>
              <div className="text-xs text-gray-400">目标</div>
              <div className="text-lg font-bold text-gray-700">{profile.targetCalories} <span className="text-xs font-normal">kcal</span></div>
            </div>
            <div>
              <div className="text-xs text-gray-400">剩余</div>
              <div className="text-lg font-bold text-green-600">{remaining} <span className="text-xs font-normal">kcal</span></div>
            </div>
            <div>
              <div className="text-xs text-gray-400">完成度</div>
              <div className="text-lg font-bold text-gray-700">{pct}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* 宏量营养素 */}
      <div className="mx-4 flex gap-2 mb-4">
        <MacroCard label="碳水" current={totals.carbs} target={profile.targetCarbs} color="#3b82f6" />
        <MacroCard label="蛋白质" current={totals.protein} target={profile.targetProtein} color="#f97316" />
        <MacroCard label="脂肪" current={totals.fat} target={profile.targetFat} color="#eab308" />
      </div>

      {/* 餐食记录 */}
      <div className="mx-4">
        {['breakfast', 'lunch', 'dinner', 'snack'].map(type => (
          <MealSection
            key={type}
            type={type}
            foods={byMealType(type)}
            onAdd={onAddFood}
            onDelete={onRemoveFood}
          />
        ))}
      </div>
    </div>
  )
}
