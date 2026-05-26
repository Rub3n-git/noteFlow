import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { getStorage } from '../constants/storage'
import type { RoutineItem, RoutineState } from '../types'
import type { Exercise } from '../types'

interface RoutineStore extends RoutineState {
  addToRoutine: (exercise: Exercise) => void
  removeFromRoutine: (id: string) => void
  toggleCompleted: (id: string) => void
  clearRoutine: () => void
}

const storage = getStorage()


export const useRoutineStore = create<RoutineStore>()(
  persist(
    (set) => ({
      items: [],

      addToRoutine: (exercise) => set((state) => {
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
    }),
    {
      name: 'gymcatalog-routine',
      storage,
    }
  )
)