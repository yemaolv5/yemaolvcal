export default function MacroCard({ label, current, target, color, unit = 'g' }) {
  const pct = Math.min((current / target) * 100, 100)
  return (
    <div className="bg-white rounded-2xl p-3 flex-1 shadow-sm">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-sm font-semibold text-gray-800">
        {Math.round(current)}<span className="text-xs font-normal text-gray-400">/{target}{unit}</span>
      </div>
      <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
