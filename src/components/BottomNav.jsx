import { Home, TrendingUp, User } from 'lucide-react'

const tabs = [
  { id: 'dashboard', label: '首页', icon: Home },
  { id: 'progress', label: '进度', icon: TrendingUp },
  { id: 'profile', label: '我的', icon: User },
]

export default function BottomNav({ active, onChange }) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-gray-100 flex z-30">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
            active === id ? 'text-green-500' : 'text-gray-400'
          }`}
        >
          <Icon size={22} strokeWidth={active === id ? 2.5 : 1.8} />
          <span className="text-xs font-medium">{label}</span>
        </button>
      ))}
    </div>
  )
}
