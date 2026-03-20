'use client'
import { useEffect, useState, useCallback } from 'react'

interface PreloaderProps {
  onFading: () => void
  onComplete: () => void
}

export default function Preloader({ onFading, onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'loading' | 'fading'>('loading')
  const [progress, setProgress] = useState(0)
  const [minTimeDone, setMinTimeDone] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  // Expose videoReady setter so HeroSection can call it
  useEffect(() => {
    (window as any).__preloaderVideoReady = () => setVideoReady(true)
    return () => { delete (window as any).__preloaderVideoReady }
  }, [])

  const tryExit = useCallback(() => {
    if (minTimeDone && videoReady && phase === 'loading') {
      setPhase('fading')
      onFading()
      // Tell hero to start playing video now that preloader is exiting
      if (typeof (window as any).__heroStartVideo === 'function') {
        ;(window as any).__heroStartVideo()
      }
      setTimeout(onComplete, 650)
    }
  }, [minTimeDone, videoReady, phase, onFading, onComplete])

  useEffect(() => { tryExit() }, [tryExit])

  // Minimum display time — 1.5s
  useEffect(() => {
    const t = setTimeout(() => setMinTimeDone(true), 1500)
    return () => clearTimeout(t)
  }, [])

  // Fallback — exit after 6s no matter what (video may never fire on slow connections)
  useEffect(() => {
    const t = setTimeout(() => {
      setVideoReady(true)
      setMinTimeDone(true)
    }, 6000)
    return () => clearTimeout(t)
  }, [])

  // Progress bar — runs to ~90% then waits for video
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) { clearInterval(interval); return 90 }
        return Math.min(prev + (prev < 60 ? 3 : 1.5), 90)
      })
    }, 30)
    return () => clearInterval(interval)
  }, [])

  // When video is ready, fill bar to 100%
  useEffect(() => {
    if (videoReady) setProgress(100)
  }, [videoReady])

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
            transition: 'width 0.15s linear',
          }}
        />
      </div>
    </div>
  )
}