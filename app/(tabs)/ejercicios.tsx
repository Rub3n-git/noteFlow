import { View, Text, ActivityIndicator } from 'react-native'
import { useEffect } from 'react'
import { FlashList } from '@shopify/flash-list'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../constants/useTheme'
import { useExerciseStore } from '../../store/exerciseStore'
import ExerciseCard from '../../components/items/ExerciseCard'
import type { Exercise } from '../../types'

export default function EjerciciosScreen() {
  const { colors, spacing } = useTheme()
  const { exercises, isLoading, error, fetchExercises } = useExerciseStore()

  useEffect(() => {
    fetchExercises()
  }, [])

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
        backgroundColor: colors.white,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        marginBottom: spacing.md,
      }}>
        <Text style={{
          fontSize: 28,
          fontWeight: '700',
          color: colors.primary,
        }}>
          GymCatalog 💪
        </Text>
      </View>

      {/* Lista */}
      <FlashList
        data={exercises}
        renderItem={({ item }: { item: Exercise }) => (
          <ExerciseCard exercise={item} />
        )}
        
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', marginTop: 60 }}>
            <Text style={{ color: colors.textSecondary, fontSize: 16 }}>
              No hay ejercicios disponibles
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}