import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
  isScrolled: boolean
}

const Logo: React.FC<LogoProps> = ({ isScrolled }) => {
  return (
    <Link href='/'>
      <Image
        src={isScrolled ? '/images/logo/logo.svg' : '/images/logo/logo-white.svg'}
        alt='Navaro'
        width={130}
        height={46}
        style={{ width: '130', height: '46' }}
        quality={100}
        priority={true}
      />
    </Link>
  )
}

export default Logo