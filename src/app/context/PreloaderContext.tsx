'use client'
import { createContext, useContext, useState, useCallback } from 'react'

interface PreloaderContextType {
  isLoaded: boolean
  onComplete: () => void
}

const PreloaderContext = createContext<PreloaderContextType>({
  isLoaded: false,
  onComplete: () => {},
})

export const usePreloader = () => useContext(PreloaderContext)

export function PreloaderProvider({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false)

  const onComplete = useCallback(() => {
    setIsLoaded(true)
  }, [])

  return (
    <PreloaderContext.Provider value={{ isLoaded, onComplete }}>
      {children}
    </PreloaderContext.Provider>
  )
}