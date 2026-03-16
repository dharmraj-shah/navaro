'use client'
import { useEffect, useRef, useState } from 'react'
import { Carousel, Card } from '@/app/components/ui/apple-cards-carousel'
import NavButton from '@/app/components/common/NavButton'

const featuredTrips = [
  { category: 'Indonesia', title: 'Bali', description: 'Lush rice terraces, ancient temples and vibrant beach culture await the solo explorer.', src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', href: '/destinations/bali', price: 'From $2,200' },
  { category: 'Japan', title: 'Tokyo', description: 'A dazzling collision of ultramodern and traditional, from neon-lit skyscrapers to historic temples.', src: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', href: '/destinations/tokyo', price: 'From $2,800' },
  { category: 'Spain', title: 'Ibiza', description: 'Beyond the parties lies a stunning island of hidden coves, whitewashed villages and crystal waters.', src: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80', href: '/destinations/ibiza', price: 'From $2,500' },
  { category: 'UAE', title: 'Dubai', description: 'Futuristic skylines, golden deserts and world-class experiences in the city of superlatives.', src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80', href: '/destinations/dubai', price: 'From $3,200' },
  { category: 'Greece', title: 'Santorini', description: 'Iconic white-washed architecture, volcanic beaches and breathtaking sunsets over the Aegean Sea.', src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80', href: '/destinations/santorini', price: 'From $2,900' },
]

const FeaturedTrips = () => {
  const headerRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [carouselVisible, setCarouselVisible] = useState(false)

  useEffect(() => {
    const headerObserver = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setHeaderVisible(true); headerObserver.disconnect() } },
      { threshold: 0.2 }
    )
    const carouselObserver = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setCarouselVisible(true); carouselObserver.disconnect() } },
      { threshold: 0.1 }
    )
    if (headerRef.current) headerObserver.observe(headerRef.current)
    if (carouselRef.current) carouselObserver.observe(carouselRef.current)
    return () => { headerObserver.disconnect(); carouselObserver.disconnect() }
  }, [])

  const cards = featuredTrips.map((trip, index) => (
    <Card key={index} card={trip} index={index} />
  ))

  return (
    <section className='w-full bg-[#F5F3EE] py-20'>
      <div className='container'>
        <div ref={headerRef} className='flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-4'>

          <div>
            {/* Tag */}
            <div
              className={`flex items-center gap-3 mb-4 transition-all duration-700 ease-out ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: '0ms' }}
            >
              <div className='h-px w-8 bg-[#E76F51]' />
              <span className='text-[#1A1A1A]/50 text-xs font-medium tracking-[0.2em] uppercase'>Curated Experiences</span>
            </div>

            {/* Heading line 1 */}
            <div
              className={`transition-all duration-700 ease-out ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: '120ms' }}
            >
              <h2 className='font-heading text-[#163A5F] text-4xl md:text-5xl font-semibold leading-tight max-w-md'>
                Destinations Worth
                <br />
                <span className='italic font-light'>Travelling For</span>
              </h2>
            </div>
          </div>

          {/* Button */}
          <div
            className={`self-start md:self-end transition-all duration-700 ease-out ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '250ms' }}
          >
            <NavButton href='/destinations' label='View All Destinations' variant='primary' />
          </div>

        </div>
      </div>

      {/* Carousel */}
      <div
        ref={carouselRef}
        className={`transition-all duration-700 ease-out ${carouselVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ transitionDelay: '100ms' }}
      >
        <Carousel items={cards} />
      </div>

    </section>
  )
}

export default FeaturedTrips