'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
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

export default function AboutPage() {
  const [heroVisible, setHeroVisible] = useState(false)
  const { ref: credRef, inView: credInView } = useInView()
  const { ref: storyRef, inView: storyInView } = useInView()
  const { ref: faqRef, inView: faqInView } = useInView()
  const [aboutFaqOpen, setAboutFaqOpen] = useState<number | null>(0)

  const aboutFaqs = [
    { q: 'How does booking and payment work?', a: 'Submit an enquiry and we\'ll contact you within 24 hours. A 30% deposit secures your spot, with the balance due 60 days before departure.' },
    { q: 'What is your cancellation policy?', a: 'Full refund for cancellations 60+ days out. 50% credit between 30–60 days. Within 30 days, we recommend travel insurance as deposits become non-refundable.' },
    { q: 'How do you select hotels and accommodation?', a: 'Every property is personally vetted — boutique hotels, ryokans, riads and villas. No generic chain hotels. Each stay is chosen to add to the experience, not just provide a bed.' },
    { q: 'Do you have partnerships with local vendors?', a: 'Yes. We work with a curated network of hotels, restaurants, drivers and experience providers. All are vetted before each trip and reviewed after every departure.' },
    { q: 'How do you keep groups small?', a: 'Every departure is hard-capped at 25 travellers — no exceptions. Small groups mean better access, more flexibility and a fundamentally better experience.' },
    { q: 'Are these trips good for first-time solo travellers?', a: 'Absolutely. Many of our travellers are on their first solo trip. A dedicated coordinator is with the group throughout and we handle every logistical detail.' },
  ]

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 150)
    return () => clearTimeout(t)
  }, [])

  return (
    <main className='bg-[#F5F3EE]'>

      {/* ── Hero ── */}
      <section className='relative w-full h-[65vh] min-h-[480px] overflow-hidden'>
        <Image
          src='https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600&q=80'
          alt='About Navaro'
          fill
          className='object-cover'
          unoptimized
          priority
        />
        <div
          className='absolute inset-0'
          style={{ background: 'linear-gradient(to top, rgba(13,32,53,0.97) 0%, rgba(13,32,53,0.5) 55%, rgba(13,32,53,0.1) 100%)' }}
        />
        <div className='relative z-10 container h-full flex flex-col justify-end pb-14'>
          <div className={`flex items-center gap-3 mb-3 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0ms' }}>
            <div className='h-px w-8 bg-[#E76F51]' />
            <span className='text-white/50 text-xs font-medium tracking-[0.2em] uppercase'>Our Story</span>
          </div>
          <div className={`transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ transitionDelay: '150ms' }}>
            <h1 className='font-heading text-white text-5xl md:text-7xl font-semibold leading-tight mb-4'>
              About
              <br />
              <span className='italic font-light'>Navaro</span>
            </h1>
          </div>
          <div className={`transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ transitionDelay: '300ms' }}>
            <p className='text-white/55 text-base max-w-md leading-relaxed'>
              Curated journeys designed to be felt, not rushed.
            </p>
          </div>
        </div>
      </section>

      {/* ── Credibility — Stats + Images ── */}
      {/* Fix 1: Reduced py from py-28 to py-16 lg:py-20 — less whitespace */}
      <section className='py-16 lg:py-20'>
        <div className='container'>
          <div ref={credRef} className='flex flex-col lg:flex-row items-center gap-12 lg:gap-20'>

            {/* Left — text + stats */}
            <div className={`w-full lg:w-[45%] min-w-0 transition-all duration-700 ease-out ${credInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>

              {/* Stars + rating */}
              <div className='flex items-center gap-2 mb-4'>
                <div className='flex gap-0.5'>
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width='16' height='16' viewBox='0 0 24 24' fill='#E76F51'>
                      <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/>
                    </svg>
                  ))}
                </div>
                <p className='text-[#E76F51] text-sm font-semibold'>4.9 Rating</p>
                <span className='text-[#1A1A1A]/30 text-sm'>·</span>
                <p className='text-[#1A1A1A]/50 text-sm'>750+ guests travelled</p>
              </div>

              <h2 className='font-heading text-[#163A5F] text-4xl md:text-5xl font-semibold leading-tight mb-5'>
                We believe travel
                <br />
                <span className='italic font-light'>connects us all</span>
              </h2>

              <p className='text-[#1A1A1A]/60 text-base leading-relaxed mb-10 max-w-md'>
                Every Navaro trip is built on one principle — small groups, real destinations, zero compromise. We obsessively curate every detail, every hotel, every experience so that all you have to do is show up. No stress. No logistics. Just the kind of travel that changes you.
              </p>

              {/* Fix 3: Stats — consistent font size, accent underline for visual weight */}
              <div className='grid grid-cols-2 gap-x-8 gap-y-8'>
                {[
                  { value: '750+', label: 'Happy Travellers' },
                  { value: '16', label: 'Departures a Year' },
                  { value: '8', label: 'Curated Destinations' },
                  { value: '25', label: 'Max Group Size' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className={`transition-all duration-700 ease-out ${credInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: `${200 + i * 80}ms` }}
                  >
                    <div className='flex items-end gap-1 mb-1'>
                      <p className='font-heading text-[#163A5F] text-5xl font-semibold leading-none'>{stat.value}</p>
                    </div>
                    <div className='w-8 h-0.5 bg-[#E76F51] mb-2' />
                    <p className='text-[#1A1A1A]/50 text-sm'>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fix 2: Image mosaic — remove pt-8 offset, make heights equal so both columns align */}
            <div className={`w-full lg:w-[55%] transition-all duration-700 ease-out delay-200 ${credInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className='grid grid-cols-2 gap-4' style={{ height: '500px' }}>
                {/* Large image left — full height */}
                <div className='relative rounded-3xl overflow-hidden shadow-xl shadow-[#163A5F]/10 h-full'>
                  <Image
                    src='https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800&q=80'
                    alt='Navaro travellers'
                    fill
                    className='object-cover hover:scale-105 transition-transform duration-700'
                    unoptimized
                  />
                </div>
                {/* Two stacked images right — equal split */}
                <div className='flex flex-col gap-4 h-full'>
                  <div className='relative rounded-3xl overflow-hidden shadow-xl shadow-[#163A5F]/10 flex-1'>
                    <Image
                      src='https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80'
                      alt='Dubai skyline'
                      fill
                      className='object-cover hover:scale-105 transition-transform duration-700'
                      unoptimized
                    />
                  </div>
                  <div className='relative rounded-3xl overflow-hidden shadow-xl shadow-[#163A5F]/10 flex-1'>
                    <Image
                      src='https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80'
                      alt='Santorini'
                      fill
                      className='object-cover hover:scale-105 transition-transform duration-700'
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Fix 1: Reduced py from py-28 to py-16 lg:py-20 — less whitespace */}
      {/* Fix 4: Updated heading copy — more evocative */}
      <section className='py-16 lg:py-20'>
        <div className='container'>

          <div ref={storyRef} className={`text-center mb-12 transition-all duration-700 ease-out ${storyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className='flex items-center justify-center gap-3 mb-5'>
              <div className='h-px w-8 bg-[#E76F51]' />
              <span className='text-[#1A1A1A]/50 text-xs font-medium tracking-[0.2em] uppercase'>Our Journey</span>
              <div className='h-px w-8 bg-[#E76F51]' />
            </div>
            <h2 className='font-heading text-[#163A5F] text-4xl md:text-5xl font-semibold leading-tight'>
              Built different,
              <br />
              <span className='italic font-light'>on purpose</span>
            </h2>
          </div>

          <div className='flex flex-col lg:flex-row items-start gap-10 lg:gap-16'>
            <div className={`relative w-full lg:w-1/2 rounded-3xl overflow-hidden flex-shrink-0 transition-all duration-700 ease-out ${storyInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ height: '440px' }}>
              <Image
                src='https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800&q=80'
                alt='Navaro journey'
                fill
                className='object-cover'
                unoptimized
              />
            </div>

            <div className={`w-full lg:w-1/2 min-w-0 transition-all duration-700 ease-out delay-200 ${storyInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className={`mb-8 transition-all duration-700 ease-out delay-300 ${storyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <h3 className='font-heading text-[#163A5F] text-2xl font-semibold mb-3'>Foundation</h3>
                <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>
                  Navaro was built out of frustration with ordinary group travel — overcrowded buses, generic itineraries, and the feeling of being a tourist rather than a traveller. We set out to do it differently. Small groups. Real destinations. Genuine experiences. The kind of trip that changes how you see the world and yourself.
                </p>
              </div>
              <div className='border-t border-gray-200 mb-8' />
              <div className={`transition-all duration-700 ease-out delay-500 ${storyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <h3 className='font-heading text-[#163A5F] text-2xl font-semibold mb-3'>Future Goals</h3>
                <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>
                  We're expanding our destination roster with intention — not quantity. Every new destination goes through the same rigorous curation process. Our goal is to build a community of high-performance solo travellers who believe that how you spend your time off matters as much as how you spend your time on. More destinations. Same obsessive standard.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Fix 1: Consistent spacing. Fix 5: More evocative FAQ heading */}
      <section className='py-16 lg:py-20'>
        <div className='container max-w-3xl'>

          <div ref={faqRef} className={`text-center mb-10 transition-all duration-700 ease-out ${faqInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className='flex items-center justify-center gap-3 mb-5'>
              <div className='h-px w-8 bg-[#E76F51]' />
              <span className='text-[#1A1A1A]/50 text-xs font-medium tracking-[0.2em] uppercase'>Good to Know</span>
              <div className='h-px w-8 bg-[#E76F51]' />
            </div>
            <h2 className='font-heading text-[#163A5F] text-4xl md:text-5xl font-semibold leading-tight'>
              Answers to the questions
              <br />
              <span className='italic font-light'>you're already thinking</span>
            </h2>
          </div>

          <div className='flex flex-col gap-3'>
            {aboutFaqs.map((item, i) => {
              const delay = i * 60
              const isOpen = aboutFaqOpen === i
              return (
                <div key={i} className={`border border-gray-200 rounded-2xl overflow-hidden bg-white transition-all duration-700 ease-out ${faqInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: `${delay}ms` }}>
                  <button
                    onClick={() => setAboutFaqOpen(isOpen ? null : i)}
                    className='w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors'
                  >
                    <span className='text-[#163A5F] font-medium text-sm pr-4'>{item.q}</span>
                    <svg
                      width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#163A5F' strokeWidth='2'
                      strokeLinecap='round' strokeLinejoin='round' className='flex-shrink-0'
                      style={{ transition: 'transform 0.3s ease', transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                    >
                      <line x1='12' y1='5' x2='12' y2='19'/><line x1='5' y1='12' x2='19' y2='12'/>
                    </svg>
                  </button>
                  <div style={{
                    maxHeight: isOpen ? '200px' : '0px',
                    opacity: isOpen ? 1 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.35s ease, opacity 0.25s ease',
                  }}>
                    <div className='px-6 pb-5 pt-1'>
                      <p className='text-[#1A1A1A]/60 text-sm leading-relaxed'>{item.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* ── CTA ── */}
      <CTABanner />

    </main>
  )
}