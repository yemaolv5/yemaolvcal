const MEALS_KEY = 'yemaolvcal_meals'
const PROFILE_KEY = 'yemaolvcal_profile'

export function getMeals(date) {
  const all = JSON.parse(localStorage.getItem(MEALS_KEY) || '{}')
  return all[date] || []
}

export function saveMeal(date, meal) {
  const all = JSON.parse(localStorage.getItem(MEALS_KEY) || '{}')
  if (!all[date]) all[date] = []
  all[date].push(meal)
  localStorage.setItem(MEALS_KEY, JSON.stringify(all))
}

export function deleteMeal(date, mealId) {
  const all = JSON.parse(localStorage.getItem(MEALS_KEY) || '{}')
  if (!all[date]) return
  all[date] = all[date].filter(m => m.id !== mealId)
  localStorage.setItem(MEALS_KEY, JSON.stringify(all))
}

export function getUserProfile() {
  return JSON.parse(localStorage.getItem(PROFILE_KEY) || JSON.stringify({
    name: 'yemaolv',
    targetCalories: 1800,
    targetCarbs: 225,
    targetProtein: 90,
    targetFat: 60,
  }))
}

export function saveUserProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function getWeekMeals() {
  const all = JSON.parse(localStorage.getItem(MEALS_KEY) || '{}')
  const result = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const date = d.toISOString().split('T')[0]
    const meals = all[date] || []
    const total = meals.reduce((sum, m) => sum + (m.calories || 0), 0)
    result.push({ date, total, label: i === 0 ? '今' : ['日','一','二','三','四','五','六'][d.getDay()] })
  }
  return result
}
