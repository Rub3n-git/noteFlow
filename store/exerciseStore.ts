import { create } from 'zustand'
import type { Exercise, ExercisesState } from '../types'

const API_URL = 'https://gymcatalog-api.onrender.com/api/v1'

interface ExerciseStore extends ExercisesState {
  fetchExercises: () => Promise<void>
}

export const useExerciseStore = create<ExerciseStore>((set) => ({
  exercises: [],
  isLoading: false,
  error: null,

  fetchExercises: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch(`${API_URL}/exercises`)
      if (!response.ok) throw new Error('Error al cargar ejercicios')
      const data: Exercise[] = await response.json()
      set({ exercises: data, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error desconocido',
        isLoading: false
      })
    }
  },
}))