'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { blogPosts } from '@/app/data/blog'

const useInView = (threshold = 0.05) => {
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

export default function BlogPage() {
  const [heroVisible, setHeroVisible] = useState(false)
  const { ref: gridRef, inView: gridInView } = useInView()
  const { ref: ctaRef, inView: ctaInView } = useInView(0.2)

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 150)
    return () => clearTimeout(t)
  }, [])

  return (
    <main className='bg-[#F5F3EE]'>

      {/* ── Hero ── */}
      <section className='bg-[#163A5F] pt-24 pb-20'>
        <div className='container'>
          <div
            className={`flex items-center gap-3 mb-6 transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <div className='h-px w-8 bg-[#E76F51]' />
            <span className='text-white/50 text-xs font-medium tracking-[0.2em] uppercase'>Travel Journal</span>
            <div className='h-px w-8 bg-[#E76F51]' />
          </div>
          <div
            className={`transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '120ms' }}
          >
            <h1 className='font-heading text-white text-5xl md:text-6xl font-semibold leading-tight mb-4'>
              Travel tips, trip diaries
              <br />
              <span className='italic font-light'>and honest guides.</span>
            </h1>
          </div>
          <div
            className={`transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '250ms' }}
          >
            <p className='text-white/50 text-base max-w-lg leading-relaxed'>
              Everything we know about solo travel, group dynamics, packing and the destinations we run — written by the people who actually do it.
            </p>
          </div>
        </div>
      </section>

      {/* ── Articles grid ── */}
      <section className='py-16 lg:py-20'>
        <div className='container'>

          <div
            className={`transition-all duration-500 ease-out mb-10 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '350ms' }}
          >
            <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-wider'>All Articles</p>
          </div>

          <div
            ref={gridRef}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          >
            {blogPosts.map((post, i) => (
              <div
                key={post.slug}
                className={`transition-all duration-700 ease-out ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className='group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 h-full'
                >
                  {/* Image — fixed height */}
                  <div className='relative h-40 w-full overflow-hidden flex-shrink-0'>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className='object-cover group-hover:scale-105 transition-transform duration-700'
                      unoptimized
                    />
                  </div>

                  {/* Content */}
                  <div className='flex flex-col flex-1 p-4'>
                    {/* Meta */}
                    <div className='flex items-center gap-2 mb-3'>
                      <span className='text-xs font-semibold text-[#E76F51] uppercase tracking-wider'>{post.category}</span>
                      <span className='text-[#1A1A1A]/30 text-xs'>·</span>
                      <span className='text-[#1A1A1A]/40 text-xs'>{post.readTime}</span>
                    </div>

                    {/* Title */}
                    <h2 className='font-heading text-[#163A5F] text-base font-semibold leading-snug mb-2 group-hover:text-[#0d2740] transition-colors'>
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className='text-[#1A1A1A]/55 text-sm leading-relaxed flex-1 mb-3 line-clamp-2'>
                      {post.excerpt}
                    </p>

                    {/* CTA */}
                    <div className='flex items-center gap-1.5 text-[#E76F51] text-sm font-medium group-hover:gap-2.5 transition-all duration-200 mt-auto'>
                      Read Article
                      <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                        <path d='M7 17L17 7M17 7H7M17 7v10'/>
                      </svg>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── CTA ── */}
      <section className='py-16 bg-[#163A5F]'>
        <div ref={ctaRef} className='container'>
          <div className={`flex flex-col lg:flex-row items-center justify-between gap-8 transition-all duration-700 ease-out ${ctaInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div>
              <div className='flex items-center gap-3 mb-4'>
                <div className='h-px w-8 bg-[#E76F51]' />
                <span className='text-white/40 text-xs font-medium tracking-[0.2em] uppercase'>Start Your Journey</span>
              </div>
              <h2 className='font-heading text-white text-3xl md:text-4xl font-semibold leading-tight mb-2'>
                Ready to stop reading
                <br />
                <span className='italic font-light'>and start travelling?</span>
              </h2>
              <p className='text-white/50 text-sm leading-relaxed max-w-md'>
                Browse our{' '}
                <Link href='/destinations' className='text-[#E76F51] hover:text-[#C95C3E] underline underline-offset-2 transition-colors'>curated destinations</Link>
                {' '}or{' '}
                <Link href='/contact' className='text-[#E76F51] hover:text-[#C95C3E] underline underline-offset-2 transition-colors'>get in touch</Link>
                {' '}and we'll help you find the right trip.
              </p>
            </div>
            <div className='flex flex-col sm:flex-row gap-3 flex-shrink-0'>
              <Link
                href='/destinations'
                className='inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 w-fit bg-[#E76F51] hover:bg-[#C95C3E] text-white shadow-md shadow-[#E76F51]/20 group'
              >
                <div className='flex items-center gap-3 px-5 py-2'>
                  <span className='whitespace-nowrap'>Explore Trips</span>
                  <span className='w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center flex-shrink-0 transition-colors'>
                    <svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><path d='M5 12h14M12 5l7 7-7 7'/></svg>
                  </span>
                </div>
              </Link>
              <Link
                href='/contact'
                className='inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 w-fit bg-white/10 hover:bg-white/20 text-white border border-white/20 group'
              >
                <div className='flex items-center gap-3 px-5 py-2'>
                  <span className='whitespace-nowrap'>Contact Us</span>
                  <span className='w-7 h-7 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center flex-shrink-0 transition-colors'>
                    <svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><path d='M5 12h14M12 5l7 7-7 7'/></svg>
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}