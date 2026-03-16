'use client'
import Link from 'next/link'
import { Icon } from '@iconify/react'

interface NavButtonProps {
  href?: string
  onClick?: () => void
  label: string
  variant?: 'primary' | 'secondary' | 'accent'
}

const NavButton = ({ href, onClick, label, variant = 'primary' }: NavButtonProps) => {

  const base = `inline-flex items-center gap-3 font-medium text-sm rounded-full transition-all duration-300 hover:-translate-y-0.5 group w-fit`

  const variants = {
    primary: `${base} bg-[#163A5F] hover:bg-[#0d2740] text-white shadow-md shadow-[#163A5F]/20 hover:shadow-lg hover:shadow-[#163A5F]/30`,
    accent:  `${base} bg-[#E76F51] hover:bg-[#C95C3E] text-white shadow-md shadow-[#E76F51]/20 hover:shadow-lg hover:shadow-[#E76F51]/30`,
    secondary: `${base} border-2 border-[#163A5F]/20 hover:border-[#163A5F]/50 text-[#163A5F] hover:bg-[#163A5F]/5`,
  }

  const circleColor = {
    primary: 'bg-white/20 group-hover:bg-white/30 text-white',
    accent:  'bg-white/20 group-hover:bg-white/30 text-white',
    secondary: 'bg-[#163A5F]/10 group-hover:bg-[#163A5F]/20 text-[#163A5F]',
  }

  const content = (
    <div className='flex items-center gap-3 px-5 py-2'>
      <span className='whitespace-nowrap'>{label}</span>
      <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${circleColor[variant ?? 'primary']}`}>
        <Icon icon='heroicons:arrow-right' width='13' />
      </span>
    </div>
  )

  if (href) {
    return <Link href={href} className={variants[variant ?? 'primary']}>{content}</Link>
  }

  return <button onClick={onClick} className={variants[variant ?? 'primary']}>{content}</button>
}

export default NavButton