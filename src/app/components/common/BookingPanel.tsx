'use client'
import { useState } from 'react'
import { useEnquiryModal } from '@/app/context/EnquiryModalContext'
import { destinations } from '@/app/data/destinations'

const BookingPanel = () => {
  const { isOpen, closeModal } = useEnquiryModal()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // CMS/email integration goes here in Phase 4
    setSubmitted(true)
  }

  const handleClose = () => {
    closeModal()
    setTimeout(() => setSubmitted(false), 300)
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className='flex items-center justify-between p-6 border-b border-gray-100'>
          <div>
            <h2 className='text-xl font-semibold text-navy'>Plan Your Trip</h2>
            <p className='text-sm text-body/60 mt-0.5'>
              We'll get back to you within 24 hours
            </p>
          </div>
          <button
            onClick={handleClose}
            className='p-2 rounded-full hover:bg-gray-100 transition-colors'
            aria-label='Close panel'
          >
            <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
              <path d='M18 6L6 18M6 6l12 12' />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className='flex-1 overflow-y-auto p-6'>
          {submitted ? (
            /* Success State */
            <div className='flex flex-col items-center justify-center h-full text-center gap-4'>
              <div className='w-16 h-16 rounded-full bg-green-50 flex items-center justify-center'>
                <svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='none' stroke='#22c55e' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='M20 6L9 17l-5-5' />
                </svg>
              </div>
              <h3 className='text-xl font-semibold text-navy'>
                You're all set!
              </h3>
              <p className='text-body/70 max-w-xs'>
                Thank you for reaching out. Someone from our team will contact you within <strong>24 hours</strong> to help plan your perfect trip.
              </p>
              <button
                onClick={handleClose}
                className='mt-4 px-6 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-full text-sm font-medium transition-colors'
              >
                Close
              </button>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
              {/* Name */}
              <div className='flex flex-col gap-1.5'>
                <label className='text-sm font-medium text-body'>
                  Full Name <span className='text-accent'>*</span>
                </label>
                <input
                  type='text'
                  name='name'
                  required
                  placeholder='Jane Smith'
                  value={form.name}
                  onChange={handleChange}
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 text-body placeholder:text-body/40 focus:outline-none focus:border-navy transition-colors text-sm'
                />
              </div>

              {/* Email */}
              <div className='flex flex-col gap-1.5'>
                <label className='text-sm font-medium text-body'>
                  Email Address <span className='text-accent'>*</span>
                </label>
                <input
                  type='email'
                  name='email'
                  required
                  placeholder='jane@example.com'
                  value={form.email}
                  onChange={handleChange}
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 text-body placeholder:text-body/40 focus:outline-none focus:border-navy transition-colors text-sm'
                />
              </div>

              {/* Phone */}
              <div className='flex flex-col gap-1.5'>
                <label className='text-sm font-medium text-body'>
                  Phone Number <span className='text-accent'>*</span>
                </label>
                <input
                  type='tel'
                  name='phone'
                  required
                  placeholder='+44 7700 900000'
                  value={form.phone}
                  onChange={handleChange}
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 text-body placeholder:text-body/40 focus:outline-none focus:border-navy transition-colors text-sm'
                />
              </div>

              {/* Destination */}
              <div className='flex flex-col gap-1.5'>
                <label className='text-sm font-medium text-body'>
                  Destination <span className='text-accent'>*</span>
                </label>
                <select
                  name='destination'
                  required
                  value={form.destination}
                  onChange={handleChange}
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 text-body focus:outline-none focus:border-navy transition-colors text-sm bg-white'
                >
                  <option value='' disabled>Select a destination</option>
                  {destinations.map((dest) => (
                    <option key={dest.slug} value={dest.slug}>
                      {dest.name}, {dest.country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className='flex flex-col gap-1.5'>
                <label className='text-sm font-medium text-body'>
                  Message
                </label>
                <textarea
                  name='message'
                  rows={4}
                  placeholder='Tell us about your travel plans, group size, preferred dates...'
                  value={form.message}
                  onChange={handleChange}
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 text-body placeholder:text-body/40 focus:outline-none focus:border-navy transition-colors text-sm resize-none'
                />
              </div>

              <button
                type='submit'
                className='w-full bg-accent hover:bg-accent-hover text-white py-3.5 rounded-full font-medium transition-colors duration-200 mt-2'
              >
                Send Enquiry
              </button>

              <p className='text-xs text-center text-body/40'>
                We'll never share your details with anyone.
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  )
}

export default BookingPanel