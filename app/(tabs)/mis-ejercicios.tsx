import { View, Text } from 'react-native'
import { useTheme } from '../../constants/useTheme'

export default function MisEjerciciosScreen() {
  const { colors } = useTheme()

  return (
    <View style={{ flex: 1, backgroundColor: colors.background,
      justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.textPrimary, fontSize: 22 }}>
        Mis Ejercicios ⭐
      </Text>
    </View>
  )
}