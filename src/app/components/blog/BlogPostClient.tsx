'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BlogPost } from '@/app/data/blog'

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

export default function BlogPostClient({ post, related }: { post: BlogPost; related: BlogPost[] }) {
  const [heroVisible, setHeroVisible] = useState(false)
  const { ref: articleRef, inView: articleInView } = useInView(0.05)
  const { ref: relatedRef, inView: relatedInView } = useInView(0.1)

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <main className='bg-[#F5F3EE]'>

      {/* ── Hero image ── */}
      <section className='relative w-full h-[55vh] min-h-[400px] overflow-hidden'>
        <Image
          src={post.image}
          alt={post.title}
          fill
          className='object-cover'
          unoptimized
          priority
        />
        <div className='absolute inset-0' style={{ background: 'linear-gradient(to top, rgba(13,32,53,0.92) 0%, rgba(13,32,53,0.4) 60%, rgba(13,32,53,0.15) 100%)' }} />

        <div className='relative z-10 container h-full flex flex-col justify-end pb-12'>

          {/* Back link */}
          <div
            className={`mb-6 transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <Link
              href='/blog'
              className='inline-flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors group'
            >
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='group-hover:-translate-x-0.5 transition-transform'>
                <path d='M19 12H5M12 19l-7-7 7-7'/>
              </svg>
              Back to Journal
            </Link>
          </div>

          {/* Category + read time */}
          <div
            className={`flex items-center gap-3 mb-3 transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '80ms' }}
          >
            <span className='text-xs font-semibold text-[#E76F51] uppercase tracking-wider'>{post.category}</span>
            <span className='text-white/30'>·</span>
            <span className='text-white/50 text-xs'>{post.date}</span>
            <span className='text-white/30'>·</span>
            <span className='text-white/50 text-xs'>{post.readTime}</span>
          </div>

          {/* Title */}
          <div
            className={`transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '180ms' }}
          >
            <h1 className='font-heading text-white text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight max-w-3xl'>
              {post.title}
            </h1>
          </div>

        </div>
      </section>

      {/* ── Content ── */}
      <section className='py-16 lg:py-20'>
        <div className='container'>
          <div className='flex flex-col lg:flex-row gap-12 lg:gap-16'>

            {/* ── Main article ── */}
            <div
              ref={articleRef}
              className={`flex-1 min-w-0 transition-all duration-700 ease-out ${articleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              {/* Excerpt / intro */}
              <p className='text-[#1A1A1A]/70 text-lg leading-relaxed mb-10 pb-10 border-b border-gray-200 font-medium'>
                {post.excerpt}
              </p>

              {/* Content sections */}
              <div className='flex flex-col gap-6'>
                {post.content.map((section, i) => {
                  if (section.type === 'paragraph') {
                    return (
                      <p key={i} className='text-[#1A1A1A]/65 text-sm leading-relaxed'>
                        {section.text}
                      </p>
                    )
                  }
                  if (section.type === 'heading') {
                    return (
                      <h2 key={i} className='font-heading text-[#163A5F] text-2xl font-semibold mt-4'>
                        {section.text}
                      </h2>
                    )
                  }
                  if (section.type === 'bullets' && section.items) {
                    return (
                      <ul key={i} className='flex flex-col gap-2.5'>
                        {section.items.map((item, j) => (
                          <li key={j} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                            <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )
                  }
                  if (section.type === 'callout') {
                    return (
                      <div key={i} className='bg-[#163A5F]/5 border border-[#163A5F]/10 rounded-2xl p-6 my-4'>
                        <p className='text-[#163A5F] text-sm leading-relaxed font-medium'>
                          {section.text}
                        </p>
                        <div className='flex flex-wrap gap-3 mt-4'>
                          <Link href='/destinations' className='inline-flex items-center gap-1.5 text-[#E76F51] text-sm font-medium hover:text-[#C95C3E] transition-colors'>
                            Browse destinations →
                          </Link>
                          <Link href='/contact' className='inline-flex items-center gap-1.5 text-[#163A5F]/60 text-sm font-medium hover:text-[#163A5F] transition-colors'>
                            Get in touch →
                          </Link>
                        </div>
                      </div>
                    )
                  }
                  return null
                })}
              </div>

              {/* Bottom backlinks */}
              <div className='mt-14 pt-10 border-t border-gray-200'>
                <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-wider mb-4'>Explore Navaro</p>
                <div className='flex flex-wrap gap-3'>
                  {[
                    { label: 'View All Destinations', href: '/destinations' },
                    { label: 'About Us', href: '/about' },
                    { label: 'Contact', href: '/contact' },
                    { label: 'Back to Journal', href: '/blog' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className='px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-[#163A5F] font-medium hover:border-[#163A5F]/30 hover:bg-[#163A5F]/5 transition-all duration-200'
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

            </div>

            {/* ── Sidebar ── */}
            <aside className='w-full lg:w-72 flex-shrink-0'>
              <div className='sticky top-24 flex flex-col gap-5'>

                {/* CTA card */}
                <div className='bg-[#163A5F] rounded-2xl p-6'>
                  <p className='text-xs font-semibold text-white/40 uppercase tracking-wider mb-3'>Plan Your Trip</p>
                  <h3 className='font-heading text-white text-xl font-semibold mb-2 leading-tight'>
                    Ready to experience it yourself?
                  </h3>
                  <p className='text-white/50 text-sm leading-relaxed mb-5'>
                    We'll get back to you within 24 hours — no commitment required.
                  </p>
                  <Link
                    href='/contact'
                    className='flex w-full items-center justify-center gap-2 bg-[#E76F51] hover:bg-[#C95C3E] text-white text-sm font-medium py-3 rounded-xl transition-colors'
                  >
                    Enquire About a Trip
                    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                      <path d='M7 17L17 7M17 7H7M17 7v10'/>
                    </svg>
                  </Link>
                </div>

                {/* Destinations quick links */}
                <div className='bg-white border border-gray-100 rounded-2xl p-6'>
                  <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-wider mb-4'>Our Destinations</p>
                  <div className='flex flex-col gap-1'>
                    {['Bali', 'Tokyo', 'Santorini', 'Dubai', 'Morocco', 'Kyoto'].map((dest) => (
                      <Link
                        key={dest}
                        href={`/destinations/${dest.toLowerCase()}`}
                        className='flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0 text-sm text-[#163A5F] font-medium hover:text-[#E76F51] transition-colors group'
                      >
                        {dest}
                        <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='group-hover:translate-x-0.5 transition-transform'>
                          <path d='M7 17L17 7M17 7H7M17 7v10'/>
                        </svg>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href='/destinations'
                    className='block mt-3 text-center text-xs font-semibold text-[#E76F51] hover:text-[#C95C3E] transition-colors'
                  >
                    View all destinations →
                  </Link>
                </div>

                {/* About link */}
                <div className='bg-white border border-gray-100 rounded-2xl p-6'>
                  <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-wider mb-2'>About Navaro</p>
                  <p className='text-[#1A1A1A]/55 text-sm leading-relaxed mb-3'>
                    Curated solo travel. Small groups, big experiences, unforgettable memories.
                  </p>
                  <Link href='/about' className='text-sm font-medium text-[#163A5F] hover:text-[#E76F51] transition-colors'>
                    Our story →
                  </Link>
                </div>

              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* ── Related posts ── */}
      {related.length > 0 && (
        <section className='py-16 border-t border-gray-200'>
          <div className='container'>
            <div
              ref={relatedRef}
              className={`transition-all duration-700 ease-out ${relatedInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <div className='flex items-center gap-3 mb-8'>
                <div className='h-px w-8 bg-[#E76F51]' />
                <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-wider'>More Articles</p>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {related.map((p, i) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className={`group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 ${relatedInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <div className='relative h-44 overflow-hidden'>
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className='object-cover group-hover:scale-105 transition-transform duration-700'
                        unoptimized
                      />
                    </div>
                    <div className='p-5'>
                      <div className='flex items-center gap-2 mb-2'>
                        <span className='text-xs font-semibold text-[#E76F51] uppercase tracking-wider'>{p.category}</span>
                        <span className='text-[#1A1A1A]/30 text-xs'>·</span>
                        <span className='text-[#1A1A1A]/40 text-xs'>{p.readTime}</span>
                      </div>
                      <h3 className='font-heading text-[#163A5F] text-lg font-semibold leading-tight mb-1 group-hover:text-[#0d2740] transition-colors'>
                        {p.title}
                      </h3>
                      <p className='text-[#1A1A1A]/50 text-xs mt-1'>{p.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

    </main>
  )
}