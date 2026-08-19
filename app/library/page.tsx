import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import Divider from '@/components/ui/Divider'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Digital Library',
  description:
    'The DigitalGold Institute Digital Library — books, essays, research papers, and historical documents on Bitcoin, cryptography, and monetary sovereignty.',
}

const books = [
  {
    title: 'The Bitcoin Standard',
    author: 'Saifedean Ammous',
    year: 2018,
    description:
      'A comprehensive economic analysis of Bitcoin as a monetary system, situated within the history of money and the economics of sound money.',
    type: 'Economics',
  },
  {
    title: 'The Cypherpunks and Their Legacy',
    author: 'Eric Hughes (ed.)',
    year: 2019,
    description:
      'A collection of writings from the cypherpunk movement — manifestos, technical analyses, and philosophical essays on cryptography as political tool.',
    type: 'History',
  },
  {
    title: 'Digital Gold: Bitcoin and the Inside Story',
    author: 'Nathaniel Popper',
    year: 2015,
    description:
      'A historical account of Bitcoin\'s emergence, tracing the early adopters, developers, and events that shaped the protocol\'s development.',
    type: 'History',
  },
]

const essays = [
  {
    id: 'e1',
    title: 'A Cypherpunk\'s Manifesto',
    author: 'Eric Hughes',
    year: 1993,
    description:
      'The foundational statement of the cypherpunk movement: "Privacy is necessary for an open society in the electronic age." Hughes articulates why cryptography is a political tool, not merely a technical one.',
    type: 'Manifesto',
  },
  {
    id: 'e2',
    title: 'The Crypto Anarchist Manifesto',
    author: 'Timothy C. May',
    year: 1988,
    description:
      'May\'s prediction of how cryptographic technology would allow individuals to conduct transactions and exchange information without government interference or knowledge.',
    type: 'Manifesto',
  },
  {
    id: 'e3',
    title: 'Why I Wrote PGP',
    author: 'Philip Zimmermann',
    year: 1991,
    description:
      'Zimmermann\'s account of his motivations for releasing PGP — the first widely available strong encryption software — and its implications for individual privacy and state power.',
    type: 'Essay',
  },
]

const historicalDocs = [
  {
    title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
    author: 'Satoshi Nakamoto',
    year: 2008,
    description:
      'The original Bitcoin whitepaper. Nine pages that proposed the solution to the double-spend problem without a trusted third party, using a peer-to-peer network and proof-of-work.',
    type: 'Primary Source',
  },
  {
    title: 'The Report of the Cunliffe Committee (1918)',
    author: 'Bank of England Committee on Currency and Foreign Exchanges',
    year: 1918,
    description:
      'The Cunliffe Committee Report that recommended restoring the gold standard after World War I — a foundational document in the history of the interwar monetary system and its eventual collapse.',
    type: 'Historical Document',
  },
  {
    title: 'Nixon\'s Address to the Nation on Economic Policy',
    author: 'Richard M. Nixon',
    year: 1971,
    description:
      'The August 15, 1971 address in which Nixon announced the suspension of dollar-gold convertibility, ending the Bretton Woods system and inaugurating the era of pure fiat currency.',
    type: 'Historical Document',
  },
]

export default function LibraryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Digital Library"
        title="Essential Reading"
        subtitle="A curated collection of books, essays, research papers, and historical documents essential for understanding Bitcoin, cryptography, and monetary sovereignty."
      />

      <div className="py-16">
        <Container>
          {/* Books */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-8">
              Books
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {books.map((book) => (
                <div
                  key={book.title}
                  className="border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Badge>{book.type}</Badge>
                    <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))]">{book.year}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] mb-1">
                    {book.title}
                  </h3>
                  <p className="font-sans text-xs text-[rgb(var(--gold))] mb-3">{book.author}</p>
                  <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed">
                    {book.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Divider className="mb-16" />

          {/* Research Papers */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))]">
                Research Papers
              </h2>
              <Link
                href="/research"
                className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--gold))] transition-colors"
              >
                View All →
              </Link>
            </div>
            <p className="font-sans text-sm text-[rgb(var(--text-secondary))] mb-6">
              The Institute&apos;s full research paper catalogue is available in our Research section, including working papers and peer-reviewed publications.
            </p>
            <Link
              href="/research"
              className="inline-flex items-center font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] border border-[rgb(var(--gold-subtle))] px-4 py-2 hover:bg-[rgb(var(--gold))] hover:text-[rgb(var(--background))] transition-all duration-200"
            >
              Browse Research Papers
            </Link>
          </section>

          <Divider className="mb-16" />

          {/* Essays */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-8">
              Essays & Manifestos
            </h2>
            <div className="space-y-6">
              {essays.map((essay) => (
                <div
                  key={essay.id}
                  className="border-b border-[rgb(var(--border-subtle))] pb-6 last:border-0 grid grid-cols-1 md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-2 flex flex-col gap-1">
                    <Badge>{essay.type}</Badge>
                    <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] mt-1">{essay.year}</span>
                  </div>
                  <div className="md:col-span-10">
                    <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] mb-1">
                      {essay.title}
                    </h3>
                    <p className="font-sans text-xs text-[rgb(var(--gold))] mb-2">{essay.author}</p>
                    <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed">
                      {essay.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Divider className="mb-16" />

          {/* Historical Documents */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-8">
              Historical Documents
            </h2>
            <div className="space-y-6">
              {historicalDocs.map((doc) => (
                <div
                  key={doc.title}
                  className="border-b border-[rgb(var(--border-subtle))] pb-6 last:border-0 grid grid-cols-1 md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-2 flex flex-col gap-1">
                    <Badge variant="gold">{doc.type}</Badge>
                    <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] mt-1">{doc.year}</span>
                  </div>
                  <div className="md:col-span-10">
                    <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] mb-1">
                      {doc.title}
                    </h3>
                    <p className="font-sans text-xs text-[rgb(var(--gold))] mb-2">{doc.author}</p>
                    <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Divider className="mb-16" />

          {/* Reports */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))]">
                Institute Reports
              </h2>
              <Link
                href="/reports"
                className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--gold))] transition-colors"
              >
                View All →
              </Link>
            </div>
            <p className="font-sans text-sm text-[rgb(var(--text-secondary))] mb-6">
              The Institute publishes annual, special, and research reports. Browse the full catalogue in our Reports section.
            </p>
            <Link
              href="/reports"
              className="inline-flex items-center font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] border border-[rgb(var(--gold-subtle))] px-4 py-2 hover:bg-[rgb(var(--gold))] hover:text-[rgb(var(--background))] transition-all duration-200"
            >
              Browse Reports
            </Link>
          </section>
        </Container>
      </div>
    </>
  )
}
