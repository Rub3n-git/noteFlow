import { View, Text, TouchableOpacity } from 'react-native'
import { FlashList } from '@shopify/flash-list'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { useTheme } from '../../constants/useTheme'
import { useCustomExerciseStore } from '../../store/customExerciseStore'
import CustomExerciseCard from '../../components/items/CustomExerciseCard'
import type { CustomExercise } from '../../types'
import AnimatedCard from '../../components/AnimatedCard'

export default function MisEjerciciosScreen() {
  const { colors, spacing, borderRadius } = useTheme()
  const { customExercises } = useCustomExerciseStore()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{
        backgroundColor: colors.secondary,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        marginBottom: spacing.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Text style={{
          fontSize: 28,
          fontWeight: '700',
          color: colors.white,
        }}>
          Mis Ejercicios ⭐
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/nuevo-ejercicio')}
          style={{
            backgroundColor: colors.primary,
            paddingHorizontal: spacing.lg,
            paddingVertical: spacing.sm,
            borderRadius: borderRadius.full,
          }}
        >
          <Text style={{ color: colors.white, fontWeight: '600' }}>
            + Nuevo
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista */}
      <FlashList
        data={customExercises}
        renderItem={({ item, index }: { item: CustomExercise, index: number }) => (
          <AnimatedCard index={index}>
            <CustomExerciseCard exercise={item} />
          </AnimatedCard>
        )}
        
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', marginTop: 60 }}>
            <Text style={{ color: colors.textSecondary, fontSize: 16 }}>
              No tienes ejercicios personalizados
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 13,
              marginTop: 8 }}>
              Crea el primero con el botón Nuevo
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}