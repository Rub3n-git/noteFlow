import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from '../../constants/useTheme'
import { useCustomExerciseStore } from '../../store/customExerciseStore'
import type { CustomExercise } from '../../types'
import * as Haptics from 'expo-haptics'

interface CustomExerciseCardProps {
  exercise: CustomExercise
}

const muscleLabel: Record<string, string> = {
  chest: 'Pecho',
  back: 'Espalda',
  shoulders: 'Hombros',
  legs: 'Piernas',
  arms: 'Brazos',
  core: 'Core',
}

export default function CustomExerciseCard({ exercise }: CustomExerciseCardProps) {
  const { colors, spacing, borderRadius, shadows } = useTheme()
  const deleteCustomExercise = useCustomExerciseStore(
    state => state.deleteCustomExercise
  )

  return (
    <View style={{
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      marginHorizontal: spacing.lg,
      marginBottom: spacing.md,
      overflow: 'hidden',
      ...shadows.card,
    }}>
      {/* Borde superior naranja */}
      <View style={{
        height: 4,
        backgroundColor: colors.primary,
      }} />

      <View style={{
        padding: spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
      }}>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: colors.textPrimary,
            marginBottom: spacing.sm,
            textTransform: 'capitalize',
          }}>
            {exercise.name}
          </Text>

          {/* Chips */}
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            {/* Chip músculo */}
            <View style={{
              backgroundColor: colors.primary + '26',
              paddingHorizontal: spacing.sm,
              paddingVertical: 2,
              borderRadius: borderRadius.full,
            }}>
              <Text style={{ fontSize: 12, color: colors.primary, fontWeight: '500' }}>
                {muscleLabel[exercise.muscle] || exercise.muscle}
              </Text>
            </View>

            {/* Badge personalizado */}
            <View style={{
              backgroundColor: colors.secondary + '26',
              paddingHorizontal: spacing.sm,
              paddingVertical: 2,
              borderRadius: borderRadius.full,
            }}>
              <Text style={{ fontSize: 12, color: colors.secondary, fontWeight: '500' }}>
                PERSONALIZADO
              </Text>
            </View>
          </View>

          <Text style={{
            fontSize: 13,
            color: colors.textSecondary,
            marginTop: spacing.xs,
            textTransform: 'capitalize',
          }}>
            {exercise.equipment}
          </Text>
        </View>

        {/* Botón eliminar */}
        <TouchableOpacity onPress={() => {
          deleteCustomExercise(exercise.id)
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
          }>
          <Ionicons name="trash-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  )
}