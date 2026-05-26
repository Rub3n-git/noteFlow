import { z } from 'zod'

export const customExerciseSchema = z.object({
  name: z.string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre no puede superar los 50 caracteres'),
  muscle: z.enum(['chest', 'back', 'shoulders', 'legs', 'arms', 'core'], {
    errorMap: () => ({ message: 'Selecciona un grupo muscular válido' })
  }),
  equipment: z.string()
    .min(2, 'El equipamiento debe tener al menos 2 caracteres'),
  difficulty: z.enum(['beginner', 'intermediate', 'expert'], {
    errorMap: () => ({ message: 'Selecciona una dificultad válida' })
  }),
})

// Zod infiere el tipo automáticamente del schema
export type CustomExerciseFormData = z.infer<typeof customExerciseSchema>