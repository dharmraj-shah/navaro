'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type EnquiryModalContextType = {
  isOpen: boolean
  openModal: () => void
  closeModal: () => void
}

const EnquiryModalContext = createContext<EnquiryModalContextType | undefined>(undefined)

export const EnquiryModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false)

  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)

  return (
    <EnquiryModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </EnquiryModalContext.Provider>
  )
}

export const useEnquiryModal = () => {
  const context = useContext(EnquiryModalContext)
  if (!context) {
    throw new Error('useEnquiryModal must be used within EnquiryModalProvider')
  }
  return context
}