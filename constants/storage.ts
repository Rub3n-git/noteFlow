import { Platform } from 'react-native'
import { createJSONStorage } from 'zustand/middleware'

const webStorage = {
  getItem: (name: string) => {
    const value = localStorage.getItem(name)
    return Promise.resolve(value)
  },
  setItem: (name: string, value: string) => {
    localStorage.setItem(name, value)
    return Promise.resolve()
  },
  removeItem: (name: string) => {
    localStorage.removeItem(name)
    return Promise.resolve()
  },
}

export const getStorage = () => {
  if (Platform.OS === 'web') {
    return createJSONStorage(() => webStorage)
  }
  const AsyncStorage =
    require('@react-native-async-storage/async-storage').default
  return createJSONStorage(() => AsyncStorage)
}