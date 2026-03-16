'use client'
import Link from 'next/link'

const OfferStrip = () => {
  return (
    <div className='w-full bg-[#163A5F] py-3 px-4'>
      <div className='container'>
        <div className='flex items-center justify-between gap-4'>

          {/* Left — Offer text */}
          <div className='flex items-center gap-3 flex-1 justify-start'>
            <p className='text-white/90 text-sm font-medium text-center'>
              Early Bird: Get{' '}
              <span className='text-[#E76F51] font-semibold'>5% off</span>
              {' '}when you pay in advance —{' '}
              <span className='text-white/70'>Limited spots available</span>
            </p>
          </div>

          {/* Right — CTA */}
          <Link
            href='/destinations'
            className='hidden sm:flex group items-center gap-3 py-1.5 pl-4 pr-1.5 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-200 overflow-hidden flex-shrink-0'
          >
            <span className='group-hover:translate-x-8 transform transition-transform duration-300 ease-in-out whitespace-nowrap'>
              View Trips
            </span>
            <svg
              width='24'
              height='24'
              viewBox='0 0 32 32'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              className='group-hover:-translate-x-[68px] transition-transform duration-300 ease-in-out flex-shrink-0'
            >
              <rect width='32' height='32' rx='16' fill='white' fillOpacity='0.15' />
              <path
                d='M11.832 11.3334H20.1654M20.1654 11.3334V19.6668M20.1654 11.3334L11.832 19.6668'
                stroke='white'
                strokeWidth='1.42857'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </Link>

        </div>
      </div>
    </div>
  )
}

export default OfferStrip