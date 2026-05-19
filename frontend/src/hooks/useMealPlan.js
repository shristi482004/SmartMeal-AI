// src/hooks/useMealPlan.js
import { useState } from 'react'
import { generateMealPlan as apiGenerate } from '../services/mealService'

/**
 * Custom hook encapsulating meal plan generation state.
 * Usage:
 *   const { plan, loading, error, generate } = useMealPlan()
 */
export const useMealPlan = () => {
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generate = async (prefs) => {
    setLoading(true)
    setError('')
    setPlan(null)
    try {
      const { data } = await apiGenerate(prefs)
      setPlan(data)
      return data
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not generate plan. Check your Gemini API key.'
      setError(msg)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { plan, loading, error, generate, setPlan }
}
