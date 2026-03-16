'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import { useEnquiryModal } from '@/app/context/EnquiryModalContext'

export default function CTABanner() {
  const { openModal } = useEnquiryModal()
  const contentRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.2 }
    )
    if (contentRef.current) observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className='relative w-full h-[75vh] min-h-[520px] overflow-hidden flex items-center justify-center'>

      <Image
        src='https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=1600&q=80'
        alt='Your next adventure'
        fill
        className='object-cover object-center'
        unoptimized
      />
      <div className='absolute inset-0' style={{ background: 'rgba(10,20,35,0.55)' }} />
      <div className='absolute top-0 left-0 right-0 h-40 pointer-events-none z-10' style={{ background: 'linear-gradient(to bottom, #F5F3EE 0%, transparent 100%)' }} />
      <div className='absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10' style={{ background: 'linear-gradient(to top, #163A5F 0%, transparent 100%)' }} />

      <div ref={contentRef} className='relative z-20 flex flex-col items-center text-center px-4'>

        {/* Heading line 1 */}
        <div
          className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0ms' }}
        >
          <h2 className='font-heading text-white text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-4 max-w-3xl'>
            Turn Your Travel
            <br />
            <span className='italic font-light'>Dreams Into Reality</span>
          </h2>
        </div>

        {/* Subtext */}
        <div
          className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          style={{ transitionDelay: '150ms' }}
        >
          <p className='text-white/60 text-sm md:text-base mb-10 max-w-md leading-relaxed'>
            From the first enquiry to the final destination, we design journeys you'll remember forever.
          </p>
        </div>

        {/* Button */}
        <div
          className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          style={{ transitionDelay: '300ms' }}
        >
          <button
            onClick={openModal}
            className='flex group items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 w-fit bg-white text-[#163A5F] hover:bg-white/90 shadow-xl shadow-black/20'
          >
            <div className='flex items-center gap-3 px-5 py-2'>
              <span className='whitespace-nowrap'>Book a Trip</span>
              <span className='w-7 h-7 rounded-full bg-[#163A5F] flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-[#0d2740]'>
                <Icon icon='heroicons:arrow-right' width='13' className='text-white' />
              </span>
            </div>
          </button>
        </div>

      </div>
    </section>
  )
}