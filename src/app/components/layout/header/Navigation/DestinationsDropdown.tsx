'use client'
import Link from 'next/link'
import { useState } from 'react'
import { destinations } from '@/app/data/destinations'

interface DestinationsDropdownProps {
  isScrolled: boolean
}

const DestinationsDropdown = ({ isScrolled }: DestinationsDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <li
      className='relative list-none'
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger — now a Link to /destinations */}
      <Link
        href='/destinations'
        className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
          isScrolled
            ? 'text-[#1A1A1A] hover:text-[#163A5F] hover:bg-[#163A5F]/5'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }`}
      >
        Destinations
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='14'
          height='14'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d='M6 9l6 6 6-6' />
        </svg>
      </Link>

      {/* Invisible bridge */}
      <div className='absolute top-full left-0 w-full h-3' />

      {/* Dropdown Panel */}
      <div
        className={`absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-[480px] bg-white rounded-2xl shadow-xl border border-gray-100 transition-all duration-200 ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className='grid grid-cols-2'>

          {/* Left — Destinations list */}
          <div className='p-5 border-r border-gray-100'>
            <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-widest mb-3'>
              Our Destinations
            </p>
            <ul className='flex flex-col gap-0.5'>
              {destinations.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className='flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-150 hover:bg-[#163A5F]/5 group'
                  >
                    <span className='text-sm font-medium text-[#1A1A1A] group-hover:text-[#163A5F] transition-colors duration-150'>
                      {dest.name}
                    </span>
                    <span className='text-xs text-[#1A1A1A]/30 group-hover:text-[#163A5F]/50 transition-colors duration-150'>
                      {dest.country}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href='/destinations'
              className='flex items-center gap-1.5 mt-3 px-3 py-2 text-sm font-medium text-[#E76F51] hover:text-[#C95C3E] transition-colors group'
            >
              <span className='group-hover:translate-x-1 transition-transform duration-150'>View all destinations</span>
              <span className='group-hover:translate-x-1 transition-transform duration-150'>→</span>
            </Link>
          </div>

          {/* Right — Contact info */}
          <div className='p-5 bg-gray-50/50 rounded-r-2xl flex flex-col justify-between'>
            <div>
              <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-widest mb-4'>Get In Touch</p>
              <div className='flex flex-col gap-4'>
                <div>
                  <p className='text-xs text-[#1A1A1A]/40 mb-0.5'>Email us</p>
                  <a href='mailto:hello@navaro.com' className='text-sm font-medium text-[#163A5F] hover:text-[#E76F51] transition-colors'>
                    hello@navaro.com
                  </a>
                </div>
                <div>
                  <p className='text-xs text-[#1A1A1A]/40 mb-0.5'>Call us</p>
                  <a href='tel:+441234567890' className='text-sm font-medium text-[#163A5F] hover:text-[#E76F51] transition-colors'>
                    +44 1234 567 890
                  </a>
                </div>
                <div>
                  <p className='text-xs text-[#1A1A1A]/40 mb-1'>Response time</p>
                  <p className='text-sm text-[#1A1A1A]/60'>We reply within 24 hours</p>
                </div>
              </div>
            </div>
            <div className='mt-4 p-3 bg-[#163A5F]/5 rounded-xl'>
              <p className='text-xs text-[#1A1A1A]/50 leading-relaxed'>
                Each destination has one curated trip with limited group sizes.{' '}
                <span className='text-[#163A5F] font-medium'>Solo travellers welcome.</span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </li>
  )
}

export default DestinationsDropdown