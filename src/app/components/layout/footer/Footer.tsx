'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEnquiryModal } from '@/app/context/EnquiryModalContext'
import { destinations } from '@/app/data/destinations'

const Footer = () => {
  const { openModal } = useEnquiryModal()
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-[#163A5F] text-white'>

      {/* ── Main Footer ── */}
      <div className='container py-16 lg:py-20'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12'>

          {/* Col 1 — Brand */}
          <div className='flex flex-col gap-6'>
            <Image
              src='/images/logo/logo-white.svg'
              alt='Navaro'
              width={130}
              height={40}
              style={{ width: 'auto', height: 'auto' }}
            />
            <p className='text-white/60 text-sm leading-relaxed'>
              Curated travel experiences for solo explorers. Small groups, big adventures, unforgettable memories.
            </p>

            {/* Social Links */}
            <div className='flex items-center gap-3'>
              <a
                href='https://instagram.com'
                target='_blank'
                rel='noopener noreferrer'
                className='w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all duration-200'
                aria-label='Instagram'
              >
                <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                  <rect x='2' y='2' width='20' height='20' rx='5' ry='5' />
                  <circle cx='12' cy='12' r='4' />
                  <circle cx='17.5' cy='6.5' r='0.5' fill='currentColor' />
                </svg>
              </a>
              <a
                href='https://facebook.com'
                target='_blank'
                rel='noopener noreferrer'
                className='w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all duration-200'
                aria-label='Facebook'
              >
                <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' />
                </svg>
              </a>
              <a
                href='https://twitter.com'
                target='_blank'
                rel='noopener noreferrer'
                className='w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all duration-200'
                aria-label='Twitter / X'
              >
                <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='currentColor'>
                  <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
                </svg>
              </a>
              <a
                href='https://linkedin.com'
                target='_blank'
                rel='noopener noreferrer'
                className='w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all duration-200'
                aria-label='LinkedIn'
              >
                <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' />
                  <rect x='2' y='9' width='4' height='12' />
                  <circle cx='4' cy='4' r='2' />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 — Destinations */}
          <div className='flex flex-col gap-6 lg:pl-8'>
            <p className='text-xs font-semibold uppercase tracking-widest text-white/40'>
              Destinations
            </p>
            <ul className='flex flex-col gap-3'>
              {destinations.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className='text-sm text-white/60 hover:text-white transition-colors duration-200 group flex items-center gap-2'
                  >
                    <span className='group-hover:translate-x-1 transition-transform duration-200'>
                      {dest.name}
                    </span>
                    <span className='text-white/30 text-xs group-hover:text-white/50 transition-colors'>
                      {dest.country}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Quick Links */}
          <div className='flex flex-col gap-6 lg:pl-8'>
            <p className='text-xs font-semibold uppercase tracking-widest text-white/40'>
              Quick Links
            </p>
            <ul className='flex flex-col gap-3'>
              {[
                { label: 'Home', href: '/' },
                { label: 'Destinations', href: '/destinations' },
                { label: 'About Us', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='text-sm text-white/60 hover:text-white transition-colors duration-200 flex items-center gap-1.5 group'
                  >
                    <span className='group-hover:translate-x-1 transition-transform duration-200'>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + CTA */}
          <div className='flex flex-col gap-6 lg:pl-8'>
            <p className='text-xs font-semibold uppercase tracking-widest text-white/40'>
              Get In Touch
            </p>
            <div className='flex flex-col gap-4'>
              <div>
                <p className='text-xs text-white/30 mb-1'>Email</p>
                <a
                  href='mailto:hello@navaro.com'
                  className='text-sm text-white/70 hover:text-white transition-colors duration-200'
                >
                  hello@navaro.com
                </a>
              </div>
              <div>
                <p className='text-xs text-white/30 mb-1'>Phone</p>
                <a
                  href='tel:+441234567890'
                  className='text-sm text-white/70 hover:text-white transition-colors duration-200'
                >
                  +44 1234 567 890
                </a>
              </div>
              <div>
                <p className='text-xs text-white/30 mb-1'>Response time</p>
                <p className='text-sm text-white/70'>Within 24 hours</p>
              </div>
            </div>

            {/* Book Now CTA */}
            <button
              onClick={openModal}
              className='flex group items-center gap-4 py-2 pl-5 pr-2 rounded-full text-sm font-medium bg-[#E76F51] text-white border border-[#E76F51] hover:bg-[#C95C3E] hover:border-[#C95C3E] transition-all duration-300 overflow-hidden w-fit'
            >
              <span className='group-hover:translate-x-8 transform transition-transform duration-300 ease-in-out whitespace-nowrap'>
                Book Now
              </span>
              <svg
                width='32'
                height='32'
                viewBox='0 0 32 32'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                className='group-hover:-translate-x-22 transition-transform duration-300 ease-in-out flex-shrink-0'
              >
                <rect width='32' height='32' rx='16' fill='white' />
                <path
                  d='M11.832 11.3334H20.1654M20.1654 11.3334V19.6668M20.1654 11.3334L11.832 19.6668'
                  stroke='#E76F51'
                  strokeWidth='1.42857'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className='border-t border-white/10'>
        <div className='container py-6 flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-xs text-white/40'>
            © {currentYear} Navaro. All rights reserved. Design by:{' '}
            <a
              href='https://webpaitech.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-white/60 hover:text-white transition-colors duration-200 underline underline-offset-2'
            >
              Webpai Tech
            </a>
          </p>
          <div className='flex items-center gap-6'>
            <Link
              href='/privacy-policy'
              className='text-xs text-white/40 hover:text-white/70 transition-colors'
            >
              Privacy Policy
            </Link>
            <Link
              href='/terms-and-conditions'
              className='text-xs text-white/40 hover:text-white/70 transition-colors'
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer