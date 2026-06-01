import { useEffect, useRef } from 'react'
import { Animated } from 'react-native'

interface AnimatedCardProps {
  children: React.ReactNode
  index: number
}

export default function AnimatedCard({ children, index }: AnimatedCardProps) {
  const opacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(20)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        delay: index * 80,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        delay: index * 80,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  return (
    <Animated.View style={{
      opacity,
      transform: [{ translateY }],
    }}>
      {children}
    </Animated.View>
  )
}