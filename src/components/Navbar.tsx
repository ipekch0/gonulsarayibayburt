import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks, site } from '../data'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-espresso/90 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#ust" className="group flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Gönül Sarayı"
            className="h-11 w-11 rounded-full shadow-[0_0_0_1px_rgba(255,255,255,0.12)] transition duration-300 group-hover:scale-[1.04] md:h-12 md:w-12"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] font-semibold tracking-[0.02em] text-foam transition group-hover:text-honey-soft md:text-[1.65rem]">
              {site.name}
            </span>
            <span className="mt-0.5 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-mist/80">
              {site.city}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) =>
            'route' in link && link.route ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-[0.8rem] font-medium uppercase tracking-[0.18em] text-foam/75 transition hover:text-honey-soft"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.8rem] font-medium uppercase tracking-[0.18em] text-foam/75 transition hover:text-honey-soft"
              >
                {link.label}
              </a>
            ),
          )}
          <a
            href={site.phoneHref}
            className="border border-honey/50 bg-honey/10 px-4 py-2 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-honey-soft transition hover:bg-honey hover:text-espresso"
          >
            Ara
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={open}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-6 bg-foam transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            className={`h-px w-6 bg-foam transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="absolute inset-x-0 top-full border-t border-white/10 bg-espresso/95 px-5 py-8 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) =>
                'route' in link && link.route ? (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-foam"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-foam"
                  >
                    {link.label}
                  </a>
                ),
              )}
              <a
                href={site.phoneHref}
                className="mt-2 text-sm uppercase tracking-[0.2em] text-honey-soft"
              >
                {site.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
