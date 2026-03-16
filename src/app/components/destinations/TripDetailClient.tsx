'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  BedDouble, Coffee, Car, Ticket, Compass, Waves,
  Sailboat, Camera, Train, Utensils, UtensilsCrossed,
  Wine, Music, Castle, Mountain, Tent, MapPin, Star,
  Bike, Fish, ShoppingBag
} from 'lucide-react'
import { Destination, getDepartureStatus, faq } from '@/app/data/destinations'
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

const iconMap: Record<string, React.ReactNode> = {
  '🏨': <BedDouble size={18} />,
  '🍳': <Coffee size={18} />,
  '🚗': <Car size={18} />,
  '🎯': <Ticket size={18} />,
  '🧭': <Compass size={18} />,
  '🏊': <Waves size={18} />,
  '🤿': <Waves size={18} />,
  '📸': <Camera size={18} />,
  '🚄': <Train size={18} />,
  '🍱': <Utensils size={18} />,
  '🍣': <UtensilsCrossed size={18} />,
  '📍': <MapPin size={18} />,
  '⛵': <Sailboat size={18} />,
  '🚤': <Sailboat size={18} />,
  '🏖️': <Waves size={18} />,
  '🍷': <Wine size={18} />,
  '🍽️': <Utensils size={18} />,
  '🎵': <Music size={18} />,
  '🏰': <Castle size={18} />,
  '🐪': <Mountain size={18} />,
  '⛺': <Tent size={18} />,
  '🌋': <Mountain size={18} />,
  '🦌': <Compass size={18} />,
  '🎎': <Star size={18} />,
  '🍵': <Coffee size={18} />,
  '🎋': <Bike size={18} />,
  '🗼': <Castle size={18} />,
  '🐠': <Fish size={18} />,
  '🛍️': <ShoppingBag size={18} />,
}

