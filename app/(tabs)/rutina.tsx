import { View, Text, TouchableOpacity } from 'react-native'
import { FlashList } from '@shopify/flash-list'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../constants/useTheme'
import { useRoutineStore } from '../../store/routineStore'
import RoutineCard from '../../components/items/RoutineCard'
import type { RoutineItem } from '../../types'
import AnimatedCard from '../../components/AnimatedCard'

export default function RutinaScreen() {
  const { colors, spacing, borderRadius } = useTheme()
  const { items, clearRoutine } = useRoutineStore()

  const completedCount = items.filter(i => i.isCompleted).length
  const progress = items.length > 0 ? completedCount / items.length : 0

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
          Rutina de hoy ✅
        </Text>
      </View>

      {/* Card progreso */}
      {items.length > 0 && (
        <View style={{
          backgroundColor: colors.secondary,
          marginHorizontal: spacing.lg,
          marginBottom: spacing.md,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
        }}>
          <Text style={{
            fontSize: 28,
            fontWeight: '700',
            color: colors.white,
          }}>
            {Math.round(progress * 100)}% Completado
          </Text>
          <Text style={{
            fontSize: 13,
            color: colors.white + 'CC',
            marginBottom: spacing.sm,
          }}>
            {completedCount} de {items.length} ejercicios
          </Text>

          {/* Barra de progreso */}
          <View style={{
            height: 6,
            backgroundColor: colors.white + '4D',
            borderRadius: borderRadius.full,
          }}>
            <View style={{
              height: 6,
              width: `${progress * 100}%`,
              backgroundColor: colors.accent,
              borderRadius: borderRadius.full,
            }} />
          </View>
        </View>
      )}

      {/* Lista */}
      <FlashList
        data={items}
        renderItem={({ item, index }: { item: RoutineItem, index: number }) => (
          <AnimatedCard index={index}>
            <RoutineCard item={item} />
          </AnimatedCard>
        )}
        
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', marginTop: 60 }}>
            <Text style={{ color: colors.textSecondary, fontSize: 16 }}>
              No has añadido ejercicios todavía
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 13,
              marginTop: 8 }}>
              Añádelos desde la pestaña Ejercicios
            </Text>
          </View>
        }
      />

      {/* Botón limpiar */}
      {items.length > 0 && (
        <TouchableOpacity
          onPress={clearRoutine}
          style={{
            margin: spacing.lg,
            padding: spacing.lg,
            backgroundColor: colors.surface,
            borderRadius: borderRadius.md,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: colors.primary, fontWeight: '600' }}>
            Limpiar rutina
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  )
}