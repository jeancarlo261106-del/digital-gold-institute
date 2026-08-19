import { Shield, Cpu, Activity, Lock, Globe, Terminal, Zap } from 'lucide-react'

const telemetryItems = [
  {
    icon: Zap,
    label: 'PROTOCOL CONSENSUS',
    value: 'SHA-256 / Proof-of-Work',
    status: 'ACTIVE',
  },
  {
    icon: Lock,
    label: 'CRYPTOGRAPHIC PRIVACY',
    value: 'Zero-Knowledge & Mimblewimble',
    status: 'OPTIMAL',
  },
  {
    icon: Globe,
    label: 'GLOBAL VERIFICATION NODES',
    value: '54,920+ Synchronized',
    status: 'DECENTRALIZED',
  },
  {
    icon: Cpu,
    label: 'SCARCITY PARAMETER',
    value: '21,000,000 Hard Limit',
    status: 'IMMUTABLE',
  },
  {
    icon: Shield,
    label: 'SELF-SOVEREIGNTY INDEX',
    value: 'Grade A+ Cryptographic Assurance',
    status: 'SECURE',
  },
  {
    icon: Terminal,
    label: 'PEER-REVIEWED RESEARCH',
    value: 'Open Access / CC-BY-4.0',
    status: 'LIVE',
  },
  {
    icon: Activity,
    label: 'SETTLEMENT LATENCY',
    value: 'Deterministic Finality',
    status: 'STABLE',
  },
]

export default function TelemetryTicker() {
  return (
    <div className="relative border-y border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))]/80 backdrop-blur-md overflow-hidden py-3">
      {/* Subtle edge fade overlays for smooth scroll effect */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[rgb(var(--background))] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[rgb(var(--background))] to-transparent z-10" />

      <div className="flex w-max animate-ticker">
        {/* Double the list for seamless infinite horizontal scroll */}
        {[...telemetryItems, ...telemetryItems].map((item, idx) => {
          const Icon = item.icon
          return (
            <div
              key={idx}
              className="flex items-center gap-3 px-8 border-r border-[rgb(var(--border-subtle))] shrink-0"
            >
              <div className="p-1 rounded bg-[rgb(var(--surface-2))] text-[rgb(var(--gold))]">
                <Icon size={13} strokeWidth={2} />
              </div>
              <span className="font-mono text-[10px] tracking-wider text-[rgb(var(--text-tertiary))] uppercase">
                {item.label}:
              </span>
              <span className="font-mono text-[11px] font-medium text-[rgb(var(--text-primary))]">
                {item.value}
              </span>
              <span className="font-mono text-[9px] tracking-widest px-1.5 py-0.5 rounded bg-[rgb(var(--gold))]/10 text-[rgb(var(--gold))] border border-[rgb(var(--gold))]/20">
                {item.status}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
