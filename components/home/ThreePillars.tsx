import Link from 'next/link'
import Image from 'next/image'
import Container from '@/components/ui/Container'
import { ArrowRight, Coins, KeyRound, UserCheck } from 'lucide-react'

const pillars = [
  {
    number: '01',
    title: 'MONETARY SOVEREIGNTY',
    tagline: 'Sound Money & Programmatic Scarcity',
    description:
      'The history and theory of sound money, from commodity standards to mathematical scarcity. We research Bitcoin\'s monetary architecture, the economics of fixed issuance, and self-custody as an inviolable property right.',
    topics: ['Bitcoin Protocol', 'Austrian Economics', 'Sound Money', 'Self-Custody', 'Hard Inelasticity'],
    image: '/images/pillars/monetary.jpg',
    icon: Coins,
    href: '/articles?category=bitcoin',
    gradient: 'from-amber-500/20 via-transparent to-transparent',
  },
  {
    number: '02',
    title: 'DIGITAL SOVEREIGNTY',
    tagline: 'Cryptography & Zero-Knowledge Systems',
    description:
      'The cryptographic foundations of privacy and systems that enable individuals to control their information and identity. We examine zero-knowledge proofs, end-to-end encryption, and surveillance-resistant networks.',
    topics: ['ZK-Proofs', 'Privacy Tech', 'Digital Identity', 'P2P Mesh Networks', 'Cryptography'],
    image: '/images/pillars/digital.jpg',
    icon: KeyRound,
    href: '/articles?category=privacy',
    gradient: 'from-cyan-500/20 via-transparent to-transparent',
  },
  {
    number: '03',
    title: 'INDIVIDUAL SOVEREIGNTY',
    tagline: 'Decentralized Freedom & Governance',
    description:
      'The philosophical and political economy dimensions of freedom in the computational era — voluntary coordination, digital property rights, decentralized governance, and conditions for meaningful human autonomy.',
    topics: ['Political Economy', 'Voluntary Exchange', 'Governance', 'Property Rights', 'Autonomy'],
    image: '/images/pillars/individual.jpg',
    icon: UserCheck,
    href: '/articles?category=sovereignty',
    gradient: 'from-yellow-500/20 via-transparent to-transparent',
  },
]

export default function ThreePillars() {
  return (
    <section className="relative py-24 sm:py-32 border-b border-[rgb(var(--border-subtle))] bg-[rgb(var(--background))] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 glow-aura-gold opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 glow-aura-cyan opacity-15 pointer-events-none" />

      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))] mb-4 flex items-center gap-2">
              <span className="w-2 h-0.5 bg-[rgb(var(--gold))]" />
              Research Focus Domains
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[rgb(var(--text-primary))]">
              Three domains. <span className="gold-gradient-text">One question.</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-[rgb(var(--text-secondary))] max-w-sm">
            Investigating the complete technological stack required for sovereign individuals in a digital civilization.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.number}
                className="group relative rounded-2xl overflow-hidden glass-panel glass-card-hover flex flex-col border border-[rgb(var(--border))] hover:border-[rgb(var(--gold))]/40"
              >
                {/* 3D Conceptual Image Header */}
                <div className="relative h-52 w-full overflow-hidden bg-[rgb(var(--surface-2))]">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient overlays for readability and luxury mood */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${pillar.gradient}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--surface-1))] via-transparent to-black/40" />

                  {/* Top badges on image */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[rgb(var(--gold-bright))] border border-[rgb(var(--gold))]/30">
                      DOMAIN {pillar.number}
                    </span>
                    <div className="p-2 rounded-lg bg-black/60 backdrop-blur-md text-[rgb(var(--gold))] border border-white/10">
                      <Icon size={16} />
                    </div>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-7 sm:p-8 flex flex-col flex-1">
                  <div className="font-mono text-[10px] tracking-widest text-[rgb(var(--gold))] uppercase mb-1">
                    {pillar.tagline}
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-[rgb(var(--text-primary))] mb-4 group-hover:text-[rgb(var(--gold-bright))] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-relaxed flex-1 mb-6">
                    {pillar.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {pillar.topics.map((topic) => (
                      <span
                        key={topic}
                        className="font-mono text-[9px] tracking-wider uppercase text-[rgb(var(--text-tertiary))] bg-[rgb(var(--surface-2))] border border-[rgb(var(--border-subtle))] px-2.5 py-1 rounded group-hover:border-[rgb(var(--gold))]/20 transition-colors"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <div className="pt-4 border-t border-[rgb(var(--border-subtle))]">
                    <Link
                      href={pillar.href}
                      className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[rgb(var(--gold))] group-hover:text-[rgb(var(--gold-bright))] flex items-center justify-between"
                    >
                      <span>Explore Domain Research</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
