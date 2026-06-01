import { Tabs } from 'expo-router'
import { useTheme } from '../../constants/useTheme'
import { Ionicons } from '@expo/vector-icons'

export default function TabsLayout() {
  const { colors } = useTheme()

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.secondary,
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: colors.textPrimary,
          shadowOpacity: 0.08,
          shadowRadius: 12,
          height: 83,
          paddingBottom: 16,
        },
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: colors.white + '80',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="ejercicios"
        options={{
          title: 'Ejercicios',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="barbell-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="rutina"
        options={{
          title: 'Rutina',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="checkbox-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="mis-ejercicios"
        options={{
          title: 'Mis Ejercicios',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  )
}