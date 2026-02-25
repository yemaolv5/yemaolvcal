import { getWeekMeals } from '../utils/storage'

export default function Progress({ profile }) {
  const weekData = getWeekMeals()
  const maxVal = Math.max(...weekData.map(d => d.total), profile.targetCalories)

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4 pt-12">
      <div className="text-2xl font-bold text-gray-800 mb-1">进度统计</div>
      <div className="text-sm text-gray-400 mb-5">近7天热量摄入</div>

      {/* 柱状图 */}
      <div className="bg-white rounded-3xl shadow-sm p-5 mb-4">
        <div className="flex items-end justify-between gap-2 h-40">
          {weekData.map((day, i) => {
            const pct = maxVal > 0 ? (day.total / maxVal) * 100 : 0
            const isToday = i === weekData.length - 1
            const overTarget = day.total > profile.targetCalories
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-xs text-gray-400 font-medium">
                  {day.total > 0 ? Math.round(day.total) : ''}
                </div>
                <div className="w-full flex items-end" style={{ height: '100px' }}>
                  <div
                    className="w-full rounded-t-lg transition-all duration-500"
                    style={{
                      height: `${Math.max(pct, day.total > 0 ? 4 : 0)}%`,
                      backgroundColor: overTarget ? '#f97316' : isToday ? '#22c55e' : '#bbf7d0',
                    }}
                  />
                </div>
                <div className={`text-xs font-medium ${isToday ? 'text-green-600' : 'text-gray-400'}`}>
                  {day.label}
                </div>
              </div>
            )
          })}
        </div>

        {/* 目标线说明 */}
        <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-50">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-green-400" />
            <span className="text-xs text-gray-500">今日</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-green-200" />
            <span className="text-xs text-gray-500">其他天</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-orange-400" />
            <span className="text-xs text-gray-500">超出目标</span>
          </div>
        </div>
      </div>

      {/* 本周汇总 */}
      <div className="bg-white rounded-3xl shadow-sm p-5">
        <div className="font-semibold text-gray-700 mb-3">本周汇总</div>
        {weekData.filter(d => d.total > 0).length === 0 ? (
          <div className="text-sm text-gray-400 text-center py-4">暂无记录</div>
        ) : (
          weekData.filter(d => d.total > 0).map(day => (
            <div key={day.date} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-600">{day.date}</span>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-semibold ${day.total > profile.targetCalories ? 'text-orange-500' : 'text-green-600'}`}>
                  {Math.round(day.total)} kcal
                </span>
                {day.total > profile.targetCalories && (
                  <span className="text-xs text-orange-400">+{Math.round(day.total - profile.targetCalories)}</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
