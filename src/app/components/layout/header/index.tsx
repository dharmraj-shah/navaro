'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Icon } from '@iconify/react'
import Logo from './Logo'
import { headerData } from './Navigation/Menudata'
import DestinationsDropdown from './Navigation/DestinationsDropdown'
import { useEnquiryModal } from '@/app/context/EnquiryModalContext'
import { destinations } from '@/app/data/destinations'

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileDestOpen, setMobileDestOpen] = useState(false)
  const pathname = usePathname()
  const { openModal } = useEnquiryModal()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY >= 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setSidebarOpen(false)
    setMobileDestOpen(false)
  }, [pathname])

  return (
    <>
      <header className='fixed top-0 z-50 w-full'>
        <div className='container'>
          <nav
            className={`flex items-center justify-between px-6 py-3 transition-all duration-300 ease-in-out ${
              isScrolled
                ? 'mt-4 rounded-full bg-white/80 backdrop-blur-md shadow-[0px_2px_16px_0px_rgba(0,0,0,0.08)]'
                : 'bg-transparent'
            }`}
          >
            {/* ── Logo ── */}
            <Logo isScrolled={isScrolled} />

            {/* ── Desktop Nav ── */}
            <ul className='hidden lg:flex items-center gap-1'>
              <li>
                <Link
                  href='/'
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isScrolled
                      ? pathname === '/' ? 'text-[#163A5F] bg-[#163A5F]/10' : 'text-[#1A1A1A] hover:text-[#163A5F] hover:bg-[#163A5F]/5'
                      : pathname === '/' ? 'text-white bg-white/20' : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Home
                </Link>
              </li>
              <DestinationsDropdown isScrolled={isScrolled} />
              {headerData.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isScrolled
                        ? pathname === item.href ? 'text-[#163A5F] bg-[#163A5F]/10' : 'text-[#1A1A1A] hover:text-[#163A5F] hover:bg-[#163A5F]/5'
                        : pathname === item.href ? 'text-white bg-white/20' : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* ── Book Now + Hamburger ── */}
            <div className='flex items-center gap-4'>

              {/* Book Now — desktop — new button style */}
              <button
                onClick={openModal}
                className={`hidden lg:inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 group w-fit ${
                  isScrolled
                    ? 'bg-[#163A5F] hover:bg-[#0d2740] text-white shadow-md shadow-[#163A5F]/20'
                    : 'bg-white hover:bg-white/90 text-[#163A5F] shadow-md shadow-black/10'
                }`}
              >
                <div className='flex items-center gap-3 px-5 py-2'>
                  <span className='whitespace-nowrap'>Book Now</span>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                    isScrolled ? 'bg-white/20 group-hover:bg-white/30 text-white' : 'bg-[#163A5F]/10 group-hover:bg-[#163A5F]/20 text-[#163A5F]'
                  }`}>
                    <Icon icon='heroicons:arrow-right' width='13' />
                  </span>
                </div>
              </button>

              {/* Hamburger */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className='lg:hidden flex flex-col gap-1.5 p-1'
                aria-label='Open menu'
              >
                <span className={`block h-0.5 w-6 transition-colors duration-200 ${isScrolled ? 'bg-[#163A5F]' : 'bg-white'}`} />
                <span className={`block h-0.5 w-6 transition-colors duration-200 ${isScrolled ? 'bg-[#163A5F]' : 'bg-white'}`} />
                <span className={`block h-0.5 w-4 transition-colors duration-200 ${isScrolled ? 'bg-[#163A5F]' : 'bg-white'}`} />
              </button>
            </div>
          </nav>
        </div>

        {/* ── Mobile Overlay ── */}
        {sidebarOpen && (
          <div className='fixed inset-0 bg-black/50 z-40' onClick={() => setSidebarOpen(false)} />
        )}

        {/* ── Mobile Drawer ── */}
        <div
          className={`lg:hidden fixed top-0 right-0 h-full w-full max-w-xs bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out ${
            sidebarOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className='flex items-center justify-between p-6 border-b border-gray-100'>
            <Logo isScrolled={true} />
            <button onClick={() => setSidebarOpen(false)} aria-label='Close menu' className='p-2 rounded-full hover:bg-gray-100 transition-colors'>
              <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                <path d='M18 6L6 18M6 6l12 12' />
              </svg>
            </button>
          </div>

          <ul className='flex flex-col p-4 gap-1'>
            <li>
              <Link href='/' className='block px-4 py-2.5 rounded-full text-sm font-medium text-[#1A1A1A] hover:text-[#163A5F] hover:bg-[#163A5F]/5 transition-colors'>
                Home
              </Link>
            </li>
            <li>
              <button
                onClick={() => setMobileDestOpen(!mobileDestOpen)}
                className='w-full flex items-center justify-between px-4 py-2.5 rounded-full text-sm font-medium text-[#1A1A1A] hover:text-[#163A5F] hover:bg-[#163A5F]/5 transition-colors'
              >
                Destinations
                <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className={`transition-transform duration-200 ${mobileDestOpen ? 'rotate-180' : ''}`}>
                  <path d='M6 9l6 6 6-6' />
                </svg>
              </button>
              {mobileDestOpen && (
                <ul className='ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-[#163A5F]/10 pl-2'>
                  {destinations.map((dest) => (
                    <li key={dest.slug}>
                      <Link href={`/destinations/${dest.slug}`} className='flex items-center justify-between px-4 py-2 rounded-full text-sm text-[#1A1A1A]/60 hover:text-[#163A5F] hover:bg-[#163A5F]/5 transition-all duration-150 group'>
                        <span>{dest.name}</span>
                        <span className='text-xs text-[#1A1A1A]/30 group-hover:text-[#163A5F]/50 transition-colors'>{dest.country}</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href='/destinations' className='block px-4 py-2 rounded-full text-sm font-medium text-[#E76F51] hover:text-[#C95C3E] transition-colors'>
                      View all →
                    </Link>
                  </li>
                </ul>
              )}
            </li>
            {headerData.map((item, index) => (
              <li key={index}>
                <Link href={item.href} className='block px-4 py-2.5 rounded-full text-sm font-medium text-[#1A1A1A] hover:text-[#163A5F] hover:bg-[#163A5F]/5 transition-colors'>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Drawer Book Now — new style */}
          <div className='px-4 mt-2'>
            <button
              onClick={() => { openModal(); setSidebarOpen(false) }}
              className='inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 w-fit bg-[#163A5F] hover:bg-[#0d2740] text-white shadow-md shadow-[#163A5F]/20 group'
            >
              <div className='flex items-center gap-3 px-5 py-2'>
                <span className='whitespace-nowrap'>Book Now</span>
                <span className='w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center flex-shrink-0 transition-colors text-white'>
                  <Icon icon='heroicons:arrow-right' width='13' />
                </span>
              </div>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header