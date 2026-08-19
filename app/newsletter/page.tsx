import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import NewsletterForm from '@/components/shared/NewsletterForm'
import Divider from '@/components/ui/Divider'

export const metadata: Metadata = {
  title: 'The Sovereignty Brief',
  description:
    'Subscribe to The Sovereignty Brief — the DigitalGold Institute\'s monthly digest of research on Bitcoin, cryptography, and individual sovereignty.',
}

const pastIssues = [
  { month: 'July 2026', title: 'On the Politics of Proof-of-Work', highlights: ['New research on mining centralization', 'Interview: Thomas Reed on governance', 'Events: Forum registration opens'] },
  { month: 'June 2026', title: 'Privacy After the AI Surveillance Expansion', highlights: ['Feature: Zero-knowledge proofs in practice', 'Report preview: Digital Privacy Index', 'Reading: Against the Panopticon'] },
  { month: 'May 2026', title: 'Bitcoin as Monetary Refuge', highlights: ['Analysis: Bitcoin adoption in high-inflation economies', 'Research preview: Digital Scarcity paper', 'Essay: Sound money and individual freedom'] },
  { month: 'April 2026', title: 'The Self-Custody Imperative', highlights: ['Feature: Multi-signature setups explained', 'Report: The Future of Self-Custody released', 'Interview: Rafael Monteiro on the custody stack'] },
  { month: 'March 2026', title: 'The History of Monetary Failure', highlights: ['Essay: Lessons from the gold standard\'s collapse', 'Research: Bretton Woods and its aftermath', 'Dr. Voss on monetary history'] },
  { month: 'February 2026', title: 'Cryptography as Political Infrastructure', highlights: ['Feature: PGP at 35', 'Research: Zero-knowledge proofs for identity', 'Reading: The Cypherpunk Manifesto revisited'] },
]

export default function NewsletterPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Sovereignty Brief"
        title="Research, direct to your inbox."
        subtitle="A monthly digest of the Institute's latest research, analysis, and commentary on Bitcoin, cryptography, and individual sovereignty."
      />

      <div className="py-16">
        <Container variant="narrow">
          {/* What you'll receive */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-6">
              What You&apos;ll Receive
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Research Summaries',
                  desc: 'Accessible summaries of our latest working papers and published research, with links to full texts.',
                },
                {
                  title: 'Original Analysis',
                  desc: 'Short-form analytical pieces from our research fellows on current developments in Bitcoin, privacy technology, and monetary policy.',
                },
                {
                  title: 'Reading Recommendations',
                  desc: 'Curated selections from the broader literature — books, essays, and papers our researchers find valuable.',
                },
                {
                  title: 'Event Announcements',
                  desc: 'Early access to registration for the Institute\'s conferences, symposia, and seminar series.',
                },
              ].map((item) => (
                <div key={item.title} className="border border-[rgb(var(--border-subtle))] p-5">
                  <h3 className="font-sans text-sm font-semibold text-[rgb(var(--text-primary))] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Signup form */}
          <section className="mb-16 border border-[rgb(var(--border-subtle))] p-8 bg-[rgb(var(--surface-1))]">
            <h2 className="font-serif text-2xl font-semibold text-[rgb(var(--text-primary))] mb-2">
              Subscribe to The Sovereignty Brief
            </h2>
            <p className="font-sans text-sm text-[rgb(var(--text-secondary))] mb-6">
              Published monthly. No spam. Unsubscribe at any time.
            </p>
            <NewsletterForm />
          </section>

          <Divider className="mb-16" />

          {/* Past issues */}
          <section>
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-8">
              Past Issues
            </h2>
            <div className="space-y-6">
              {pastIssues.map((issue) => (
                <div
                  key={issue.month}
                  className="border-b border-[rgb(var(--border-subtle))] pb-6 last:border-0"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] mb-1">
                        {issue.month}
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] mb-3">
                        {issue.title}
                      </h3>
                      <ul className="space-y-1">
                        {issue.highlights.map((h) => (
                          <li key={h} className="font-sans text-sm text-[rgb(var(--text-tertiary))] flex items-start gap-2">
                            <span className="text-[rgb(var(--gold))] mt-px flex-shrink-0">—</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </div>
    </>
  )
}
