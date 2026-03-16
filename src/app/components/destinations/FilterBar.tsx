'use client'
import { useState } from 'react'
import { regions, priceRanges } from '@/app/data/destinations'

interface FilterBarProps {
  selectedRegion: string
  selectedPrice: number
  onRegionChange: (region: string) => void
  onPriceChange: (index: number) => void
  totalResults: number
}

export default function FilterBar({
  selectedRegion,
  selectedPrice,
  onRegionChange,
  onPriceChange,
  totalResults,
}: FilterBarProps) {
  const [priceOpen, setPriceOpen] = useState(false)

  return (
    <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10'>
      <div className='flex flex-wrap items-center gap-2'>

        {/* Region pills */}
        {regions.map((region) => (
          <button
            key={region}
            onClick={() => onRegionChange(region)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
              selectedRegion === region
                ? 'bg-[#163A5F] text-white shadow-sm'
                : 'bg-white text-[#1A1A1A]/60 border border-gray-200 hover:border-[#163A5F]/30 hover:text-[#163A5F]'
            }`}
          >
            {region}
          </button>
        ))}

        {/* Divider */}
        <div className='hidden sm:block w-px h-5 bg-gray-200 mx-1' />

        {/* Price — custom dropdown */}
        <div className='relative'>
          <button
            onClick={() => setPriceOpen(!priceOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all duration-200 ${
              selectedPrice > 0
                ? 'bg-[#163A5F] text-white border-[#163A5F]'
                : 'bg-white text-[#1A1A1A]/60 border-gray-200 hover:border-[#163A5F]/30 hover:text-[#163A5F]'
            }`}
          >
            {priceRanges[selectedPrice].label}
            <svg
              width='10'
              height='10'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
              className={`transition-transform duration-200 ${priceOpen ? 'rotate-180' : ''}`}
            >
              <path d='M6 9l6 6 6-6' />
            </svg>
          </button>

          {priceOpen && (
            <div className='absolute top-full left-0 mt-2 w-44 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden'>
              {priceRanges.map((range, index) => (
                <button
                  key={index}
                  onClick={() => { onPriceChange(index); setPriceOpen(false) }}
                  className={`w-full text-left px-4 py-2.5 text-xs transition-colors duration-150 ${
                    selectedPrice === index
                      ? 'text-[#163A5F] font-semibold bg-[#163A5F]/5'
                      : 'text-[#1A1A1A]/70 hover:bg-gray-50'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Results count */}
      <p className='text-sm text-[#1A1A1A]/40 whitespace-nowrap'>
        {totalResults} {totalResults === 1 ? 'destination' : 'destinations'} found
      </p>
    </div>
  )
}