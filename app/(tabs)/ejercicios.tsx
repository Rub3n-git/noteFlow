import { View, Text, ActivityIndicator } from 'react-native'
import { useEffect } from 'react'
import { useTheme } from '../../constants/useTheme'
import { useExerciseStore } from '../../store/exerciseStore'

export default function EjerciciosScreen() {
  const { colors } = useTheme()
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
    <View style={{ flex: 1, backgroundColor: colors.background,
      justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.textPrimary, fontSize: 22 }}>
        {exercises.length} ejercicios cargados 💪
      </Text>
    </View>
  )
}