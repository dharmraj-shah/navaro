'use client'
import { useEffect, useState } from 'react'

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300)
    }
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <div className='fixed bottom-8 right-8 z-40'>
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label='Scroll to top'
          className='flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#E76F51] text-white shadow-lg shadow-[#E76F51]/30 transition-all duration-300 hover:bg-[#C95C3E] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#E76F51]/40'
        >
          <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24'>
            <path fill='currentColor' d='m12 10.828l-4.95 4.95l-1.414-1.414L12 8l6.364 6.364l-1.414 1.414z'/>
          </svg>
        </button>
      )}
    </div>
  )
}