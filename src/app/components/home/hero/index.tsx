'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useEnquiryModal } from '@/app/context/EnquiryModalContext'
import Link from 'next/link'
import Image from 'next/image'
import { destinations } from '@/app/data/destinations'
import ShinyText from '@/app/components/common/ShinyText'
import { Icon } from '@iconify/react'

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { openModal } = useEnquiryModal()
  const [isLoaded, setIsLoaded] = useState(false)
  const [contentVisible, setContentVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)
  const totalSlides = destinations.length

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  const resetAutoPlay = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    autoPlayRef.current = setInterval(nextSlide, 3000)
  }, [nextSlide])

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    document.documentElement.style.scrollBehavior = ''

    // Wait for preloader to finish (2200ms display + 600ms fade + small buffer)
    const preloaderDuration = 2200

    const videoTimer = setTimeout(() => {
      const video = videoRef.current
      if (video) {
        video.load()
        video.play().catch(() => {})
      }
    }, preloaderDuration)

    const contentTimer = setTimeout(() => setContentVisible(true), preloaderDuration + 200)

    resetAutoPlay()

    return () => {
      clearTimeout(videoTimer)
      clearTimeout(contentTimer)
      if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    }
  }, [resetAutoPlay])

  const handlePrev = () => { prevSlide(); resetAutoPlay() }
  const handleNext = () => { nextSlide(); resetAutoPlay() }

  const visibleDestinations = [
    destinations[currentSlide % totalSlides],
    destinations[(currentSlide + 1) % totalSlides],
  ]

  return (
    <section className='relative w-full h-screen min-h-[700px] overflow-hidden'>

      {/* ── Fallback bg ── */}
      <div className='absolute inset-0 bg-[#0d2235]' />

      {/* ── Poster image — shows while video waits ── */}
{/*       <div
        className='absolute inset-0 bg-cover bg-center'
        style={{ backgroundImage: `url('/images/trips/bali/bali-1.webp')` }}
      />
*/}
      {/* ── Video — starts after preloader ── */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload='none'
        onCanPlay={() => setIsLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <source src='/videos/hero-reel.mp4' type='video/mp4' />
      </video>

      {/* ── Gradient Overlays ── */}
      <div className='absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/75' />
      <div className='absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent' />

      {/* ── Bottom vignette ── */}
      <div className='absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/60 to-transparent pointer-events-none' />

      {/* ── Full height layout ── */}
      <div className='relative z-10 h-full flex flex-col justify-between pt-28 pb-10'>

        {/* ── Center — Tag + Headline + Subheading + CTAs ── */}
        <div className='flex-1 flex items-center justify-center px-4'>
          <div className='text-center max-w-3xl w-full'>

            {/* Tag */}
            <div
              className={`flex items-center justify-center gap-3 mb-6 transition-all duration-700 ease-out ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0ms' }}
            >
              <div className='h-px w-8 bg-[#E76F51]' />
              <span className='text-white/70 text-xs font-medium tracking-[0.2em] uppercase'>
                Curated Solo Travel
              </span>
              <div className='h-px w-8 bg-[#E76F51]' />
            </div>

            {/* Headline */}
            <div
              className={`transition-all duration-700 ease-out ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              <h1 className='text-white leading-[1.05] mb-5 text-5xl md:text-6xl lg:text-7xl font-semibold font-heading'>
                Discover the World,
                <br />
                <span className='italic font-light'>Your Way</span>
              </h1>
            </div>

            {/* Subheading */}
            <div
              className={`transition-all duration-700 ease-out ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '250ms' }}
            >
              <p className='text-white/65 text-base md:text-lg leading-relaxed mb-8 max-w-lg mx-auto'>
                Curated trips for solo explorers. Small groups, handpicked destinations, and experiences that stay with you forever.
              </p>
            </div>

            {/* CTAs */}
            <div
              className={`flex flex-wrap items-center justify-center gap-4 transition-all duration-700 ease-out ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '350ms' }}
            >
              <Link
                href='/destinations'
                className='inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 w-fit bg-white/15 hover:bg-white/25 text-white border border-white/30 hover:border-white/50 backdrop-blur-sm group'
              >
                <div className='flex items-center gap-3 px-5 py-2'>
                  <span className='whitespace-nowrap'>Explore Trips</span>
                  <span className='w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center flex-shrink-0 transition-colors'>
                    <Icon icon='heroicons:arrow-right' width='13' />
                  </span>
                </div>
              </Link>

              <button
                onClick={openModal}
                className='inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 w-fit bg-[#E76F51] hover:bg-[#C95C3E] text-white shadow-lg shadow-[#E76F51]/30 hover:shadow-xl hover:shadow-[#E76F51]/40 group'
              >
                <div className='flex items-center gap-3 px-5 py-2'>
                  <span className='whitespace-nowrap'>Book Now</span>
                  <span className='w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center flex-shrink-0 transition-colors'>
                    <Icon icon='heroicons:arrow-right' width='13' />
                  </span>
                </div>
              </button>
            </div>

          </div>
        </div>

        {/* ── Bottom Row — Stats left, Cards right ── */}
        <div
          className={`transition-all duration-700 ease-out ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <div className='container'>
            <div className='flex items-end justify-between gap-8'>

              {/* ── Stats — Desktop ── */}
              <div className='hidden lg:flex flex-col gap-3'>
                <div className='flex items-center gap-2 mb-1'>
                  <div className='flex gap-0.5'>
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width='13' height='13' viewBox='0 0 24 24' fill='#E76F51'>
                        <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
                      </svg>
                    ))}
                  </div>
                  <span className='text-white/60 text-sm'>750+ happy travellers</span>
                </div>
                <div className='flex items-center gap-5'>
                  <div>
                    <p className='text-white text-3xl font-semibold leading-none'>2</p>
                    <p className='text-white/40 text-xs mt-1'>Departures / year</p>
                  </div>
                  <div className='w-px h-8 bg-white/15' />
                  <div>
                    <p className='text-white text-3xl font-semibold leading-none'>25</p>
                    <p className='text-white/40 text-xs mt-1'>Max group size</p>
                  </div>
                  <div className='w-px h-8 bg-white/15' />
                  <div>
                    <p className='text-white text-3xl font-semibold leading-none'>7+</p>
                    <p className='text-white/40 text-xs mt-1'>Destinations</p>
                  </div>
                </div>
              </div>

              {/* ── Stats — Mobile ── */}
              <div className='flex lg:hidden items-center gap-3'>
                <div className='flex gap-0.5'>
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width='11' height='11' viewBox='0 0 24 24' fill='#E76F51'>
                      <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
                    </svg>
                  ))}
                </div>
                <span className='text-white/60 text-xs'>50+ travellers</span>
                <div className='w-px h-3 bg-white/20' />
                <span className='text-white/60 text-xs'>Max 10 per group</span>
              </div>

              {/* ── Trip Cards — Desktop only ── */}
              <div className='hidden lg:flex flex-col gap-3 w-[400px] flex-shrink-0 pr-2'>
                <div className='flex gap-3'>
                  {visibleDestinations.map((dest, index) => (
                    <Link
                      key={`${dest.slug}-${index}`}
                      href={`/destinations/${dest.slug}`}
                      className='group flex-1 rounded-2xl overflow-hidden bg-black/30 backdrop-blur-md border border-white/10 hover:border-white/25 transition-all duration-300'
                    >
                      <div className='relative h-28 w-full overflow-hidden'>
                        <Image
                          src={dest.image}
                          alt={dest.name}
                          fill
                          className='object-cover group-hover:scale-105 transition-transform duration-500'
                          sizes='200px'
                          unoptimized
                        />
                        <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent' />
                        <div className='absolute top-2 right-2 bg-black/50 backdrop-blur-sm border border-white/10 rounded-full px-2.5 py-0.5'>
                          <span className='text-white text-xs font-medium'>{dest.price}</span>
                        </div>
                      </div>
                      <div className='p-3 flex items-center justify-between'>
                        <div>
                          <p className='text-white text-sm font-semibold'>{dest.name}</p>
                          <p className='text-white/40 text-xs'>{dest.country}</p>
                        </div>
                        <div className='w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-white/20 group-hover:border-white/30 transition-all duration-200'>
                          <svg width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                            <path d='M7 17L17 7M17 7H7M17 7v10' />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className='flex items-center justify-between px-1'>
                  <div className='flex gap-1.5 items-center'>
                    {destinations.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setCurrentSlide(i); resetAutoPlay() }}
                        className={`transition-all duration-300 rounded-full ${
                          i === currentSlide
                            ? 'w-5 h-1.5 bg-white'
                            : 'w-1.5 h-1.5 bg-white/25 hover:bg-white/50'
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                  <div className='flex gap-2'>
                    <button
                      onClick={handlePrev}
                      className='w-7 h-7 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all duration-200'
                      aria-label='Previous'
                    >
                      <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                        <path d='M15 18l-6-6 6-6' />
                      </svg>
                    </button>
                    <button
                      onClick={handleNext}
                      className='w-7 h-7 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all duration-200'
                      aria-label='Next'
                    >
                      <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                        <path d='M9 18l6-6-6-6' />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* ── Scroll Indicator ── */}
      <div
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-1.5 transition-all duration-700 ${
          contentVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '800ms' }}
      >
        <ShinyText
          text='SCROLL'
          speed={3}
          color='rgba(255,255,255,0.2)'
          shineColor='rgba(255,255,255,0.6)'
          spread={90}
          className='text-xs tracking-[0.2em]'
        />
        <div className='w-px h-6 bg-gradient-to-b from-white/80 to-transparent animate-pulse' />
      </div>

    </section>
  )
}

export default HeroSection