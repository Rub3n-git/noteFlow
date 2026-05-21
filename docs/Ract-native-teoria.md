# React Native — Teoría

## React Native vs app nativa
React Native no renderiza HTML en un WebView. Cuando usas un componente
como <View>, React Native habla directamente con el sistema operativo
para crear vistas nativas reales. El resultado tiene el aspecto y
rendimiento de una app nativa porque literalmente ES una app nativa.

## El Metro Bundler
Metro es el bundler de JavaScript de React Native, equivalente a Vite
en el mundo web. Se encarga de:
- Transformar TypeScript a JavaScript que entiende el dispositivo
- Resolver las importaciones de módulos
- Observar cambios y recargar la app en tiempo real (Fast Refresh)
- Generar el bundle final para producción

## Por qué Expo Go no es suficiente en proyectos reales
Expo Go es una app genérica que puede ejecutar cualquier proyecto Expo.
Su limitación es que solo incluye los módulos nativos que Expo decidió
incluir. Si necesitas cámara personalizada, notificaciones push propias
o biometría, necesitas un Development Build — un binario compilado
específicamente para tu proyecto con tus módulos nativos.

## Sistemas de diseño
Inicialmente se consideró Gluestack UI pero se descartó por problemas de
compatibilidad con dependencias en web. Se optó por construir los
componentes desde cero usando los tokens de constants/theme.ts, lo que
además permite mayor control sobre la identidad visual de GymCatalog.

## Modelado de datos con TypeScript

### Tipos literales
En lugar de usar string para muscle y difficulty, usamos tipos literales:
`type Difficulty = 'beginner' | 'intermediate' | 'expert'`
Esto hace que TypeScript avise si intentas asignar un valor no válido
como 'easy' o 'hard'.

### Tipo unión
AnyExercise puede ser Exercise, RoutineItem o CustomExercise.
Permite escribir funciones genéricas que acepten cualquier tipo
de ejercicio sin perder la información de tipos.

### Type Guards
Los type guards son funciones que comprueban el tipo en tiempo de
ejecución. Usan la sintaxis 'propiedad' in objeto para verificar
si un objeto tiene una propiedad específica. Si isCompleted existe
en el objeto, es un RoutineItem. Si isCustom existe, es un
CustomExercise.