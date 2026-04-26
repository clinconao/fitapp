import { useState, useCallback } from 'react'

const initialState = {
  name: 'Claudio',
  goal: 1992,
  weight: 112,
  height: 181,
  imc: 34.2,
  consumed: 0,
  burned: 0,
  meals: [],
  mealType: 'desayuno',
  sleepH: 8,
  sleepData: [6.5, 7.2, 8, 7.5, 6, 7.8, 8],
  calWeek: [1800, 2100, 1750, 1920, 0, 0, 0],
  accent: '#4ade80',
  bg: '#0f1117',
  s1: '#1a1d27',
}

export function useStore() {
  const [state, setState] = useState(initialState)

  const update = useCallback((patch) => {
    setState(prev => ({ ...prev, ...patch }))
  }, [])

  const addMeal = useCallback((name, cals, type) => {
    const time = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    setState(prev => ({
      ...prev,
      meals: [...prev.meals, { name, cals, type, time }],
      consumed: prev.consumed + cals,
    }))
  }, [])

  const deleteMeal = useCallback((idx) => {
    setState(prev => ({
      ...prev,
      consumed: Math.max(0, prev.consumed - prev.meals[idx].cals),
      meals: prev.meals.filter((_, i) => i !== idx),
    }))
  }, [])

  const clearMeals = useCallback(() => {
    setState(prev => ({ ...prev, meals: [], consumed: 0 }))
  }, [])

  const addBurn = useCallback((cals) => {
    setState(prev => ({ ...prev, burned: prev.burned + cals }))
  }, [])

  const setSleep = useCallback((hours) => {
    setState(prev => ({
      ...prev,
      sleepH: hours,
      sleepData: [...prev.sleepData.slice(0, 6), hours],
    }))
  }, [])

  const setAccent = useCallback((color) => {
    document.documentElement.style.setProperty('--acc', color)
    setState(prev => ({ ...prev, accent: color }))
  }, [])

  const setBg = useCallback((bg, s1) => {
    document.documentElement.style.setProperty('--bg', bg)
    document.documentElement.style.setProperty('--s1', s1)
    document.documentElement.style.setProperty('--s2', s1 + 'cc')
    setState(prev => ({ ...prev, bg, s1 }))
  }, [])

  return { state, update, addMeal, deleteMeal, clearMeals, addBurn, setSleep, setAccent, setBg }
}
