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
He elegido Gluestack UI sobre React Native Paper porque GymCatalog Mobile
tiene una identidad visual propia definida en Figma. Gluestack permite
personalización total de componentes, similar a Tailwind CSS, mientras
que React Native Paper impone el estilo Material Design de Google.

