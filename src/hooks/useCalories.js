import { useState, useEffect, useCallback } from 'react'
import { getMeals, saveMeal, deleteMeal, getUserProfile } from '../utils/storage'

const TODAY = new Date().toISOString().split('T')[0]

export function useCalories(date = TODAY) {
  const [meals, setMeals] = useState(() => getMeals(date))
  const [profile, setProfile] = useState(() => getUserProfile())

  useEffect(() => {
    setMeals(getMeals(date))
  }, [date])

  const addFood = useCallback((mealType, food) => {
    const entry = {
      id: Date.now(),
      mealType,
      ...food,
      addedAt: new Date().toISOString(),
    }
    saveMeal(date, entry)
    setMeals(prev => [...prev, entry])
  }, [date])

  const removeFood = useCallback((id) => {
    deleteMeal(date, id)
    setMeals(prev => prev.filter(m => m.id !== id))
  }, [date])

  const totals = meals.reduce((acc, m) => ({
    calories: acc.calories + (m.calories || 0),
    carbs: acc.carbs + (m.carbs || 0),
    protein: acc.protein + (m.protein || 0),
    fat: acc.fat + (m.fat || 0),
  }), { calories: 0, carbs: 0, protein: 0, fat: 0 })

  const byMealType = (type) => meals.filter(m => m.mealType === type)

  return { meals, totals, profile, setProfile, addFood, removeFood, byMealType }
}
