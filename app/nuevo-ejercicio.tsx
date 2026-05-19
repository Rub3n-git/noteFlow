import { View, Text, TouchableOpacity } from 'react-native'
import { router } from 'expo-router'
import { useTheme } from '../constants/useTheme'

export default function NuevoEjercicioModal() {
  const { colors } = useTheme()

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end',
      backgroundColor: colors.overlay }}>
      <View style={{ backgroundColor: colors.white, borderTopLeftRadius: 24,
        borderTopRightRadius: 24, padding: 24 }}>
        <View style={{ width: 40, height: 4, backgroundColor: colors.surface,
          borderRadius: 2, alignSelf: 'center', marginBottom: 24 }} />
        <Text style={{ fontSize: 28, fontWeight: '700',
          color: colors.textPrimary, marginBottom: 24 }}>
          Nuevo Ejercicio
        </Text>
        <TouchableOpacity onPress={() => router.back()}
          style={{ backgroundColor: colors.primary, padding: 16,
            borderRadius: 12, alignItems: 'center' }}>
          <Text style={{ color: colors.white, fontWeight: '600' }}>
            Cerrar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}