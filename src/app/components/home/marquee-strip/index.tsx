'use client'
import { useEffect, useRef, useState } from 'react'
import CurvedLoop from '@/app/components/common/CurvedLoop'

const MarqueeStrip = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#F5F3EE] overflow-hidden py-2 transition-opacity duration-700 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <CurvedLoop
        marqueeText='Bali ✦ Tokyo ✦ Ibiza ✦ Dubai ✦ Santorini ✦ Lisbon ✦ Morocco ✦ Kyoto ✦ Solo Travel ✦ Small Groups ✦ Curated Trips ✦'
        speed={1.5}
        curveAmount={150}
        direction='left'
        interactive={true}
        className='fill-[#163A5F] text-[3rem] font-semibold tracking-wide'
      />
    </section>
  )
}

export default MarqueeStrip