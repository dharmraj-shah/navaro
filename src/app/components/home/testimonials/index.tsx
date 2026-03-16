'use client'

const row1Testimonials = [
  { text: 'The Bali trip was everything I hoped for. Meeting like-minded solo travellers made it completely unforgettable. Already planning my next Navaro trip.', name: 'Sarah Mitchell', role: 'Bali Trip, 2024' },
  { text: 'Navaro handled every single detail. I just showed up and had the best two weeks of my life. The group size was perfect — intimate enough to make real friends.', name: 'James Kowalski', role: 'Tokyo Trip, 2024' },
  { text: "I was nervous about travelling solo for the first time. Navaro made it the easiest, most rewarding decision I've ever made. The sunsets in Santorini were unreal.", name: 'Emma Rodriguez', role: 'Santorini Trip, 2024' },
  { text: 'From the moment I enquired, the team was incredibly helpful. Every aspect of the trip was thoughtfully arranged. I felt looked after the entire time.', name: 'Olivia Bennett', role: 'Kyoto Trip, 2024' },
  { text: "I've travelled solo before but never like this. The curated itinerary meant I saw the real Lisbon — not just tourist traps. Absolutely brilliant.", name: 'Callum Fraser', role: 'Lisbon Trip, 2024' },
]

const row2Testimonials = [
  { text: 'The attention to detail is extraordinary. From the hotel to the desert safari, everything was perfectly curated. Worth every penny and then some.', name: 'Marcus Chen', role: 'Dubai Trip, 2023' },
  { text: "As a solo female traveller, I felt completely safe and supported throughout. The Navaro community is genuinely special — I've made lifelong friends.", name: 'Priya Sharma', role: 'Morocco Trip, 2024' },
  { text: 'Morocco blew my mind. The itinerary hit every highlight while still feeling authentic. Our group felt like a family by day three. Cannot recommend enough.', name: 'Tom Whitfield', role: 'Morocco Trip, 2023' },
  { text: 'I expected a standard group tour. What I got was a carefully crafted experience that felt completely personal. Navaro genuinely cares about the traveller.', name: 'Zara Okonkwo', role: 'Ibiza Trip, 2024' },
  { text: "Kyoto in autumn was a dream. Every temple, every meal, every moment was perfectly timed. I came home a different person. Already booked next year's trip.", name: 'David Park', role: 'Kyoto Trip, 2024' },
]

const avatarColors = ['#163A5F','#E76F51','#2d6a8f','#c95c3e','#1a4d73','#d4633f','#0d2740','#b34e34','#3a7ab5','#a04428']
const getInitials = (name: string) => name.split(' ').map((n) => n[0]).join('').toUpperCase()

const TestimonialCard = ({ testimonial, colorIndex }: { testimonial: { text: string; name: string; role: string }; colorIndex: number }) => (
  <div
    style={{ width: '320px', flexShrink: 0, margin: '0 12px' }}
    className='bg-white border border-gray-200 rounded-2xl p-5 hover:border-gray-300 transition-colors duration-200'
  >
    <div className='flex gap-1 mb-4'>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width='13' height='13' viewBox='0 0 24 24' fill='#E76F51'>
          <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
        </svg>
      ))}
    </div>
    <p className='text-[#1A1A1A]/70 text-sm leading-relaxed mb-5'>{testimonial.text}</p>
    <div className='flex items-center gap-3'>
      <div style={{ backgroundColor: avatarColors[colorIndex % avatarColors.length] }} className='w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold'>
        {getInitials(testimonial.name)}
      </div>
      <div>
        <p className='font-semibold text-[#1A1A1A] text-sm leading-tight'>{testimonial.name}</p>
        <p className='text-[#1A1A1A]/50 text-xs'>{testimonial.role}</p>
      </div>
    </div>
  </div>
)

const MarqueeRow = ({ items, direction, rowKey }: { items: { text: string; name: string; role: string }[]; direction: 'left' | 'right'; rowKey: string }) => {
  const doubled = [...items, ...items, ...items, ...items]
  const animClass = direction === 'left' ? 'marquee-scroll-left' : 'marquee-scroll-right'

  return (
    <div className='relative' style={{ overflow: 'hidden', paddingBottom: '4px' }}>
      <div className='absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none' style={{ background: 'linear-gradient(to right, rgba(245,243,238,1) 0%, rgba(245,243,238,0.8) 40%, rgba(245,243,238,0) 100%)' }} />
      <div className='absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none' style={{ background: 'linear-gradient(to left, rgba(245,243,238,1) 0%, rgba(245,243,238,0.8) 40%, rgba(245,243,238,0) 100%)' }} />
      <div className={animClass} style={{ display: 'flex', width: 'max-content', padding: '8px 0' }}>
        {doubled.map((t, i) => (
          <TestimonialCard key={`${rowKey}-${i}`} testimonial={t} colorIndex={i % avatarColors.length} />
        ))}
      </div>
    </div>
  )
}

const Testimonials = () => {
  return (
    <section className='w-full py-16 lg:py-24 overflow-hidden' style={{ backgroundColor: '#F5F3EE' }}>

      <style>{`
        @keyframes scrollLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .marquee-scroll-left {
          animation: scrollLeft 60s linear infinite;
          will-change: transform;
        }
        .marquee-scroll-right {
          animation: scrollRight 60s linear infinite;
          will-change: transform;
        }
        .marquee-scroll-left:hover,
        .marquee-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className='container mb-12'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='h-px w-8 bg-[#E76F51]' />
          <span className='text-[#1A1A1A]/40 text-xs font-medium tracking-[0.2em] uppercase'>Testimonials</span>
        </div>
        <h2 className='font-heading text-[#163A5F] text-4xl md:text-5xl font-semibold leading-tight'>
          What Our Travellers
          <br />
          <span className='italic font-light'>Are Saying</span>
        </h2>
      </div>

      <MarqueeRow items={row1Testimonials} direction='left' rowKey='r1' />
      <div className='h-5' />
      <MarqueeRow items={row2Testimonials} direction='right' rowKey='r2' />

    </section>
  )
}

export default Testimonials