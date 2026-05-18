export const Colors = {
  // Paleta principal — exactamente lo definido en Figma
background: '#FFA888',
surface: '#E6E9FF',
primary: '#FF6B35',
secondary: '#2563EB',
accent: '#22C55E',

  // Tipografía
textPrimary: '#0F172A',
textSecondary: '#64748B',

  // Utilidades
white: '#FFFFFF',
black: '#000000',
overlay: 'rgba(0, 0, 0, 0.4)',
} as const

export const Typography = {
  // Tamaños — escala definida en Figma
headingL: 28,
headingM: 22,
body: 16,
caption: 13,
label: 12,

// Pesos
bold: '700' as const,
semiBold: '600' as const,
medium: '500' as const,
regular: '400' as const,
} as const

export const Spacing = {
xs: 4,
sm: 8,
md: 12,
lg: 16,
xl: 24,
xxl: 32,
} as const

export const BorderRadius = {
sm: 8,
md: 12,
lg: 16,
full: 9999,
} as const

export const Shadows = {
card: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
},
} as const