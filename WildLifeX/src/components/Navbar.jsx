import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import Button from './Button'
import logo from '../assets/icons/WildLifeX.ico'

const NAV_LINKS = [
  { label: 'Home',      to: '/' },
  { label: 'Animal',    to: '/animal' },
  { label: 'EcoSystem', to: '/ecosystem' },
  { label: 'About',     to: '/about' },
  { label: 'Contact',   to: '/contact' },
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

        {/* ── Left: Logo + Brand name ── */}
        <div className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="WildLifeX" className="h-8 w-8 object-contain" />
          <span className="font-heading text-lg font-bold tracking-widest text-[#F7F8F0] ml-2 whitespace-nowrap">
            WildLifeX
          </span>
        </div>

        {/* ── Centre: Nav links ── */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
            >
              {({ isActive }) => (
                // "group" lets the child pill react to hover on this div
                <div className="group flex flex-col items-center gap-[5px]">

                  {/* Link text — always same white color */}
                  <span className="font-heading text-sm font-medium tracking-wide text-[#F7F8F0]">
                    {link.label}
                  </span>

                  {/* Pill indicator:
                      Active         → w-6 full width
                      Inactive hover → w-[10px] small preview
                      Inactive       → w-0 hidden */}
                  <span
                    className={`block h-[3px] rounded-full bg-[#7AAACE] transition-all duration-300
                      ${isActive
                        ? 'w-6 opacity-100 hover:w-[10px]'
                        : 'w-0 opacity-0 group-hover:w-[10px] group-hover:opacity-100'
                      }`}
                  />

                </div>
              )}
            </NavLink>
          ))}
        </div>

        {/* ── Right: Sign In + Sign Up buttons ── */}
        <div className="flex items-center shrink-0">

          <Button
            variant="primary"
            size="sm"
            style={{ position: 'relative', zIndex: 10, paddingRight: '1.75rem' }}
          >
            Sign In
          </Button>

          <button
            className="inline-flex items-center justify-center -ml-7 pl-9 pr-5 py-[6px] rounded-full border-[1.5px] border-[#7AAACE] bg-white text-[#7AAACE] text-xs font-medium cursor-pointer transition-all duration-200 hover:bg-[#7AAACE] hover:text-white hover:scale-[1.04]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Sign Up
          </button>

        </div>

      </div>
    </nav>
  )
}

export default Navbar