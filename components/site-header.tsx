'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { navLinks } from '@/lib/content'

function applyTheme() {
  const dark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem('darkMode', String(dark))
  } catch {
    // Storage can be blocked; the toggle still works for this visit
  }
}

// The new theme spreads out from the button. Browsers without view
// transitions, and people who prefer less motion, get an instant switch.
function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (calm || !document.startViewTransition) {
    applyTheme()
    return
  }
  const box = event.currentTarget.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document
    .startViewTransition(applyTheme)
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 550,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => {
      // Skipped transitions still apply the theme
    })
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header sticky top-0 z-50">
      <nav
        aria-label="Main"
        className="wrap flex h-16 items-center justify-between gap-6"
      >
        <a href="#top" className="flex items-center gap-3">
          <img src="/logo-light.webp" alt="" draggable={false} width={40} height={40} className="dark:hidden" />
          <img src="/logo-dark.webp" alt="" draggable={false} width={40} height={40} className="hidden dark:block" />
          <span className="text-xl font-semibold tracking-[-0.055em]">HWVCI</span>
        </a>

        <div className="flex items-center gap-1 md:gap-8">
          <ul className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="nav-link text-base">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Switch between light and dark"
            className="grid size-11 place-items-center press rounded-full hover:bg-tint"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path className="dark:hidden" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              <g className="hidden dark:block">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </g>
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="h-11 px-2 font-medium md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="mobile-menu wrap absolute inset-x-0 top-full bg-background pb-6 shadow-xl md:hidden"
      >
        {navLinks.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-2xl font-medium tracking-[-0.05em]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