export default function TripDetailClient({ dest }: { dest: Destination }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [guestsOpen, setGuestsOpen] = useState(false)
  const [departureOpen, setDepartureOpen] = useState(false)
  const { ref: galleryRef, inView: galleryInView } = useInView(0.1)
  const { ref: overviewRef, inView: overviewInView } = useInView(0.1)
  const { ref: itineraryRef, inView: itineraryInView } = useInView(0.1)
  const { ref: amenitiesRef, inView: amenitiesInView } = useInView(0.1)
  const { ref: inclusionsRef, inView: inclusionsInView } = useInView(0.1)
  const { ref: departuresRef, inView: departuresInView } = useInView(0.1)
  const { ref: faqRef, inView: faqInView } = useInView(0.1)
  const [form, setForm] = useState({ name: '', email: '', guests: '1', departure: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handler = () => { setGuestsOpen(false); setDepartureOpen(false) }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className='bg-[#F5F3EE]'>

      {/* ── Hero ── */}
      <section className='relative w-full h-[65vh] min-h-[480px] overflow-hidden'>
        <Image src={dest.image} alt={dest.name} fill className='object-cover' unoptimized priority />
        <div className='absolute inset-0' style={{ background: 'linear-gradient(to top, rgba(13,32,53,0.97) 0%, rgba(13,32,53,0.5) 55%, rgba(13,32,53,0.1) 100%)' }} />
        <div className='relative z-10 container h-full flex flex-col justify-end pb-14'>
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0ms' }}>
            <Link href='/destinations' className='flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors w-fit'>
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                <path d='M19 12H5M5 12l7 7M5 12l7-7' />
              </svg>
              All Destinations
            </Link>
          </div>
          <div className={`flex items-center gap-3 mb-3 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '100ms' }}>
            <div className='h-px w-8 bg-[#E76F51]' />
            <span className='text-white/50 text-xs font-medium tracking-[0.2em] uppercase'>{dest.country}</span>
          </div>
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ transitionDelay: '200ms' }}>
            <h1 className='font-heading text-white text-5xl md:text-7xl font-semibold leading-tight mb-5'>{dest.name}</h1>
          </div>
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ transitionDelay: '350ms' }}>
            <div className='flex flex-wrap items-center gap-4 md:gap-8'>
              <div className='flex items-center gap-2'>
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' opacity='0.6'>
                  <rect x='3' y='4' width='18' height='18' rx='2'/><line x1='16' y1='2' x2='16' y2='6'/><line x1='8' y1='2' x2='8' y2='6'/><line x1='3' y1='10' x2='21' y2='10'/>
                </svg>
                <span className='text-white text-sm'>{dest.nights} Nights · {dest.days} Days</span>
              </div>
              <div className='flex items-center gap-2'>
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' opacity='0.6'>
                  <path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M23 21v-2a4 4 0 0 0-3-3.87'/><path d='M16 3.13a4 4 0 0 1 0 7.75'/>
                </svg>
                <span className='text-white text-sm'>25 per group</span>
              </div>
              <div className='flex items-center gap-2'>
                <div className='flex gap-0.5'>
                  {[...Array(dest.stars)].map((_, i) => (
                    <svg key={i} width='13' height='13' viewBox='0 0 24 24' fill='#E76F51'>
                      <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/>
                    </svg>
                  ))}
                </div>
                <span className='text-white/70 text-sm'>{dest.hotelLabel}</span>
              </div>
              <div className='h-4 w-px bg-white/20 hidden md:block' />
              <div>
                <span className='text-white font-semibold text-xl'>{dest.priceLabel}</span>
                <span className='text-white/50 text-sm ml-1.5'>per person</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Photo Gallery ── */}
      <section className='container py-8'>
        <div ref={galleryRef} className={`grid grid-cols-4 gap-3 rounded-2xl overflow-hidden transition-all duration-700 ease-out ${galleryInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ height: '280px', transitionDelay: '400ms' }}>
          <div className='relative overflow-hidden col-span-1'>
            <Image src={dest.galleryImages[0]} alt={`${dest.name} 1`} fill className='object-cover hover:scale-105 transition-transform duration-500' unoptimized />
          </div>
          <div className='relative overflow-hidden col-span-2'>
            <Image src={dest.galleryImages[1]} alt={`${dest.name} 2`} fill className='object-cover hover:scale-105 transition-transform duration-500' unoptimized />
          </div>
          <div className='relative overflow-hidden col-span-1'>
            <Image src={dest.galleryImages[2]} alt={`${dest.name} 3`} fill className='object-cover hover:scale-105 transition-transform duration-500' unoptimized />
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className='container pb-16'>
        <div className='flex flex-col lg:flex-row gap-10'>

          {/* ── LEFT COLUMN ── */}
          <div className='flex-1 min-w-0'>

            <div className='bg-white rounded-2xl p-8 mb-6 border border-gray-100'>
              <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Tour Details</h2>
              <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>{dest.overview}</p>
            </div>

            <div className='bg-white rounded-2xl p-8 mb-6 border border-gray-100'>
              <h3 className='font-heading text-[#163A5F] text-xl font-semibold mb-6'>Plan Chart</h3>
              <div className='flex flex-col'>
                {dest.itinerary.map((day, i) => (
                  <div key={i} className='flex gap-5 pb-6 last:pb-0'>
                    <div className='flex flex-col items-center'>
                      <div className='w-9 h-9 rounded-full bg-[#163A5F] flex items-center justify-center flex-shrink-0'>
                        <span className='text-white text-xs font-bold'>{day.day}</span>
                      </div>
                      {i < dest.itinerary.length - 1 && <div className='w-px flex-1 bg-gray-100 mt-2' />}
                    </div>
                    <div className='pt-1.5 pb-1'>
                      <p className='text-[#163A5F] text-sm font-semibold mb-1.5'>{day.title}</p>
                      <p className='text-[#1A1A1A]/55 text-sm leading-relaxed'>{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='bg-white rounded-2xl p-8 mb-6 border border-gray-100'>
              <h3 className='font-heading text-[#163A5F] text-xl font-semibold mb-6'>Amenities</h3>
              <div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
                {dest.amenities.map((a, i) => (
                  <div key={i} className='flex flex-col items-center text-center p-4 rounded-xl bg-[#F5F3EE] gap-2'>
                    <div className='w-10 h-10 rounded-full bg-[#163A5F]/10 flex items-center justify-center text-[#163A5F]'>
                      {iconMap[a.icon] ?? <Compass size={18} />}
                    </div>
                    <span className='text-[#1A1A1A]/65 text-xs leading-tight font-medium'>{a.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className='bg-white rounded-2xl p-8 mb-6 border border-gray-100'>
              <h3 className='font-heading text-[#163A5F] text-xl font-semibold mb-6'>What's Included</h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                <div>
                  <p className='text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-4 flex items-center gap-2'>
                    <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><polyline points='20 6 9 17 4 12'/></svg>
                    Included
                  </p>
                  <ul className='flex flex-col gap-3'>
                    {dest.included.map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <svg className='flex-shrink-0 mt-0.5' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#22c55e' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><polyline points='20 6 9 17 4 12'/></svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className='text-xs font-semibold text-red-500 uppercase tracking-wider mb-4 flex items-center gap-2'>
                    <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><line x1='18' y1='6' x2='6' y2='18'/><line x1='6' y1='6' x2='18' y2='18'/></svg>
                    Not Included
                  </p>
                  <ul className='flex flex-col gap-3'>
                    {dest.notIncluded.map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <svg className='flex-shrink-0 mt-0.5' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#ef4444' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><line x1='18' y1='6' x2='6' y2='18'/><line x1='6' y1='6' x2='18' y2='18'/></svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className='bg-white rounded-2xl p-8 border border-gray-100'>
              <h3 className='font-heading text-[#163A5F] text-xl font-semibold mb-5'>Departures</h3>
              <div className='flex flex-col gap-3'>
                {dest.departures.map((dep, i) => {
                  const status = getDepartureStatus(dep.startDate)
                  return (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${status === 'past' ? 'border-gray-100 bg-gray-50' : 'border-[#163A5F]/15 bg-[#163A5F]/3'}`}>
                      <div>
                        <span className={`text-sm font-medium ${status === 'past' ? 'text-[#1A1A1A]/30 line-through' : 'text-[#163A5F]'}`}>{dep.label}</span>
                        <p className='text-xs text-[#1A1A1A]/40 mt-0.5'>{dest.nights} nights · 25 per group</p>
                      </div>
                      {status === 'past' ? (
                        <span className='text-xs text-[#1A1A1A]/30 bg-gray-200 rounded-full px-3 py-1.5'>Departed</span>
                      ) : (
                        <span className='text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1.5 font-medium'>Booking Open</span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

          </div>

          {/* ── RIGHT COLUMN — Sticky Form ── */}
          <div className='w-full lg:w-[380px] flex-shrink-0'>
            <div className='sticky top-24'>
              <div className='bg-white rounded-2xl border border-gray-100 shadow-lg shadow-[#163A5F]/8'>
                <div className='bg-[#163A5F] px-7 py-6 rounded-t-2xl'>
                  <p className='text-white/50 text-xs uppercase tracking-widest mb-1.5'>Reserve Your Spot</p>
                  <p className='text-white font-heading text-2xl font-semibold'>Enquire About {dest.name}</p>
                  <p className='text-white/45 text-sm mt-1'>We'll get back to you within 24 hours.</p>
                </div>

                {submitted ? (
                  <div className='px-7 py-12 flex flex-col items-center text-center'>
                    <div className='w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5'>
                      <svg width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='#22c55e' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                        <polyline points='20 6 9 17 4 12'/>
                      </svg>
                    </div>
                    <p className='font-heading text-[#163A5F] text-xl font-semibold mb-2'>Enquiry Sent!</p>
                    <p className='text-[#1A1A1A]/55 text-sm leading-relaxed'>Our team will contact you within 24 hours to confirm your spot and walk you through next steps.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className='px-7 py-7 flex flex-col gap-5'>
                    <div>
                      <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>Your Name</label>
                      <input type='text' required placeholder='John Smith' value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors' />
                    </div>
                    <div>
                      <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>Email Address</label>
                      <input type='email' required placeholder='john@example.com' value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors' />
                    </div>

                    <div className='grid grid-cols-2 gap-4'>

                      {/* ── Guests dropdown — opens UPWARD ── */}
                      <div>
                        <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>Guests</label>
                        <div className='relative' onClick={e => e.stopPropagation()}>
                          <button
                            type='button'
                            onClick={() => { setGuestsOpen(!guestsOpen); setDepartureOpen(false) }}
                            className='w-full flex items-center justify-between px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] bg-white hover:border-[#163A5F]/40 transition-colors'
                          >
                            <span>{form.guests} {form.guests === '1' ? 'Person' : 'People'}</span>
                            <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' className={`transition-transform duration-200 ${guestsOpen ? 'rotate-180' : ''}`}>
                              <path d='M6 9l6 6 6-6'/>
                            </svg>
                          </button>
                          {guestsOpen && (
                            <div className='absolute bottom-full left-0 mb-1.5 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden' style={{ zIndex: 9999 }}>
                              {[1,2,3,4,5].map(n => (
                                <button
                                  key={n}
                                  type='button'
                                  onClick={() => { setForm({ ...form, guests: String(n) }); setGuestsOpen(false) }}
                                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${form.guests === String(n) ? 'bg-[#163A5F]/5 text-[#163A5F] font-semibold' : 'text-[#1A1A1A]/70 hover:bg-gray-50'}`}
                                >
                                  {n} {n === 1 ? 'Person' : 'People'}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* ── Departure dropdown — opens UPWARD ── */}
                      <div>
                        <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>Departure</label>
                        <div className='relative' onClick={e => e.stopPropagation()}>
                          <button
                            type='button'
                            onClick={() => { setDepartureOpen(!departureOpen); setGuestsOpen(false) }}
                            className='w-full flex items-center justify-between px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] bg-white hover:border-[#163A5F]/40 transition-colors'
                          >
                            <span className={form.departure ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/30'} style={{ fontSize: '11px' }}>
                              {form.departure || 'Select date'}
                            </span>
                            <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' className={`transition-transform duration-200 flex-shrink-0 ${departureOpen ? 'rotate-180' : ''}`}>
                              <path d='M6 9l6 6 6-6'/>
                            </svg>
                          </button>
                          {departureOpen && (
                            <div className='absolute bottom-full left-0 mb-1.5 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden' style={{ zIndex: 9999 }}>
                              {dest.departures.map((dep, i) => {
                                const isPast = getDepartureStatus(dep.startDate) === 'past'
                                return (
                                  <button
                                    key={i}
                                    type='button'
                                    disabled={isPast}
                                    onClick={() => { if (!isPast) { setForm({ ...form, departure: dep.label }); setDepartureOpen(false) } }}
                                    className={`w-full text-left px-4 py-2.5 text-xs transition-colors ${isPast ? 'text-[#1A1A1A]/25 cursor-not-allowed' : form.departure === dep.label ? 'bg-[#163A5F]/5 text-[#163A5F] font-semibold' : 'text-[#1A1A1A]/70 hover:bg-gray-50'}`}
                                  >
                                    {dep.label}{isPast ? ' — Departed' : ''}
                                  </button>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                    </div>

                    <div>
                      <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>Special Notes</label>
                      <textarea rows={3} placeholder='Dietary requirements, questions or special requests...' value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors resize-none' />
                    </div>
                    <button type='submit' className='w-full bg-[#E76F51] hover:bg-[#C95C3E] text-white font-semibold text-sm py-4 rounded-xl transition-colors duration-200'>
                      Send Enquiry
                    </button>
                    <p className='text-center text-xs text-[#1A1A1A]/30'>No payment required. Confirmation within 24 hours.</p>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── FAQ ── */}
      <section className='bg-white py-16' ref={faqRef}>
        <div className='container max-w-2xl'>
          <div className={`text-center mb-10 transition-all duration-700 ease-out ${faqInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className='flex items-center justify-center gap-3 mb-4'>
              <div className='h-px w-8 bg-[#E76F51]' />
              <span className='text-[#1A1A1A]/40 text-xs font-medium tracking-[0.2em] uppercase'>FAQ</span>
              <div className='h-px w-8 bg-[#E76F51]' />
            </div>
            <h2 className='font-heading text-[#163A5F] text-3xl md:text-4xl font-semibold leading-tight'>
              Everything you need to know
              <br />
              <span className='italic font-light'>was clearly answered.</span>
            </h2>
          </div>
          <div className='flex flex-col gap-3'>
            {faq.map((item, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className='border border-gray-200 rounded-2xl overflow-hidden'>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className='w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors'
                  >
                    <span className='text-[#163A5F] font-medium text-sm'>{item.question}</span>
                    <svg
                      width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#163A5F'
                      strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'
                      className='flex-shrink-0 ml-4'
                      style={{ transition: 'transform 0.3s ease', transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                    >
                      <line x1='12' y1='5' x2='12' y2='19'/><line x1='5' y1='12' x2='19' y2='12'/>
                    </svg>
                  </button>
                  <div
                    style={{
                      maxHeight: isOpen ? '200px' : '0px',
                      opacity: isOpen ? 1 : 0,
                      overflow: 'hidden',
                      transition: 'max-height 0.35s ease, opacity 0.25s ease',
                    }}
                  >
                    <div className='px-6 pb-5 pt-1'>
                      <p className='text-[#1A1A1A]/60 text-sm leading-relaxed'>{item.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className='flex justify-center mt-8'>
            <Link href='/contact' className='flex items-center gap-2 text-[#163A5F] border border-[#163A5F]/20 hover:border-[#163A5F]/50 hover:bg-[#163A5F]/5 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200'>
              Contact Our Team
              <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                <path d='M7 17L17 7M17 7H7M17 7v10'/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />

    </main>
  )
}