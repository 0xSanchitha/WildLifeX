import React, { useEffect, useState } from 'react'
import Button from './Button'
import logo from '../assets/icons/WildLifeX.ico'

const NAV_LINKS = [
  { label: 'Home',      href: '/' },
  { label: 'Animal',    href: '/animal' },
  { label: 'EcoSystem', href: '/ecosystem' },
  { label: 'About',     href: '/about' },
  { label: 'Contact',   href: '/contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed top-4 left-10 right-10 z-50">
      <div
        className={`relative flex items-center justify-between px-8 py-3 rounded-full border border-white/10 backdrop-blur-md transition-all duration-300
          ${scrolled ? 'bg-neutral-900/65 shadow-lg' : 'bg-neutral-900/35'}`}
      >

        {/* ── Left: Icon + Brand name ── */}
        <div className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="WildLifeX" className="h-8 w-8 object-contain" />
          <span className="font-heading text-lg font-bold tracking-widest text-[#F7F8F0] whitespace-nowrap ml-2">
            WildLifeX
          </span>
        </div>

        {/* ── Centre: Nav links ── */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-sm font-medium text-[#F7F8F0] tracking-wide hover:text-[#7AAACE] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* ── Right: Overlapping buttons ── */}
        <div className="flex items-center shrink-0">

          {/* Sign In */}
          <Button
            variant="primary"
            size="sm"
            style={{ position: 'relative', zIndex: 10, paddingRight: '1.75rem' }}
          >
            Sign In
          </Button>

          {/* Sign Up */}
          <button
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: '-1.75rem',
              paddingLeft: '2.25rem',
              paddingRight: '1.25rem',
              paddingTop: '6px',
              paddingBottom: '6px',
              borderRadius: '9999px',
              border: '1.5px solid #7AAACE',
              backgroundColor: '#ffffff',
              color: '#7AAACE',
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#7AAACE'
              e.currentTarget.style.color = '#ffffff'
              e.currentTarget.style.transform = 'scale(1.04)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = '#ffffff'
              e.currentTarget.style.color = '#7AAACE'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            Sign Up
          </button>

        </div>

      </div>
    </nav>
  )
}

export default Navbar