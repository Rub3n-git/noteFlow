// Tipos base compartidos
export type Difficulty = 'beginner' | 'intermediate' | 'expert'
export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'legs' | 'arms' | 'core'

// Ejercicio del catálogo — viene de la API
export interface Exercise {
  id: string
  name: string
  muscle: MuscleGroup
  equipment: string
  difficulty: Difficulty
  gifUrl?: string
}

// Elemento de la rutina del día
export interface RoutineItem {
  id: string
  exerciseId: string
  name: string
  muscle: MuscleGroup
  equipment: string
  difficulty: Difficulty
  isCompleted: boolean
  addedAt: Date
}

// Ejercicio personalizado creado por el usuario
export interface CustomExercise {
  id: string
  name: string
  muscle: MuscleGroup
  equipment: string
  difficulty: Difficulty
  createdAt: Date
  isCustom: true
}

// Tipo unión — acepta cualquier tipo de ejercicio
export type AnyExercise = Exercise | RoutineItem | CustomExercise


// Type guards — distinguen el tipo en tiempo de ejecución
export const isRoutineItem = (exercise: AnyExercise): exercise is RoutineItem => {
  return 'isCompleted' in exercise
}

export const isCustomExercise = (exercise: AnyExercise): exercise is CustomExercise => {
  return 'isCustom' in exercise
}

export const isExercise = (exercise: AnyExercise): exercise is Exercise => {
  return !isRoutineItem(exercise) && !isCustomExercise(exercise)
}


// Estado del store de ejercicios
export interface ExercisesState {
  exercises: Exercise[]
  isLoading: boolean
  error: string | null
}

// Estado del store de rutina
export interface RoutineState {
  items: RoutineItem[]
}

// Estado del store de ejercicios personalizados
export interface CustomExercisesState {
  customExercises: CustomExercise[]
}