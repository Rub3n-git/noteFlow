import { useColorScheme } from 'react-native'
import { Colors, Typography, Spacing, BorderRadius, Shadows } from './theme'

const DarkColors = {
background: '#1A1A2E',
surface: '#16213E',
primary: '#FF6B35',
secondary: '#3B82F6',
accent: '#22C55E',
textPrimary: '#F8FAFC',
textSecondary: '#94A3B8',
white: '#FFFFFF',
black: '#000000',
overlay: 'rgba(0, 0, 0, 0.6)',
} as const

export const useTheme = () => {
const scheme = useColorScheme()
const isDark = scheme === 'dark'

return {
    colors: isDark ? DarkColors : Colors,
    typography: Typography,
    spacing: Spacing,
    borderRadius: BorderRadius,
    shadows: Shadows,
    isDark,
}
}