'use client'
import { useState, useEffect, useRef } from 'react'
import { destinations, priceRanges } from '@/app/data/destinations'
import DestinationCard from '@/app/components/destinations/DestinationCard'
import FilterBar from '@/app/components/destinations/FilterBar'
import CTABanner from '@/app/components/home/cta-banner'

const useInView = (threshold = 0.1) => {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect() } },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, inView }
}

export default function DestinationsPage() {
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0)
  const [heroVisible, setHeroVisible] = useState(false)
  const { ref: gridRef, inView: gridInView } = useInView(0.05)
  const { ref: ctaRef, inView: ctaInView } = useInView(0.2)

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  const filtered = destinations.filter((dest) => {
    const regionMatch = selectedRegion === 'All' || dest.region === selectedRegion
    const priceRange = priceRanges[selectedPriceIndex]
    const priceMatch = dest.price >= priceRange.min && dest.price <= priceRange.max
    return regionMatch && priceMatch
  })

  return (
    <main>

      {/* ── Hero ── */}
      <section className='relative w-full h-[55vh] min-h-[420px] flex items-end overflow-hidden'>
        <div
          className='absolute inset-0 bg-cover bg-center'
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80')` }}
        />
        <div
          className='absolute inset-0'
          style={{ background: 'linear-gradient(to top, rgba(13,32,53,0.96) 0%, rgba(13,32,53,0.55) 50%, rgba(13,32,53,0.25) 100%)' }}
        />

        <div className='relative z-10 container pb-14'>
          <div
            className={`flex items-center gap-3 mb-4 transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '0ms' }}
          >
            <div className='h-px w-8 bg-[#E76F51]' />
            <span className='text-white/50 text-xs font-medium tracking-[0.2em] uppercase'>
              Where will you go next?
            </span>
          </div>

          <div
            className={`transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '150ms' }}
          >
            <h1 className='font-heading text-white text-5xl md:text-6xl font-semibold leading-tight mb-4'>
              Trips Worth
              <br />
              <span className='italic font-light'>Leaving For</span>
            </h1>
          </div>

          <div
            className={`transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <p className='text-white/55 text-base max-w-md leading-relaxed'>
              Eight destinations. Sixteen departures a year. Every single one designed for people who refuse to travel ordinary.
            </p>
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className='bg-[#F5F3EE] py-16'>
        <div className='container'>

          {/* Filter bar — z-[100] so dropdown always sits above card transforms */}
          <div
            className={`relative z-[100] transition-all duration-700 ease-out ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <FilterBar
              selectedRegion={selectedRegion}
              selectedPrice={selectedPriceIndex}
              onRegionChange={setSelectedRegion}
              onPriceChange={setSelectedPriceIndex}
              totalResults={filtered.length}
            />
          </div>

          {/* Grid — z-0 so it never competes with the filter bar */}
          <div ref={gridRef} className='relative z-0'>
            {filtered.length > 0 ? (
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch'>
                {filtered.map((dest, index) => (
                  <div
                    key={dest.slug}
                    className={`h-full transition-all duration-700 ease-out ${
                      gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <DestinationCard dest={dest} />
                  </div>
                ))}
              </div>
            ) : (
              <div className='flex flex-col items-center justify-center py-24 text-center'>
                <p className='font-heading text-[#163A5F] text-2xl font-semibold mb-3'>
                  No destinations found
                </p>
                <p className='text-[#1A1A1A]/50 text-sm mb-6'>
                  Try adjusting your filters to see more results.
                </p>
                <button
                  onClick={() => { setSelectedRegion('All'); setSelectedPriceIndex(0) }}
                  className='text-[#E76F51] text-sm font-medium hover:text-[#C95C3E] transition-colors'
                >
                  Clear all filters →
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ── CTA Banner ── */}
      <div
        ref={ctaRef}
        className={`transition-all duration-700 ease-out ${ctaInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <CTABanner />
      </div>

    </main>
  )
} 