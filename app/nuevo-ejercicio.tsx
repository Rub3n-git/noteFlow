import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { useState } from 'react'
import { router } from 'expo-router'
import { z } from 'zod'
import { useTheme } from '../constants/useTheme'
import { useCustomExerciseStore } from '../store/customExerciseStore'
import { customExerciseSchema } from '../types/schemas'
import type { MuscleGroup, Difficulty } from '../types'

type FormData = z.infer<typeof customExerciseSchema>
type FormErrors = { [K in keyof FormData]?: string }

const MUSCLES: { label: string; value: MuscleGroup }[] = [
  { label: 'Pecho', value: 'chest' },
  { label: 'Espalda', value: 'back' },
  { label: 'Hombros', value: 'shoulders' },
  { label: 'Piernas', value: 'legs' },
  { label: 'Brazos', value: 'arms' },
  { label: 'Core', value: 'core' },
]

const DIFFICULTIES: { label: string; value: Difficulty }[] = [
  { label: 'Básico', value: 'beginner' },
  { label: 'Intermedio', value: 'intermediate' },
  { label: 'Experto', value: 'expert' },
]

const INITIAL_FORM: FormData = {
  name: '',
  muscle: 'chest',
  equipment: '',
  difficulty: 'beginner',
}

export default function NuevoEjercicioModal() {
  const { colors, spacing, borderRadius } = useTheme()
  const addCustomExercise = useCustomExerciseStore(
    (state) => state.addCustomExercise
  )

  const [form, setForm] = useState<FormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})

  const handleSubmit = () => {
    const result = customExerciseSchema.safeParse(form)

    if (!result.success) {
      const fieldErrors: FormErrors = {}
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FormData
        fieldErrors[field] = issue.message
      })
      setErrors(fieldErrors)
      return
    }

    addCustomExercise(result.data)
    router.back()
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={{ flex: 1, backgroundColor: colors.overlay }}>

        {/* Zona superior para cerrar */}
        <TouchableOpacity
          style={{ flex: 1 }}
          onPress={() => router.back()}
        />

        {/* Panel del modal */}
        <View style={{
          backgroundColor: colors.white,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          padding: spacing.xl,
          maxHeight: '85%',
        }}>

          {/* Indicador drag */}
          <View style={{
            width: 40,
            height: 4,
            backgroundColor: colors.surface,
            borderRadius: borderRadius.full,
            alignSelf: 'center',
            marginBottom: spacing.xl,
          }} />

          <Text style={{
            fontSize: 28,
            fontWeight: '700',
            color: colors.textPrimary,
            marginBottom: spacing.xl,
          }}>
            Nuevo Ejercicio
          </Text>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >

            {/* Nombre */}
            <Text style={{
              fontSize: 13,
              fontWeight: '500',
              color: colors.textSecondary,
              marginBottom: spacing.xs,
            }}>
              Nombre
            </Text>
            <TextInput
              style={{
                backgroundColor: colors.surface,
                borderRadius: borderRadius.sm,
                padding: spacing.lg,
                fontSize: 16,
                color: colors.textPrimary,
                marginBottom: spacing.xs,
              }}
              placeholder="Ej: Sentadilla búlgara"
              placeholderTextColor={colors.textSecondary}
              value={form.name}
              onChangeText={(text) => {
                setForm((prev) => ({ ...prev, name: text }))
                setErrors((prev) => ({ ...prev, name: undefined }))
              }}
            />
            {errors.name ? (
              <Text style={{
                fontSize: 12,
                color: colors.primary,
                marginBottom: spacing.sm,
              }}>
                {errors.name}
              </Text>
            ) : null}

            {/* Músculo */}
            <Text style={{
              fontSize: 13,
              fontWeight: '500',
              color: colors.textSecondary,
              marginBottom: spacing.xs,
              marginTop: spacing.sm,
            }}>
              Grupo muscular
            </Text>
            <View style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: spacing.sm,
              marginBottom: spacing.xs,
            }}>
              {MUSCLES.map((m) => (
                <TouchableOpacity
                  key={m.value}
                  onPress={() => setForm((prev) => ({ ...prev, muscle: m.value }))}
                  style={{
                    paddingHorizontal: spacing.lg,
                    paddingVertical: spacing.sm,
                    borderRadius: borderRadius.full,
                    backgroundColor: form.muscle === m.value
                      ? colors.primary
                      : colors.surface,
                  }}
                >
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '500',
                    color: form.muscle === m.value
                      ? colors.white
                      : colors.textSecondary,
                  }}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {errors.muscle ? (
              <Text style={{
                fontSize: 12,
                color: colors.primary,
                marginBottom: spacing.sm,
              }}>
                {errors.muscle}
              </Text>
            ) : null}

            {/* Equipamiento */}
            <Text style={{
              fontSize: 13,
              fontWeight: '500',
              color: colors.textSecondary,
              marginBottom: spacing.xs,
              marginTop: spacing.sm,
            }}>
              Equipamiento
            </Text>
            <TextInput
              style={{
                backgroundColor: colors.surface,
                borderRadius: borderRadius.sm,
                padding: spacing.lg,
                fontSize: 16,
                color: colors.textPrimary,
                marginBottom: spacing.xs,
              }}
              placeholder="Ej: Mancuernas"
              placeholderTextColor={colors.textSecondary}
              value={form.equipment}
              onChangeText={(text) => {
                setForm((prev) => ({ ...prev, equipment: text }))
                setErrors((prev) => ({ ...prev, equipment: undefined }))
              }}
            />
            {errors.equipment ? (
              <Text style={{
                fontSize: 12,
                color: colors.primary,
                marginBottom: spacing.sm,
              }}>
                {errors.equipment}
              </Text>
            ) : null}

            {/* Dificultad */}
            <Text style={{
              fontSize: 13,
              fontWeight: '500',
              color: colors.textSecondary,
              marginBottom: spacing.xs,
              marginTop: spacing.sm,
            }}>
              Dificultad
            </Text>
            <View style={{
              flexDirection: 'row',
              gap: spacing.sm,
              marginBottom: spacing.xl,
            }}>
              {DIFFICULTIES.map((d) => (
                <TouchableOpacity
                  key={d.value}
                  onPress={() => setForm((prev) => ({ ...prev, difficulty: d.value }))}
                  style={{
                    flex: 1,
                    paddingVertical: spacing.sm,
                    borderRadius: borderRadius.full,
                    backgroundColor: form.difficulty === d.value
                      ? colors.primary
                      : colors.surface,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '500',
                    color: form.difficulty === d.value
                      ? colors.white
                      : colors.textSecondary,
                  }}>
                    {d.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Botón guardar */}
            <TouchableOpacity
              onPress={handleSubmit}
              style={{
                backgroundColor: colors.primary,
                padding: spacing.lg,
                borderRadius: borderRadius.md,
                alignItems: 'center',
                marginBottom: spacing.xl,
              }}
            >
              <Text style={{
                color: colors.white,
                fontSize: 16,
                fontWeight: '600',
              }}>
                Guardar ejercicio
              </Text>
            </TouchableOpacity>

          </ScrollView>
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}