'use client'
import { useEffect, useState } from 'react'

interface PreloaderProps {
  onFading: () => void
  onComplete: () => void
}

export default function Preloader({ onFading, onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'loading' | 'fading'>('loading')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(progressInterval); return 100 }
        const increment = prev < 60 ? 4 : prev < 85 ? 2 : 0.8
        return Math.min(prev + increment, 100)
      })
    }, 30)

    const fadeTimer = setTimeout(() => {
      setPhase('fading')
      onFading()                          // ← page starts fading IN now
      setTimeout(onComplete, 650)         // ← preloader unmounts after fade
    }, 2200)

    return () => {
      clearInterval(progressInterval)
      clearTimeout(fadeTimer)
    }
  }, [onFading, onComplete])

  return (
    <div
      className='fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8'
      style={{
        backgroundColor: '#163A5F',
        transition: phase === 'fading' ? 'opacity 0.65s ease, visibility 0.65s ease' : 'none',
        opacity: phase === 'fading' ? 0 : 1,
        visibility: phase === 'fading' ? 'hidden' : 'visible',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src='/images/logo/Logo-white.svg'
        alt='Navaro'
        style={{ width: '160px', height: 'auto' }}
      />

      <div style={{ width: '160px', height: '1px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            backgroundColor: '#E76F51',
            borderRadius: '2px',
            transition: 'width 0.08s linear',
          }}
        />
      </div>
    </div>
  )
}