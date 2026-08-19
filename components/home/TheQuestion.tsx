import Container from '@/components/ui/Container'
import { AlertCircle, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react'

export default function TheQuestion() {
  return (
    <section className="relative py-24 sm:py-32 border-b border-[rgb(var(--border-subtle))] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="glow-aura-gold w-[550px] h-[550px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
      </div>

      <Container>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Highlight Callout Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))]">
              <Sparkles size={14} className="text-[rgb(var(--gold))]" />
              Core Academic Premise
            </div>

            <div className="p-8 sm:p-10 rounded-2xl glass-panel border border-[rgb(var(--gold))]/30 shadow-[0_0_40px_rgba(212,165,78,0.08)] relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 opacity-5 font-serif text-[180px] leading-none select-none text-[rgb(var(--gold))]">
                ?
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[rgb(var(--text-primary))] leading-tight mb-6">
                Who controls the infrastructure of your freedom?
              </h2>

              <p className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-relaxed mb-6">
                The money in your bank account can be frozen. The communications
                platform you use can deplatform you. The credentials you rely on
                are issued by institutions that can revoke them.
              </p>

              {/* Comparative highlight tags */}
              <div className="space-y-3 pt-4 border-t border-[rgb(var(--border-subtle))]">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-[rgb(var(--surface-1))]/80 border border-red-500/20">
                  <ShieldAlert size={18} className="text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-red-200">
                      Centralized Intermediation
                    </div>
                    <div className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                      Single points of failure, arbitrary seizure, and permissioned access.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-[rgb(var(--surface-1))]/80 border border-[rgb(var(--gold))]/30">
                  <CheckCircle2 size={18} className="text-[rgb(var(--gold))] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-[rgb(var(--gold-bright))]">
                      Mathematical Sovereignty
                    </div>
                    <div className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                      Open protocols, self-custody, and cryptographic proof over trust.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Analytical Exposition */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <div className="border-l-2 border-[rgb(var(--gold))] pl-6 sm:pl-8 space-y-6">
              <p className="font-sans text-base sm:text-lg text-[rgb(var(--text-secondary))] leading-[1.85]">
                These are not hypothetical risks — they are structural features of
                the legacy architecture that mediates virtually every transaction of
                modern life. They reflect a historic concentration of control over
                human existence.
              </p>

              <p className="font-sans text-base sm:text-lg text-[rgb(var(--text-secondary))] leading-[1.85]">
                The <strong className="text-[rgb(var(--text-primary))] font-semibold">DigitalGold Institute</strong> exists
                to research the technologies that permanently alter this relationship —
                specifically, cryptographic and distributed systems that allow individuals
                to transact, communicate, and establish identity without requiring
                permission from any central authority.
              </p>

              <p className="font-sans text-base sm:text-lg text-[rgb(var(--text-secondary))] leading-[1.85]">
                Bitcoin is the most consequential of these tools, but our research
                encompasses the full <span className="text-[rgb(var(--gold-bright))] font-medium">Sovereignty Stack</span>:
                monetary tools, zero-knowledge proofs, decentralized identity, and
                the political economy frameworks required to sustain human autonomy
                in the computational age.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-4 pl-6 sm:pl-8">
              <div className="flex -space-x-2">
                {['EH', 'MK', 'AR'].map((initials, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-[rgb(var(--surface-3))] border-2 border-[rgb(var(--background))] flex items-center justify-center font-mono text-[10px] text-[rgb(var(--gold))]"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                Researched by Senior Fellows & Cryptographers
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
