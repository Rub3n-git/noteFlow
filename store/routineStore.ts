import { create } from 'zustand'
import type { RoutineItem, RoutineState } from '../types'
import type { Exercise } from '../types'

interface RoutineStore extends RoutineState {
  addToRoutine: (exercise: Exercise) => void
  removeFromRoutine: (id: string) => void
  toggleCompleted: (id: string) => void
  clearRoutine: () => void
}

export const useRoutineStore = create<RoutineStore>((set) => ({
  items: [],

  addToRoutine: (exercise) => set((state) => {
    // Evitar duplicados
    const exists = state.items.find(i => i.exerciseId === exercise.id)
    if (exists) return state

    const newItem: RoutineItem = {
      id: Date.now().toString(),
      exerciseId: exercise.id,
      name: exercise.name,
      muscle: exercise.muscle,
      equipment: exercise.equipment,
      difficulty: exercise.difficulty,
      isCompleted: false,
      addedAt: new Date(),
    }
    return { items: [...state.items, newItem] }
  }),

  removeFromRoutine: (id) => set((state) => ({
    items: state.items.filter(i => i.id !== id)
  })),

  toggleCompleted: (id) => set((state) => ({
    items: state.items.map(i =>
      i.id === id ? { ...i, isCompleted: !i.isCompleted } : i
    )
  })),

  clearRoutine: () => set({ items: [] }),
}))