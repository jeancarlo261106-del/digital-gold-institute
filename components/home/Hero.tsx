import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BookOpen, ShieldCheck, Cpu, Database, Network } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-20">
      {/* Background */}
      <div className="absolute inset-0 bg-[rgb(var(--background))] pointer-events-none">
        <div className="absolute inset-0 tech-grid-overlay opacity-30" />
        <div className="glow-aura-gold w-[600px] h-[600px] -top-40 -left-20 animate-pulse-glow" />
        <div className="glow-aura-cyan w-[500px] h-[500px] top-0 right-0 opacity-40 animate-pulse-glow" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full z-10">
        {/* Grid: items-start ensures top alignment of headline/badge and sphere image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* LEFT: Text content */}
          <div className="flex flex-col items-start">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[rgb(var(--surface-2))]/90 border border-[rgb(var(--gold))]/30 shadow-[0_0_15px_rgba(212,165,78,0.15)] mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[rgb(var(--gold-bright))] font-medium">
                Institutional Research Lab
              </span>
              <span className="text-[rgb(var(--border))]">|</span>
              <span className="font-mono text-[10px] tracking-wider text-[rgb(var(--text-tertiary))]">
                v2.6 PROTOCOL
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold tracking-tight text-[rgb(var(--text-primary))] leading-[1.08] mb-5">
              Researching the technology of{' '}
              <span className="gold-gradient-text">individual sovereignty.</span>
            </h1>

            {/* Subheading */}
            <p className="font-sans text-base sm:text-lg text-[rgb(var(--text-secondary))] leading-relaxed max-w-lg mb-8">
              Rigorous, independent research on Bitcoin, cryptography, monetary
              scarcity, and the decentralized architectures that return control of
              money, information, and digital identity to individuals.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link href="/research">
                <Button
                  variant="default"
                  size="lg"
                  className="shadow-[0_0_25px_rgba(212,165,78,0.25)] hover:shadow-[0_0_35px_rgba(212,165,78,0.4)] transition-all flex items-center gap-2 group"
                >
                  <span>Explore Research</span>
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/articles">
                <Button
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm bg-[rgb(var(--surface-1))]/50 hover:bg-[rgb(var(--surface-2))]"
                >
                  <BookOpen size={16} className="mr-2 text-[rgb(var(--gold))]" />
                  Read Latest Articles
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 w-full pt-6 border-t border-[rgb(var(--border-subtle))]">
              {[
                { value: '05', label: 'Research Fellows', desc: 'PhD & Cryptography', icon: ShieldCheck },
                { value: '08+', label: 'Published Works', desc: 'Peer-Reviewed', icon: Database },
                { value: '21M', label: 'Fixed Cap', desc: 'Monetary Scarcity', icon: Cpu },
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="p-4 rounded-xl glass-panel-subtle hover:border-[rgb(var(--gold))]/30 transition-colors duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-2xl font-semibold text-[rgb(var(--gold-bright))]">{stat.value}</span>
                      <Icon size={15} className="text-[rgb(var(--text-tertiary))]" />
                    </div>
                    <div className="font-sans text-xs font-medium text-[rgb(var(--text-primary))]">{stat.label}</div>
                    <div className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] mt-0.5">{stat.desc}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* RIGHT: Image — top aligned with the main title */}
          <div className="hidden lg:flex items-center justify-center lg:pt-14">
            <div className="relative w-full max-w-[480px]">

              {/* Orbit rings */}
              <div className="absolute inset-0 animate-spin-slow pointer-events-none opacity-40 flex items-center justify-center">
                <svg viewBox="0 0 500 500" className="w-full h-full">
                  <circle cx="250" cy="250" r="235" fill="none" stroke="rgb(212,165,78)" strokeWidth="1" strokeDasharray="6 14" />
                  <circle cx="250" cy="250" r="218" fill="none" stroke="rgb(56,189,248)" strokeWidth="0.5" strokeDasharray="4 20" />
                </svg>
              </div>
              <div className="absolute inset-0 animate-spin-slow-reverse pointer-events-none opacity-25 flex items-center justify-center">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <circle cx="200" cy="200" r="185" fill="none" stroke="rgb(212,165,78)" strokeWidth="1" strokeDasharray="10 10" />
                </svg>
              </div>

              {/* Image Card — square, fills the column */}
              <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden glass-panel p-2.5 shadow-[0_0_60px_rgba(212,165,78,0.22)] border-2 border-[rgb(var(--gold))]/35">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <Image
                    src="/images/hero/crypto-sphere.jpg"
                    alt="Digital Gold Cryptographic Sphere"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--background))]/70 via-transparent to-transparent pointer-events-none" />

                  {/* HUD top-left */}
                  <div className="absolute top-3 left-3 font-mono text-[9px] text-[rgb(var(--gold))] bg-[rgb(var(--surface-1))]/85 backdrop-blur-md px-2 py-1 rounded-md border border-[rgb(var(--gold))]/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--gold))] animate-ping" />
                    LIVE TOPOLOGY
                  </div>

                  {/* HUD bottom */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] text-[rgb(var(--text-secondary))] bg-[rgb(var(--surface-1))]/85 backdrop-blur-md p-2 rounded-lg border border-white/10">
                    <div className="flex items-center gap-2">
                      <Network size={12} className="text-[rgb(var(--gold))]" />
                      <span>CONSENSUS MESH #894210</span>
                    </div>
                    <span className="text-[rgb(var(--gold-bright))]">99.99% IMMUTABLE</span>
                  </div>

                  {/* Floating badge: top-right */}
                  <div className="absolute top-12 right-3 z-20 animate-float-slow">
                    <div className="glass-panel px-3 py-1.5 rounded-xl shadow-lg border border-[rgb(var(--gold))]/30 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] shrink-0" />
                      <div>
                        <div className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] uppercase leading-none mb-0.5">Cryptography</div>
                        <div className="font-mono text-[10px] font-semibold text-[rgb(var(--text-primary))] leading-none">ZK Prover</div>
                      </div>
                    </div>
                  </div>

                  {/* Floating badge: bottom-left */}
                  <div className="absolute bottom-12 left-3 z-20 animate-float-reverse">
                    <div className="glass-panel px-3 py-1.5 rounded-xl shadow-lg border border-[rgb(var(--gold))]/30 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b] shrink-0" />
                      <div>
                        <div className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] uppercase leading-none mb-0.5">Hard Supply</div>
                        <div className="font-mono text-[10px] font-semibold text-[rgb(var(--gold-bright))] leading-none">21,000,000 BTC</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
