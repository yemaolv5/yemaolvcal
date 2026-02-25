import { useState } from 'react'
import Dashboard from './components/Dashboard'
import Search from './components/Search'
import Progress from './components/Progress'
import Profile from './components/Profile'
import BottomNav from './components/BottomNav'
import { useCalories } from './hooks/useCalories'

export default function App() {
  const [tab, setTab] = useState('dashboard')
  const [searchState, setSearchState] = useState(null) // { mealType }
  const { totals, profile, setProfile, addFood, removeFood, byMealType } = useCalories()
  const apiKey = localStorage.getItem('yemaolvcal_apikey') || ''

  const handleAddFood = (mealType, food) => {
    addFood(mealType, food)
    setSearchState(null)
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#f0fdf4]">
      {tab === 'dashboard' && (
        <Dashboard
          totals={totals}
          profile={profile}
          byMealType={byMealType}
          onAddFood={(mealType) => setSearchState({ mealType })}
          onRemoveFood={removeFood}
        />
      )}
      {tab === 'progress' && <Progress profile={profile} />}
      {tab === 'profile' && (
        <Profile
          profile={profile}
          onUpdate={(updated) => setProfile(updated)}
        />
      )}

      <BottomNav active={tab} onChange={setTab} />

      {searchState && (
        <Search
          mealType={searchState.mealType}
          onAdd={handleAddFood}
          onClose={() => setSearchState(null)}
          apiKey={apiKey}
        />
      )}
    </div>
  )
}
