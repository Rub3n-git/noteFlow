import { View, Text, TouchableOpacity } from 'react-native'
import { useLocalSearchParams, router } from 'expo-router'
import { useTheme } from '../../constants/useTheme'
import { Ionicons } from '@expo/vector-icons'

export default function EjercicioDetailScreen() {
  const { id } = useLocalSearchParams()
  const { colors } = useTheme()

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center',
        padding: 16, paddingTop: 56, backgroundColor: colors.white }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={{ fontSize: 22, fontWeight: '600',
          color: colors.textPrimary, marginLeft: 16 }}>
          Detalle
        </Text>
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: colors.textSecondary }}>
          Ejercicio ID: {id}
        </Text>
      </View>
    </View>
  )
}