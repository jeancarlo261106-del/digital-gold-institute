import NewsletterForm from '@/components/shared/NewsletterForm'
import Container from '@/components/ui/Container'
import { Mail, ShieldCheck, Sparkles } from 'lucide-react'

export default function NewsletterSection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Golden aura background glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="glow-aura-gold w-[600px] h-[600px] opacity-35" />
      </div>

      <Container variant="narrow">
        <div className="relative rounded-3xl p-8 sm:p-14 glass-panel border border-[rgb(var(--gold))]/30 shadow-[0_0_60px_rgba(212,165,78,0.12)] text-center overflow-hidden">
          {/* Subtle top light bar */}
          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[rgb(var(--gold))] to-transparent" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold-bright))] bg-[rgb(var(--gold))]/10 border border-[rgb(var(--gold))]/25 px-3.5 py-1.5 rounded-full mb-6">
            <Sparkles size={13} className="text-[rgb(var(--gold))]" />
            The Sovereignty Brief
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[rgb(var(--text-primary))] mb-4 leading-tight">
            Rigorous research, direct to <span className="gold-gradient-text">your terminal.</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[rgb(var(--text-secondary))] leading-relaxed max-w-lg mx-auto mb-10">
            A curated monthly dispatch on cryptographic protocols, monetary sovereignty,
            and digital autonomy. No noise. No marketing. Only verifiable insights.
          </p>

          {/* Newsletter Form */}
          <div className="max-w-md mx-auto">
            <NewsletterForm />
          </div>

          {/* Security assurance */}
          <div className="mt-8 flex items-center justify-center gap-4 text-[rgb(var(--text-tertiary))] font-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[rgb(var(--gold))]" />
              Zero-Tracking Policy
            </span>
            <span>•</span>
            <span>Monthly Frequency</span>
            <span>•</span>
            <span>Unsubscribe Anytime</span>
          </div>
        </div>
      </Container>
    </section>
  )
}
