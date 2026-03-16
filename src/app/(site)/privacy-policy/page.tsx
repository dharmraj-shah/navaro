'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const sections = [
  { id: 'information-we-collect', title: 'Information We Collect' },
  { id: 'how-we-use', title: 'How We Use Your Information' },
  { id: 'data-sharing', title: 'Data Sharing' },
  { id: 'data-retention', title: 'Data Retention' },
  { id: 'your-rights', title: 'Your Rights' },
  { id: 'data-security', title: 'Data Security' },
  { id: 'cookies', title: 'Cookies' },
  { id: 'policy-updates', title: 'Policy Updates' },
  { id: 'contact-us', title: 'Contact Us' },
]

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState<string>('information-we-collect')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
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
            Privacy
            <br />
            <span className='italic font-light'>Policy</span>
          </h1>
          <p className='text-white/40 text-sm'>Last updated: 1 January 2026</p>
        </div>
      </section>

      {/* ── Content ── */}
      <section className='py-16 lg:py-20'>
        <div className='container'>
          <div className='flex flex-col lg:flex-row gap-12 lg:gap-16'>

            {/* ── Sidebar ── */}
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
                Navaro is committed to protecting your privacy. This policy explains how we collect, use and protect your personal information when you use our website or enquire about our trips. Please read it carefully before sharing any personal data with us.
              </p>

              <div className='flex flex-col gap-12'>

                <div id='information-we-collect'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Information We Collect</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>We collect information that you voluntarily provide to us when:</p>
                  <ul className='flex flex-col gap-2 mb-4'>
                    {['Submitting an enquiry through our website or booking form', 'Contacting us via email, phone or WhatsApp', 'Entering into a booking arrangement with Navaro'].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>{item}
                      </li>
                    ))}
                  </ul>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>This may include your full name, email address, phone number, travel preferences and any other information you choose to share with us voluntarily.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='how-we-use'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>How We Use Your Information</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>We use the information we collect solely for the following purposes:</p>
                  <ul className='flex flex-col gap-2'>
                    {['Responding to your travel enquiries and booking requests', 'Processing and managing your trip booking', 'Sending trip confirmation and pre-departure information', 'Improving our services based on your feedback', 'Meeting our legal and regulatory obligations'].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='border-t border-gray-200' />

                <div id='data-sharing'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Data Sharing</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>We do not sell or trade your personal data in any form. We may share your data with carefully selected third parties only in the following circumstances:</p>
                  <ul className='flex flex-col gap-2'>
                    {['Hotels, riads and accommodation providers necessary to fulfil your booking', 'Local transport and transfer operators', 'Technology service providers supporting our website operations', 'Legal and financial advisors where necessary', 'Regulatory authorities where legally required'].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='border-t border-gray-200' />

                <div id='data-retention'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Data Retention</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>We retain your data only for as long as necessary:</p>
                  <ul className='flex flex-col gap-2 mb-4'>
                    {['General enquiry data: 24 months from the date of last contact', 'Booking data: duration of the trip plus 7 years in accordance with legal requirements', 'Marketing data: until you withdraw consent'].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>{item}
                      </li>
                    ))}
                  </ul>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>After the retention period, data is securely deleted or anonymised.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='your-rights'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Your Rights</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>You have the right to:</p>
                  <ul className='flex flex-col gap-2 mb-4'>
                    {['Access the personal data we hold about you', 'Correct any inaccurate or incomplete data', 'Request deletion of your data where permitted by law', 'Object to or restrict the processing of your data', 'Receive your data in a portable, structured format'].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>{item}
                      </li>
                    ))}
                  </ul>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>To exercise any of these rights, please contact us at <a href='mailto:hello@navaro.com' className='text-[#163A5F] underline underline-offset-2'>hello@navaro.com</a>. We will respond within 30 days.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='data-security'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Data Security</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>We take reasonable technical and organisational measures to protect your personal data from unauthorised access, loss or inadvertent disclosure. This includes encryption of data in transit, restriction of access on a need-to-know basis and periodic security reviews.</p>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>While we make every effort, no digital system can guarantee complete security. In the event of a breach affecting your data, we will notify you promptly in accordance with our legal obligations.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='cookies'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Cookies</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>Our website uses only essential cookies required for its proper functioning. We do not use tracking, analytics or advertising cookies. If we introduce additional cookies in the future, we will update this policy and seek your consent where required.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='policy-updates'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Policy Updates</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed'>We may update this policy from time to time. When we make material changes, we will update the date at the top of this page and place a notice on our website. Continued use of our services following any update constitutes acceptance of the revised policy.</p>
                </div>

                <div className='border-t border-gray-200' />

                <div id='contact-us'>
                  <h2 className='font-heading text-[#163A5F] text-2xl font-semibold mb-4'>Contact Us</h2>
                  <p className='text-[#1A1A1A]/65 text-sm leading-relaxed mb-4'>For any questions, requests or concerns relating to your privacy or personal data, please contact us:</p>
                  <ul className='flex flex-col gap-2'>
                    {['Email: hello@navaro.com', 'Phone: +44 1234 567 890', 'Response time: within 24 hours'].map((item, i) => (
                      <li key={i} className='flex items-start gap-3 text-sm text-[#1A1A1A]/65'>
                        <span className='text-[#E76F51] mt-0.5 flex-shrink-0'>✦</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              <div className='mt-16 pt-10 border-t border-gray-200'>
                <p className='font-heading text-[#163A5F] text-2xl font-semibold mb-2'>Questions about your privacy?</p>
                <p className='text-[#1A1A1A]/55 text-sm mb-6'>We're happy to help with any data or privacy related questions.</p>
                <Link href='/contact' className='inline-flex items-center gap-2 bg-[#163A5F] hover:bg-[#0d2740] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors'>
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