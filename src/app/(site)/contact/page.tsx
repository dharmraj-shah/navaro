'use client'
import { useState, useEffect, useRef } from 'react'
import NavButton from '@/app/components/common/NavButton'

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

export default function ContactPage() {
  const [heroVisible, setHeroVisible] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const { ref: formRef, inView: formInView } = useInView(0.05)
  const { ref: infoRef, inView: infoInView } = useInView(0.05)

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 150)
    return () => clearTimeout(t)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className='bg-[#F5F3EE]'>

      {/* ── Hero ── */}
      <section className='bg-[#163A5F] pt-24 pb-20'>
        <div className='container text-center'>

          <div className={`flex items-center justify-center gap-3 mb-6 transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className='h-px w-8 bg-[#E76F51]' />
            <span className='text-white/50 text-xs font-medium tracking-[0.2em] uppercase'>Get In Touch</span>
            <div className='h-px w-8 bg-[#E76F51]' />
          </div>

          <div
            className={`transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '150ms' }}
          >
            <h1 className='font-heading text-white text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-4'>
              Let's plan your
              <br />
              <span className='italic font-light text-[#E76F51]'>next adventure.</span>
            </h1>
          </div>

          <div
            className={`transition-all duration-700 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <p className='text-white/55 text-base max-w-md mx-auto leading-relaxed'>
              Send us a message and we'll get back to you within 24 hours. No commitment required.
            </p>
          </div>

        </div>
      </section>

      {/* ── Form + Info ── */}
      <section className='py-16 lg:py-20'>
        <div className='container'>
          <div className='flex flex-col lg:flex-row gap-6 items-stretch'>

            {/* ── LEFT — Contact Form ── */}
            <div
              ref={formRef}
              className={`flex-1 bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 transition-all duration-700 ease-out ${formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className={`transition-all duration-700 ease-out ${formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '80ms' }}>
                <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-1'>Send us a message</h2>
                <p className='text-[#1A1A1A]/45 text-sm mb-8'>We respond to all enquiries within 24 hours.</p>
              </div>

              {submitted ? (
                <div className='flex flex-col items-center justify-center py-20 text-center'>
                  <div className='w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5'>
                    <svg width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='#22c55e' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                      <polyline points='20 6 9 17 4 12'/>
                    </svg>
                  </div>
                  <p className='font-heading text-[#163A5F] text-xl font-semibold mb-2'>Message Sent!</p>
                  <p className='text-[#1A1A1A]/55 text-sm'>Our team will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className='flex flex-col gap-5'>

                  {/* Row 1 */}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 gap-5 transition-all duration-700 ease-out ${formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: '160ms' }}
                  >
                    <div>
                      <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>
                        Full Name <span className='text-[#E76F51]'>*</span>
                      </label>
                      <input
                        type='text'
                        required
                        placeholder='John Smith'
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors bg-[#F5F3EE]/50'
                      />
                    </div>
                    <div>
                      <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>
                        Email Address <span className='text-[#E76F51]'>*</span>
                      </label>
                      <input
                        type='email'
                        required
                        placeholder='john@example.com'
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors bg-[#F5F3EE]/50'
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 gap-5 transition-all duration-700 ease-out ${formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: '240ms' }}
                  >
                    <div>
                      <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>
                        Phone Number
                      </label>
                      <input
                        type='tel'
                        placeholder='+1 555 000 0000'
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors bg-[#F5F3EE]/50'
                      />
                    </div>
                    <div>
                      <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>
                        Subject <span className='text-[#E76F51]'>*</span>
                      </label>
                      <input
                        type='text'
                        required
                        placeholder='Trip enquiry, general question...'
                        value={form.subject}
                        onChange={e => setForm({ ...form, subject: e.target.value })}
                        className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors bg-[#F5F3EE]/50'
                      />
                    </div>
                  </div>

                  {/* Row 3 — Message */}
                  <div
                    className={`transition-all duration-700 ease-out ${formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: '320ms' }}
                  >
                    <label className='text-xs font-semibold text-[#1A1A1A]/45 uppercase tracking-wider mb-2 block'>
                      Message <span className='text-[#E76F51]'>*</span>
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder='Tell us which destination you have in mind, your travel dates, and any questions you have...'
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className='w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none focus:border-[#163A5F] transition-colors bg-[#F5F3EE]/50 resize-none'
                    />
                  </div>

                  {/* Submit */}
                  <div
                    className={`flex items-center gap-4 transition-all duration-700 ease-out ${formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: '400ms' }}
                  >
                    <NavButton label='Send Message' variant='primary' />
                    <p className='text-xs text-[#1A1A1A]/35'>We respond to all enquiries within 24 hours.</p>
                  </div>

                </form>
              )}
            </div>

            {/* ── RIGHT — Contact Info ── */}
            <div
              ref={infoRef}
              className='w-full lg:w-[340px] flex-shrink-0 flex flex-col gap-4 self-stretch'
            >

              {/* Contact details card */}
              <div
                className={`bg-[#163A5F] rounded-3xl p-8 transition-all duration-700 ease-out ${infoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                <div className={`transition-all duration-700 ease-out ${infoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '180ms' }}>
                  <h3 className='font-heading text-white text-xl font-semibold mb-1'>Contact Information</h3>
                  <p className='text-white/45 text-sm mb-7'>Reach us directly via any of the channels below.</p>
                </div>

                <div className='flex flex-col gap-5'>
                  {[
                    {
                      icon: <><path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z'/><polyline points='22,6 12,13 2,6'/></>,
                      label: 'Email', value: 'hello@navaro.com', delay: 220,
                    },
                    {
                      icon: <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z'/>,
                      label: 'Phone', value: '+44 1234 567 890', delay: 300,
                    },
                    {
                      icon: <><circle cx='12' cy='12' r='10'/><polyline points='12 6 12 12 16 14'/></>,
                      label: 'Response Time', value: 'Within 24 hours', delay: 380,
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-4 transition-all duration-700 ease-out ${infoInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                      style={{ transitionDelay: `${item.delay}ms` }}
                    >
                      <div className='w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0'>
                        <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'>
                          {item.icon}
                        </svg>
                      </div>
                      <div>
                        <p className='text-white/45 text-xs uppercase tracking-wider mb-0.5'>{item.label}</p>
                        <p className='text-white text-sm font-medium'>{item.value}</p>
                      </div>
                    </div>
                  ))}

                  {/* WhatsApp separately since it uses fill not stroke */}
                  <div
                    className={`flex items-start gap-4 transition-all duration-700 ease-out ${infoInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                    style={{ transitionDelay: '340ms' }}
                  >
                    <div className='w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0'>
                      <svg width='16' height='16' viewBox='0 0 24 24' fill='white'>
                        <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z'/>
                      </svg>
                    </div>
                    <div>
                      <p className='text-white/45 text-xs uppercase tracking-wider mb-0.5'>WhatsApp</p>
                      <p className='text-white text-sm font-medium'>+44 1234 567 890</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick links card */}
              <div
                className={`bg-white rounded-3xl p-8 border border-gray-100 transition-all duration-700 ease-out ${infoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '250ms' }}
              >
                <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-wider mb-3'>Explore Destinations</p>
                <p className='text-[#1A1A1A]/55 text-sm leading-relaxed mb-5'>
                  Browse all 8 of our curated destinations — from Bali to Kyoto, Santorini to Morocco.
                </p>
                <a
                  href='/destinations'
                  className='flex items-center justify-between py-3 px-5 bg-[#163A5F] rounded-xl text-white text-sm font-medium hover:bg-[#0d2740] transition-colors group'
                >
                  View All Destinations
                  <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='group-hover:translate-x-0.5 transition-transform'>
                    <path d='M7 17L17 7M17 7H7M17 7v10'/>
                  </svg>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

    </main>
  )
}