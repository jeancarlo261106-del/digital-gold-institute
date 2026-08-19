import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import Divider from '@/components/ui/Divider'

export const metadata: Metadata = {
  title: 'About the Institute',
  description:
    'Learn about the DigitalGold Institute — our mission, our principles, and our commitment to independent research on Bitcoin and individual sovereignty.',
}

const principles = [
  {
    title: 'Intellectual Rigor',
    description:
      'We apply the standards of academic research to questions that often generate more heat than light. Our work is grounded in primary sources, economic theory, and empirical evidence. We distinguish between what we know, what we believe, and what we speculate — and we make those distinctions visible to readers. We do not arrive at conclusions before completing our analysis.',
  },
  {
    title: 'Ideological Independence',
    description:
      'We are not funded by government agencies, central banks, or the financial institutions whose activities we study. We are not funded by Bitcoin companies, cryptocurrency exchanges, or any entity with a financial interest in the conclusions we reach. This independence is not merely a policy — it is the precondition for the kind of analysis we aim to produce. We believe that honest inquiry requires structural independence from the interests it examines.',
  },
  {
    title: 'Public Accessibility',
    description:
      'We publish all of our research in the public domain, without paywalls. We believe that research on the technologies of individual sovereignty should itself be accessible to individuals, not locked behind institutional subscriptions. Where possible, we write for educated general audiences rather than exclusively for academic specialists.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the Institute"
        title="Independent research on the technologies of sovereignty."
        subtitle="We are an independent think tank focused on Bitcoin, cryptography, monetary sovereignty, and the philosophical and political economy frameworks for understanding individual freedom in the digital age."
      />

      <div className="py-16">
        <Container variant="narrow">
          {/* Mission */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))] mb-6">
              Mission
            </h2>
            <div className="space-y-5">
              <p className="font-sans text-base text-[rgb(var(--text-secondary))] leading-[1.85]">
                The DigitalGold Institute was founded on a straightforward
                premise: the most consequential technology developments of our
                time are not in artificial intelligence or social media, but in
                the cryptographic and distributed systems that are beginning to
                return control of money, information, and identity to
                individuals. These developments deserve serious, sustained,
                independent research — not hype cycles, not ideological
                cheerleading, and not reflexive institutional skepticism.
              </p>
              <p className="font-sans text-base text-[rgb(var(--text-secondary))] leading-[1.85]">
                Our research program covers three interconnected domains:
                monetary sovereignty (with Bitcoin as its primary subject),
                digital sovereignty (privacy, cryptography, decentralized
                identity), and individual sovereignty (the political economy and
                philosophy of voluntary coordination). These domains are
                analytically distinct but practically inseparable: an individual
                who cannot control their own money is not financially
                sovereign; an individual who cannot control their own
                information is not informationally sovereign; and neither
                condition is sufficient for genuine individual autonomy.
              </p>
            </div>
          </section>

          <Divider className="mb-16" />

          {/* Why We Research */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))] mb-6">
              Why We Research
            </h2>
            <div className="border-l-2 border-[rgb(var(--gold))] pl-8 space-y-5">
              <p className="font-sans text-base text-[rgb(var(--text-secondary))] leading-[1.85]">
                The institutions that mediate most of modern economic and
                informational life — central banks, commercial banks, large
                technology platforms — have accumulated extraordinary power over
                the conditions of individual existence. This power is not
                exercised maliciously in most cases; it is the structural
                consequence of the architecture of systems that were built for
                efficiency and scale rather than for individual autonomy.
              </p>
              <p className="font-sans text-base text-[rgb(var(--text-secondary))] leading-[1.85]">
                Bitcoin and related cryptographic technologies represent a
                genuine alternative architecture — one in which the rules of
                the system are enforced by mathematics rather than by
                institutional authority, and in which the individual is not
                required to trust any intermediary to exercise control over
                their own funds, communications, or identity. We research these
                technologies because we believe they matter — not because we
                are certain they will succeed, but because the questions they
                raise are among the most important of our time.
              </p>
            </div>
          </section>

          <Divider className="mb-16" />

          {/* Principles */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))] mb-8">
              Core Principles
            </h2>
            <div className="space-y-8">
              {principles.map((p, i) => (
                <div key={p.title} className="flex gap-6">
                  <div className="font-mono text-xl text-[rgb(var(--gold))] opacity-50 w-8 flex-shrink-0 pt-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] mb-2">
                      {p.title}
                    </h3>
                    <p className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-[1.8]">
                      {p.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Divider className="mb-16" />

          {/* Research Methodology */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))] mb-6">
              Research Methodology
            </h2>
            <div className="space-y-5">
              <p className="font-sans text-base text-[rgb(var(--text-secondary))] leading-[1.85]">
                Our research combines economic theory, historical analysis,
                technical study of cryptographic and distributed systems, and
                political philosophy. We are interdisciplinary by necessity:
                the questions we study cannot be adequately addressed from
                within any single academic discipline.
              </p>
              <p className="font-sans text-base text-[rgb(var(--text-secondary))] leading-[1.85]">
                We publish two types of research: long-form research papers
                that undergo peer review before publication, and analytical
                articles that present research in progress or commentary on
                current developments. Both types are freely available. We also
                publish annual reports on the state of Bitcoin sovereignty and
                digital privacy, and host an annual research forum.
              </p>
            </div>
          </section>

          <Divider className="mb-16" />

          {/* Independence */}
          <section className="mb-16">
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))] mb-6">
              Independence Statement
            </h2>
            <div className="bg-[rgb(var(--surface-1))] border border-[rgb(var(--border-subtle))] p-6">
              <p className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-[1.8]">
                The DigitalGold Institute is funded exclusively by individual
                donors and foundation grants from organizations with no
                commercial interest in the subjects we study. We do not accept
                funding from government agencies, central banks, commercial
                banks, cryptocurrency companies, exchanges, or any entity
                whose activities are subject to our analysis. Our researchers
                are prohibited from holding undisclosed financial positions in
                assets they write about. All funding sources are disclosed in
                our annual transparency report.
              </p>
            </div>
          </section>

          {/* Team CTA */}
          <div className="text-center">
            <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mb-4">
              Meet the researchers behind the Institute
            </p>
            <Link
              href="/authors"
              className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] hover:text-[rgb(var(--text-primary))] transition-colors"
            >
              View Our Research Team →
            </Link>
          </div>
        </Container>
      </div>
    </>
  )
}
