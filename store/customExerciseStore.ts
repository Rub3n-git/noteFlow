import { create } from 'zustand'
import type { CustomExercise, CustomExercisesState } from '../types'
import type { MuscleGroup, Difficulty } from '../types'

interface CustomExerciseInput {
  name: string
  muscle: MuscleGroup
  equipment: string
  difficulty: Difficulty
}

interface CustomExerciseStore extends CustomExercisesState {
  addCustomExercise: (input: CustomExerciseInput) => void
  deleteCustomExercise: (id: string) => void
}

export const useCustomExerciseStore = create<CustomExerciseStore>((set) => ({
  customExercises: [],

  addCustomExercise: (input) => set((state) => {
    const newExercise: CustomExercise = {
      id: Date.now().toString(),
      ...input,
      createdAt: new Date(),
      isCustom: true,
    }
    return { customExercises: [...state.customExercises, newExercise] }
  }),

  deleteCustomExercise: (id) => set((state) => ({
    customExercises: state.customExercises.filter(e => e.id !== id)
  })),
}))