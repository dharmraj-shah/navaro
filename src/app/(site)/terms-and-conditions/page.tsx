'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const sections = [
  { id: 'acceptance', title: 'Acceptance of Terms' },
  { id: 'bookings', title: 'Bookings & Payments' },
  { id: 'cancellations', title: 'Cancellations & Refunds' },
  { id: 'our-responsibilities', title: 'Our Responsibilities' },
  { id: 'your-responsibilities', title: 'Your Responsibilities' },
  { id: 'changes-to-trips', title: 'Changes to Trips' },
  { id: 'liability', title: 'Limitation of Liability' },
  { id: 'insurance', title: 'Travel Insurance' },
  { id: 'governing-law', title: 'Governing Law' },
  { id: 'contact-us', title: 'Contact Us' },
]

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState<string>('acceptance')

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    const sectionIds = ['acceptance','bookings','cancellations','our-responsibilities','your-responsibilities','changes-to-trips','liability','insurance','governing-law','contact-us']

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <main className='bg-[#F5F3EE]'>

      {/* ── Header ── */}
      <section className='bg-[#163A5F] pt-24 pb-16'>
        <div className='container'>
          <div className='flex items-center gap-3 mb-6'>
            <div className='h-px w-8 bg-[#E76F51]' />
            <span className='text-white/50 text-xs font-medium tracking-[0.2em] uppercase'>Legal</span>
          </div>
          <h1 className='font-heading text-white text-5xl md:text-6xl font-semibold leading-tight mb-4'>
            Terms &
            <br />
            <span className='italic font-light'>Conditions</span>
          </h1>
          <p className='text-white/40 text-sm'>Last updated: 1 January 2026</p>
        </div>
      </section>

      {/* ── Content ── */}
      <section className='py-16 lg:py-20'>
        <div className='container'>
          <div className='flex flex-col lg:flex-row gap-12 lg:gap-16'>

            {/* ── Sidebar — Table of Contents ── */}
            <aside className='w-full lg:w-56 flex-shrink-0'>
              <div className='sticky top-24'>
                <p className='text-xs font-semibold text-[#1A1A1A]/40 uppercase tracking-wider mb-4'>Contents</p>
                <nav className='flex flex-col gap-1'>
                  {sections.map((s, i) => {
                    const isActive = activeSection === s.id
                    return (
                      <a
                        key={s.id}
                        href={`#${s.id}`}
                        className={`flex items-center gap-3 py-1.5 text-sm transition-all duration-200 ${
                          isActive ? 'text-[#163A5F] font-semibold' : 'text-[#1A1A1A]/45 hover:text-[#163A5F]'
                        }`}
                      >
                        <span className={`text-xs font-medium w-5 flex-shrink-0 transition-colors duration-200 ${
                          isActive ? 'text-[#E76F51]' : 'text-[#E76F51]/40'
                        }`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {s.title}
                      </a>
                    )
                  })}
                </nav>
              </div>
            </aside>

            {/* ── Main content ── */}
            <div className='flex-1 min-w-0'>

              <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-12 max-w-2xl'>
                Please read these terms and conditions carefully before booking a trip with Navaro. By submitting a booking enquiry or making a payment, you agree to be bound by these terms. If you have any questions, please contact us before proceeding.
              </p>

              <div className='flex flex-col gap-12'>

                <div id='acceptance'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Acceptance of Terms</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>By using our website, submitting an enquiry or making a booking with Navaro, you confirm that you have read, understood and agree to these terms and conditions in full. These terms apply to all travellers on Navaro trips.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='bookings'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Bookings & Payments</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>All bookings are subject to availability and confirmed only upon receipt of the deposit. The booking process is as follows:</p>
                  <ul className='flex flex-col gap-2 mb-4'>
                    {[
                      'Submit your enquiry via our website or contact us directly',
                      'Our team will confirm availability and send a booking invoice',
                      'A non-refundable deposit of 30% is required to secure your place',
                      'The remaining balance is due no later than 60 days before departure',
                      'Bookings made within 60 days of departure require full payment at time of booking',
                    ].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>All prices are quoted in USD and are per person based on shared accommodation. Single supplements may apply — please enquire at the time of booking.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='cancellations'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Cancellations & Refunds</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>Cancellations must be submitted in writing to hello@navaro.com. The following cancellation policy applies:</p>
                  <ul className='flex flex-col gap-2 mb-4'>
                    {[
                      'More than 60 days before departure: full refund minus the deposit',
                      '30–60 days before departure: 50% credit toward a future Navaro trip',
                      'Less than 30 days before departure: no refund — we strongly recommend travel insurance',
                    ].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>The initial 30% deposit is non-refundable in all circumstances as it covers costs incurred at the time of booking.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='our-responsibilities'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Our Responsibilities</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>Navaro is responsible for:</p>
                  <ul className='flex flex-col gap-2'>
                    {[
                      'Organising and delivering the trip itinerary as described at the time of booking',
                      'Ensuring accommodation and included services meet the stated standard',
                      'Providing a dedicated trip coordinator for the duration of each departure',
                      'Communicating any material changes to the itinerary as early as possible',
                    ].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='border-t border-gray-200' />

                <div id='your-responsibilities'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Your Responsibilities</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>As a Navaro traveller, you agree to:</p>
                  <ul className='flex flex-col gap-2'>
                    {[
                      'Hold a valid passport with at least 6 months validity beyond your return date',
                      'Obtain any required visas before departure',
                      'Ensure you have adequate travel insurance in place before the trip',
                      'Disclose any medical conditions, allergies or dietary requirements at the time of booking',
                      'Behave respectfully toward fellow travellers, guides and local communities',
                      'Comply with the laws and customs of all destinations visited',
                    ].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='border-t border-gray-200' />

                <div id='changes-to-trips'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Changes to Trips</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>Navaro reserves the right to make changes to a trip itinerary where necessary due to safety, weather, supplier failure or circumstances beyond our control. In such cases:</p>
                  <ul className='flex flex-col gap-2'>
                    {[
                      'Minor changes will be communicated but will not constitute grounds for cancellation or refund',
                      'Significant changes (accommodation category, core itinerary activities) will entitle you to a full refund or equivalent alternative',
                      'In the event of trip cancellation by Navaro, a full refund including the deposit will be issued',
                    ].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='border-t border-gray-200' />

                <div id='liability'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Limitation of Liability</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>Navaro's liability to you in connection with any trip is limited to the total amount paid by you for that trip. We are not liable for:</p>
                  <ul className='flex flex-col gap-2'>
                    {[
                      'Loss or damage to personal belongings',
                      'Personal injury or illness unless caused directly by our negligence',
                      'Delays, cancellations or disruptions caused by airlines, weather or third-party suppliers',
                      'Any indirect or consequential losses',
                    ].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='border-t border-gray-200' />

                <div id='insurance'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Travel Insurance</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>Travel insurance is not included in any Navaro trip price and is the sole responsibility of the traveller. We strongly recommend that all travellers hold comprehensive travel insurance covering medical expenses, trip cancellation, personal liability and loss of belongings before departure. Navaro reserves the right to deny participation to any traveller who cannot demonstrate adequate insurance cover.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='governing-law'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Governing Law</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>These terms and conditions are governed by and construed in accordance with English law. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='contact-us'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Contact Us</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>If you have any questions about these terms, please contact us before making a booking:</p>
                  <ul className='flex flex-col gap-2'>
                    {['Email: hello@navaro.com', 'Phone: +44 1234 567 890', 'Response time: within 24 hours'].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Footer CTA */}
              <div className='mt-16 pt-10 border-t border-gray-200'>
                <p className='font-heading text-[#163A5F] text-2xl font-semibold mb-2'>Questions about our terms?</p>
                <p className='text-[#1A1A1A]/55 text-sm mb-6'>We're happy to clarify anything before you book.</p>
                <Link
                  href='/contact'
                  className='inline-flex items-center gap-2 bg-[#163A5F] hover:bg-[#0d2740] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors'
                >
                  Get in Touch
                  <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                    <path d='M7 17L17 7M17 7H7M17 7v10'/>
                  </svg>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  )
}