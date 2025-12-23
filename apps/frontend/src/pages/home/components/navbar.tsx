import { Link } from '@components'
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  NavItems,
  NavbarButton,
  Navbar as NavbarContainer,
  NavbarLogo,
} from '@ui'
import * as React from 'react'
import logo from '@assets/logo.png'
import ThemeChanger from './dark-switch'

const navItems = [
  {
    name: 'Features',
    link: '#features',
  },
  {
    name: 'Pricing',
    link: '#pricing',
  },
  {
    name: 'Contact',
    link: '#contact',
  },
]

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  return (
    <NavbarContainer className='top-5'>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo logoSrc={logo} className='w-full' />
        <NavItems items={navItems} />
        <div className='flex items-center gap-4'>
          <NavbarButton variant='secondary'>Login</NavbarButton>
          <NavbarButton variant='primary'>Book a call</NavbarButton>
        </div>
      </NavBody>
      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo logoSrc={logo} className='w-full' />
          <MobileNavToggle isOpen={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        </MobileNavHeader>

        <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
          {navItems.map((item, idx) => (
            <Link
              // biome-ignore lint/suspicious/noArrayIndexKey:
              key={`mobile-link-${idx}`}
              to={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className='relative text-neutral-600 dark:text-neutral-300'
            >
              <span className='block'>{item.name}</span>
            </Link>
          ))}
          <div className='flex w-full flex-col gap-4'>
            <NavbarButton onClick={() => setIsMobileMenuOpen(false)} variant='primary' className='w-full'>
              Login
            </NavbarButton>
            <NavbarButton onClick={() => setIsMobileMenuOpen(false)} variant='primary' className='w-full'>
              Book a call
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </NavbarContainer>
  )
}
