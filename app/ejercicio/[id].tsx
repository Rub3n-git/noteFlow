import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native'
import { useLocalSearchParams, router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import { useTheme } from '../../constants/useTheme'
import { useExerciseStore } from '../../store/exerciseStore'
import { useRoutineStore } from '../../store/routineStore'
import { SafeAreaView } from 'react-native-safe-area-context'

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

export default function EjercicioDetailScreen() {
  const { id } = useLocalSearchParams()
  const { colors, spacing, borderRadius, shadows } = useTheme()
  const exercises = useExerciseStore(state => state.exercises)
  const addToRoutine = useRoutineStore(state => state.addToRoutine)
  const items = useRoutineStore(state => state.items)

  const exercise = exercises.find(e => e.id === id)
  const isInRoutine = items.some(i => i.exerciseId === id)

  if (!exercise) return (
    <View style={{ flex: 1, backgroundColor: colors.background,
      justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.textSecondary }}>
        Ejercicio no encontrado
      </Text>
    </View>
  )

  const handleAddToRoutine = () => {
    if (isInRoutine) {
      Alert.alert('Ya en rutina', 'Este ejercicio ya está en tu rutina de hoy')
      return
    }
    addToRoutine(exercise)
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    Alert.alert('Añadido', `${exercise.name} añadido a tu rutina`)
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{
        backgroundColor: colors.white,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        marginBottom: spacing.md,
      }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginRight: spacing.lg }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={{
          fontSize: 22,
          fontWeight: '600',
          color: colors.primary,
          flex: 1,
          textTransform: 'capitalize',
        }}>
          {exercise.name}
        </Text>
      </View>

      <ScrollView>
        {/* Área GIF */}
        <View style={{
          height: 250,
          backgroundColor: colors.surface,
          marginHorizontal: spacing.lg,
          borderRadius: borderRadius.lg,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: spacing.lg,
          ...shadows.card,
        }}>
          <Ionicons name="barbell-outline" size={64} color={colors.textSecondary} />
          <Text style={{
            color: colors.textSecondary,
            fontSize: 13,
            marginTop: spacing.sm,
          }}>
            GIF del ejercicio
          </Text>
        </View>

        {/* Info rows */}
        {[
          { label: 'Músculo', value: muscleLabel[exercise.muscle] || exercise.muscle },
          { label: 'Equipamiento', value: exercise.equipment },
          { label: 'Dificultad', value: difficultyLabel[exercise.difficulty] },
        ].map((row) => (
          <View key={row.label} style={{
            backgroundColor: colors.surface,
            marginHorizontal: spacing.lg,
            marginBottom: spacing.sm,
            borderRadius: borderRadius.md,
            padding: spacing.lg,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            ...shadows.card,
          }}>
            <Text style={{
              fontSize: 13,
              color: colors.textSecondary,
            }}>
              {row.label}
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: colors.textPrimary,
              textTransform: 'capitalize',
            }}>
              {row.value}
            </Text>
          </View>
        ))}

        {/* Botón añadir */}
        <TouchableOpacity
          onPress={handleAddToRoutine}
          style={{
            backgroundColor: isInRoutine ? colors.textSecondary : colors.primary,
            marginHorizontal: spacing.lg,
            marginTop: spacing.lg,
            padding: spacing.lg,
            borderRadius: borderRadius.md,
            alignItems: 'center',
          }}
        >
          <Text style={{
            color: colors.white,
            fontSize: 16,
            fontWeight: '600',
          }}>
            {isInRoutine ? 'Ya en tu rutina' : 'Añadir a la rutina'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}