'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'

export default function WhyNavaro() {
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [imageVisible, setImageVisible] = useState(false)
  const [contentVisible, setContentVisible] = useState(false)

  useEffect(() => {
    const imageObserver = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setImageVisible(true); imageObserver.disconnect() } },
      { threshold: 0.15 }
    )
    const contentObserver = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setContentVisible(true); contentObserver.disconnect() } },
      { threshold: 0.15 }
    )
    if (imageRef.current) imageObserver.observe(imageRef.current)
    if (contentRef.current) contentObserver.observe(contentRef.current)
    return () => { imageObserver.disconnect(); contentObserver.disconnect() }
  }, [])

  return (
    <section className='w-full bg-[#F5F3EE] py-20 lg:py-28'>
      <div className='container'>
        <div className='flex flex-col lg:flex-row items-center gap-10 lg:gap-16'>

          <div
            ref={imageRef}
            className={`relative shadow-2xl shadow-[#163A5F]/20 rounded-3xl overflow-hidden w-full lg:w-1/2 min-w-0 transition-all duration-700 ease-out ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <img
              className='w-full object-cover rounded-3xl h-[320px] md:h-[450px] lg:h-[520px]'
              src='/images/why-navaro/curated-trips.jpg'
              alt='Why Navaro'
            />
          </div>

          <div
            ref={contentRef}
            className={`w-full lg:w-1/2 min-w-0 transition-all duration-700 ease-out delay-200 ${
              contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className='flex items-center gap-3 mb-4'>
              <div className='h-px w-8 bg-[#E76F51]' />
              <span className='text-[#1A1A1A]/50 text-xs font-medium tracking-[0.2em] uppercase'>Why Navaro</span>
            </div>

            <h2 className='font-heading text-[#163A5F] text-4xl md:text-5xl font-semibold leading-tight mb-6'>
              Travel That Feels
              <br />
              <span className='italic font-light'>Different</span>
            </h2>

            <div className='w-24 h-[3px] rounded-full bg-gradient-to-r from-[#E76F51] to-[#E76F51]/20 mb-6' />

            <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>
              Navaro was built for one kind of traveller — the solo explorer who refuses to compromise. Every trip we offer is obsessively curated, intentionally small, and designed to feel anything but ordinary.
            </p>
            <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>
              We don't offer hundreds of trips. We offer the right ones. Each destination has been personally scouted and refined to meet one standard — extraordinary. Two departures per year, max 25 per group.
            </p>
            <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-8'>
              From the moment you enquire to the moment you land back home, we handle every detail. Your only job is to show up and experience it.
            </p>

            {/* New button style */}
            <Link
              href='/about'
              className='inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 w-fit bg-[#163A5F] hover:bg-[#0d2740] text-white shadow-md shadow-[#163A5F]/20 hover:shadow-lg hover:shadow-[#163A5F]/30 group'
            >
              <div className='flex items-center gap-3 px-5 py-2'>
                <span className='whitespace-nowrap'>Know More</span>
                <span className='w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center flex-shrink-0 transition-colors'>
                  <Icon icon='heroicons:arrow-right' width='13' />
                </span>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}