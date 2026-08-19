import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/constants/site'
import { ShieldCheck, Terminal } from 'lucide-react'

const footerLinks = {
  Research: [
    { label: 'Research Papers', href: '/research' },
    { label: 'Articles', href: '/articles' },
    { label: 'Reports & Monographs', href: '/reports' },
    { label: 'Sovereignty Library', href: '/library' },
  ],
  Institute: [
    { label: 'About the Institute', href: '/about' },
    { label: 'Research Fellows', href: '/authors' },
    { label: 'Colloquia & Events', href: '/events' },
    { label: 'Monthly Dispatch', href: '/newsletter' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative bg-[rgb(var(--surface-1))]/80 border-t border-[rgb(var(--border))] mt-auto overflow-hidden">
      {/* Laser line accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[rgb(var(--gold))]/60 to-transparent" />
      
      {/* Background ambient lighting */}
      <div className="glow-aura-gold w-[500px] h-[500px] -bottom-40 -left-20 opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-[rgb(var(--surface-2))] border border-[rgb(var(--gold))]/30 flex items-center justify-center shadow-[0_0_15px_rgba(212,165,78,0.15)] group-hover:border-[rgb(var(--gold))] transition-colors">
                <span className="font-mono text-xs font-bold text-[rgb(var(--gold-bright))]">
                  DG
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-mono text-[11px] font-semibold tracking-[0.25em] text-[rgb(var(--gold-bright))] uppercase">
                  {SITE_CONFIG.logo}
                </span>
                <span className="font-mono text-[9px] tracking-[0.35em] text-[rgb(var(--text-tertiary))] uppercase">
                  {SITE_CONFIG.logoSub}
                </span>
              </div>
            </Link>

            <p className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-relaxed max-w-sm mt-4">
              {SITE_CONFIG.description}
            </p>

            {/* Quote with glowing gold border */}
            <blockquote className="mt-8 border-l-2 border-[rgb(var(--gold))] pl-4 py-1 bg-[rgb(var(--surface-2))]/40 rounded-r-lg">
              <p className="font-serif italic text-sm text-[rgb(var(--text-primary))] leading-relaxed">
                &ldquo;Technology should not merely make systems more efficient.
                It should make individuals more sovereign.&rdquo;
              </p>
            </blockquote>
          </div>

          {/* Navigation columns */}
          <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:gap-12">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <h3 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold-bright))] mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--gold))]" />
                  {group}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-sans text-sm text-[rgb(var(--text-secondary))] hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-[rgb(var(--border-subtle))] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Mainnet Verified
            </span>
            <p className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--text-tertiary))]">
              &copy; {new Date().getFullYear()} DigitalGold Institute
            </p>
          </div>
          <p className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--text-tertiary))]">
            Geneva · Open Cryptographic Research
          </p>
        </div>
      </div>
    </footer>
  )
}
