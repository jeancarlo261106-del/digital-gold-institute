'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Menu, X, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils/helpers'
import { SITE_CONFIG, NAV_LINKS } from '@/lib/constants/site'

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[rgb(var(--background))]/80 backdrop-blur-xl border-b border-[rgb(var(--border-subtle))] transition-all duration-300">
      {/* Top subtle golden laser accent line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[rgb(var(--gold))]/40 to-transparent" />

      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-[rgb(var(--surface-2))] border border-[rgb(var(--gold))]/30 flex items-center justify-center shadow-[0_0_15px_rgba(212,165,78,0.15)] group-hover:border-[rgb(var(--gold))] transition-colors">
              <span className="font-mono text-xs font-bold text-[rgb(var(--gold-bright))]">
                DG
              </span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-mono text-[11px] font-semibold tracking-[0.25em] text-[rgb(var(--gold-bright))] uppercase group-hover:text-white transition-colors">
                {SITE_CONFIG.logo}
              </span>
              <span className="font-mono text-[9px] tracking-[0.35em] text-[rgb(var(--text-tertiary))] uppercase">
                {SITE_CONFIG.logoSub}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href))
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'font-sans text-sm font-medium transition-all duration-200 relative py-1',
                    isActive
                      ? 'text-[rgb(var(--text-primary))]'
                      : 'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--gold-bright))]'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[rgb(var(--gold))] to-[rgb(var(--gold-bright))] shadow-[0_0_8px_rgba(212,165,78,0.5)]" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/search"
              aria-label="Search"
              className="p-2 rounded-lg text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--gold-bright))] hover:bg-[rgb(var(--surface-2))] transition-all duration-200"
            >
              <Search size={18} strokeWidth={1.5} />
            </Link>
            <Link
              href="/newsletter"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold-bright))] bg-[rgb(var(--surface-2))] border border-[rgb(var(--gold))]/30 px-3.5 py-1.5 rounded-lg hover:border-[rgb(var(--gold))] hover:shadow-[0_0_15px_rgba(212,165,78,0.2)] transition-all duration-200"
            >
              <Sparkles size={12} className="text-[rgb(var(--gold))]" />
              Dispatch
            </Link>

            {/* Mobile toggle */}
            <button
              className="md:hidden text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[rgb(var(--border-subtle))] py-4 bg-[rgb(var(--surface-1))]/95 rounded-b-2xl px-2">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'font-sans text-sm font-medium px-3 py-2.5 rounded-lg transition-colors duration-200',
                      isActive
                        ? 'bg-[rgb(var(--surface-2))] text-[rgb(var(--gold-bright))]'
                        : 'text-[rgb(var(--text-secondary))] hover:text-white'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <Link
                href="/newsletter"
                onClick={() => setMobileOpen(false)}
                className="mt-2 font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] px-3 py-2.5 rounded-lg bg-[rgb(var(--gold))]/10 border border-[rgb(var(--gold))]/20"
              >
                Subscribe to Newsletter →
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
