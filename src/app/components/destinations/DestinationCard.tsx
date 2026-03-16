'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Destination, getDepartureStatus } from '@/app/data/destinations'

const StarRating = ({ stars }: { stars: number }) => (
  <div className='flex gap-0.5'>
    {[...Array(stars)].map((_, i) => (
      <svg key={i} width='11' height='11' viewBox='0 0 24 24' fill='#E76F51'>
        <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
      </svg>
    ))}
  </div>
)

export default function DestinationCard({ dest }: { dest: Destination }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Link
      ref={ref}
      href={`/destinations/${dest.slug}`}
      className={`group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-black/8 transition-all duration-500 hover:-translate-y-1 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      {/* Image */}
      <div className='relative h-52 w-full overflow-hidden flex-shrink-0'>
        <Image
          src={dest.image}
          alt={dest.name}
          fill
          className='object-cover group-hover:scale-105 transition-transform duration-700'
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          unoptimized
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/40 to-transparent' />

        {/* Region badge */}
        <div className='absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1'>
          <span className='text-[#163A5F] text-xs font-medium'>{dest.region}</span>
        </div>

        {/* Nights badge */}
        <div className='absolute bottom-3 left-3'>
          <span className='text-white text-sm font-semibold'>
            {dest.nights} Nights · {dest.days} Days
          </span>
        </div>
      </div>

      {/* Content — flex-1 so it fills remaining height */}
      <div className='flex flex-col flex-1 p-5'>

        {/* Name + Stars */}
        <div className='flex items-start justify-between gap-2 mb-1'>
          <div>
            <h3 className='font-heading text-[#163A5F] text-2xl font-semibold leading-tight'>
              {dest.name}
            </h3>
            <p className='text-[#1A1A1A]/45 text-xs mt-0.5'>{dest.country}</p>
          </div>
          <div className='flex flex-col items-end gap-1 flex-shrink-0'>
            <StarRating stars={dest.stars} />
            <span className='text-[#1A1A1A]/40 text-xs text-right'>{dest.hotelLabel}</span>
          </div>
        </div>

        {/* Perks */}
        <div className='flex flex-wrap gap-1.5 my-3'>
          {dest.perks.map((perk, i) => (
            <span
              key={i}
              className='bg-[#163A5F]/5 text-[#163A5F] text-xs px-2.5 py-1 rounded-full'
            >
              {perk}
            </span>
          ))}
        </div>

        {/* Departures */}
        <div className='flex flex-col gap-1.5 mb-4'>
          <p className='text-xs text-[#1A1A1A]/40 font-medium uppercase tracking-wider'>
            Departures
          </p>
          {dest.departures.map((dep, i) => {
            const status = getDepartureStatus(dep.startDate)
            return (
              <div key={i} className='flex items-center justify-between'>
                <span className={`text-xs ${status === 'past' ? 'text-[#1A1A1A]/30 line-through' : 'text-[#1A1A1A]/70'}`}>
                  {dep.label}
                </span>
                {status === 'past' ? (
                  <span className='text-xs text-[#1A1A1A]/30 bg-gray-100 rounded-full px-2 py-0.5'>
                    Departed
                  </span>
                ) : (
                  <span className='text-xs text-emerald-600 bg-emerald-50 rounded-full px-2 py-0.5'>
                    Open
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* Price + CTA — pushed to bottom with mt-auto */}
        <div className='border-t border-gray-100 mt-auto pt-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-xs text-[#1A1A1A]/40 mb-0.5'>Per person</p>
              <p className='text-[#163A5F] text-xl font-semibold'>{dest.priceLabel}</p>
            </div>
            <div className='flex items-center gap-1.5 text-[#E76F51] text-sm font-medium group-hover:gap-2.5 transition-all duration-200'>
              View Trip
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                <path d='M7 17L17 7M17 7H7M17 7v10' />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </Link>
  )
}