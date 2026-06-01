import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from '../../constants/useTheme'
import { useRoutineStore } from '../../store/routineStore'
import type { RoutineItem } from '../../types'
import * as Haptics from 'expo-haptics'

interface RoutineCardProps {
  item: RoutineItem
}

export default function RoutineCard({ item }: RoutineCardProps) {
  const { colors, spacing, borderRadius, shadows } = useTheme()
  const toggleCompleted = useRoutineStore(state => state.toggleCompleted)
  const removeFromRoutine = useRoutineStore(state => state.removeFromRoutine)

  return (
    <View style={{
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      marginHorizontal: spacing.lg,
      marginBottom: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.lg,
      ...shadows.card,
    }}>

      {/* Checkbox */}
      <TouchableOpacity
        onPress={() => {
          toggleCompleted(item.id)
        if (!item.isCompleted) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        } else {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        }
        }}
        style={{
          width: 28,
          height: 28,
          borderRadius: borderRadius.full,
          borderWidth: 2,
          borderColor: item.isCompleted ? colors.accent : colors.secondary,
          backgroundColor: item.isCompleted ? colors.accent : 'transparent',
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: spacing.lg,
        }}
      >
        {item.isCompleted && (
          <Ionicons name="checkmark" size={16} color={colors.white} />
        )}
      </TouchableOpacity>

      {/* Info */}
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: item.isCompleted ? colors.textSecondary : colors.textPrimary,
          textDecorationLine: item.isCompleted ? 'line-through' : 'none',
          textTransform: 'capitalize',
        }}>
          {item.name}
        </Text>
        <Text style={{
          fontSize: 13,
          color: colors.textSecondary,
          textTransform: 'capitalize',
        }}>
          {item.muscle}
        </Text>
      </View>

      {/* Botón eliminar */}
      <TouchableOpacity onPress={() => removeFromRoutine(item.id)}>
        <Ionicons name="close" size={22} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  )
}