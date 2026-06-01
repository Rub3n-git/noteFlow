import { View, Text, TouchableOpacity } from 'react-native'
import { router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from '../../constants/useTheme'
import { useRoutineStore } from '../../store/routineStore'
import type { Exercise } from '../../types'
import * as Haptics from 'expo-haptics'

interface ExerciseCardProps {
  exercise: Exercise
}

const difficultyLabel: Record<string, string> = {
  beginner: 'Básico',
  intermediate: 'Intermedio',
  expert: 'Experto',
}

const muscleLabel: Record<string, string> = {
  chest: 'Pecho',
  back: 'Espalda',
  shoulders: 'Hombros',
  legs: 'Piernas',
  arms: 'Brazos',
  core: 'Core',
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const { colors, spacing, borderRadius, shadows } = useTheme()
  const addToRoutine = useRoutineStore(state => state.addToRoutine)

  return (
    <TouchableOpacity
      onPress={() => router.push(`/ejercicio/${exercise.id}`)}
      style={{
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden',
        ...shadows.card,
      }}
    >
      {/* Borde izquierdo naranja */}
      <View style={{
        width: 4,
        alignSelf: 'stretch',
        backgroundColor: colors.primary,
      }} />

      {/* Contenido */}
      <View style={{ flex: 1, padding: spacing.lg }}>
        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: colors.textPrimary,
          marginBottom: spacing.xs,
          textTransform: 'capitalize',
        }}>
          {exercise.name}
        </Text>

        <Text style={{
          fontSize: 13,
          color: colors.textSecondary,
          marginBottom: spacing.sm,
        }}>
          {muscleLabel[exercise.muscle] || exercise.muscle}
        </Text>

        {/* Chip dificultad */}
        <View style={{
          alignSelf: 'flex-start',
          backgroundColor: colors.primary + '26',
          paddingHorizontal: spacing.sm,
          paddingVertical: 2,
          borderRadius: borderRadius.full,
        }}>
          <Text style={{
            fontSize: 12,
            fontWeight: '500',
            color: colors.primary,
          }}>
            {difficultyLabel[exercise.difficulty] || exercise.difficulty}
          </Text>
        </View>
      </View>

      {/* Botón añadir */}
      <TouchableOpacity
        onPress={() => {
          addToRoutine(exercise)
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
            }}
        style={{
          width: 36,
          height: 36,
          borderRadius: borderRadius.full,
          backgroundColor: colors.primary,
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: spacing.lg,
        }}
      >
        <Ionicons name="add" size={20} color={colors.white} />
      </TouchableOpacity>
    </TouchableOpacity>
  )
}