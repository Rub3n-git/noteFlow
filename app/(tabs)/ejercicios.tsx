import { View, Text, ActivityIndicator, TextInput } from 'react-native'
import { useEffect, useState } from 'react'
import { FlashList } from '@shopify/flash-list'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../constants/useTheme'
import { useExerciseStore } from '../../store/exerciseStore'
import ExerciseCard from '../../components/items/ExerciseCard'
import AnimatedCard from '../../components/AnimatedCard'
import type { Exercise } from '../../types'

export default function EjerciciosScreen() {
  const { colors, spacing, borderRadius } = useTheme()
  const { exercises, isLoading, error, fetchExercises } = useExerciseStore()
  const [search, setSearch] = useState('')
  const muscleLabel: Record<string, string> = {
  chest: 'pecho',
  back: 'espalda',
  shoulders: 'hombros',
  legs: 'piernas',
  arms: 'brazos',
  core: 'core',
}

  useEffect(() => {
    fetchExercises()
  }, [])

  const filteredExercises = exercises.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.muscle.toLowerCase().includes(search.toLowerCase())||
    (muscleLabel[e.muscle] || '').toLowerCase().includes(search.toLowerCase())
  )

  if (isLoading) return (
    <View style={{ flex: 1, backgroundColor: colors.background,
      justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  )

  if (error) return (
    <View style={{ flex: 1, backgroundColor: colors.background,
      justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.primary }}>{error}</Text>
    </View>
  )

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{
        backgroundColor: colors.secondary,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        marginBottom: spacing.md,
      }}>
        <Text style={{
          fontSize: 28,
          fontWeight: '700',
          color: colors.white,
        }}>
          GymCatalog 💪
        </Text>
      </View>

      {/* Buscador */}
      <View style={{
        marginHorizontal: spacing.lg,
        marginBottom: spacing.md,
      }}>
        <TextInput
          style={{
            backgroundColor: colors.surface,
            borderRadius: borderRadius.md,
            padding: spacing.lg,
            fontSize: 16,
            color: colors.textPrimary,
          }}
          placeholder="Buscar ejercicio o músculo..."
          placeholderTextColor={colors.textSecondary}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Lista */}
      <FlashList
        data={filteredExercises}
        renderItem={({ item, index }: { item: Exercise, index: number }) => (
          <AnimatedCard index={index}>
            <ExerciseCard exercise={item} />
          </AnimatedCard>
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', marginTop: 60 }}>
            <Text style={{ color: colors.textSecondary, fontSize: 16 }}>
              {search ? 'No se encontraron resultados' : 'No hay ejercicios disponibles'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}