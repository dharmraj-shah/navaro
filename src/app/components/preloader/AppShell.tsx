'use client'
import { useState } from 'react'
import Preloader from '@/app/components/preloader/Preloader'

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [pageVisible, setPageVisible] = useState(false)
  const [preloaderGone, setPreloaderGone] = useState(false)

  // Called when preloader STARTS fading (not when fully gone)
  // So page fades in at the same time preloader fades out — overlap
  const handleFading = () => {
    setPageVisible(true)
  }

  // Called when preloader is fully gone — unmount it from DOM
  const handleComplete = () => {
    setPreloaderGone(true)
  }

  return (
    <>
      {!preloaderGone && (
        <Preloader onFading={handleFading} onComplete={handleComplete} />
      )}
      <div
        style={{
          opacity: pageVisible ? 1 : 0,
          transition: pageVisible ? 'opacity 0.6s ease' : 'none',
        }}
      >
        {children}
      </div>
    </>
  )
}