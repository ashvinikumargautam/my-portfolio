import { useEffect, useState } from 'react'
import { profile } from '../data/resumeData'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-ink/85 backdrop-blur'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="shrink-0 font-mono text-sm tracking-tight text-paper">
          {profile.name.split(' ')[0]}
        </a>

        <ul className="hidden gap-5 font-body text-sm text-muted lg:flex xl:gap-7">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="whitespace-nowrap transition-colors hover:text-paper">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="hidden shrink-0 whitespace-nowrap rounded-full border border-line px-4 py-2 text-sm text-paper transition-colors hover:border-amber/60 lg:inline-block"
        >
          Email Me
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`h-px w-6 bg-paper transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-paper transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`h-px w-6 bg-paper transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-line bg-ink px-6 pb-6 pt-2 font-body text-sm text-muted lg:hidden">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-2 transition-colors hover:text-paper">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={`mailto:${profile.email}`}
              onClick={() => setOpen(false)}
              className="inline-block rounded-full border border-line px-4 py-2 text-sm text-paper transition-colors hover:border-amber/60"
            >
              Email Me
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}
