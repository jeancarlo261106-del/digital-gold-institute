import Link from 'next/link'
import type { Report } from '@/lib/data/reports'
import { authors as allAuthors } from '@/lib/data/authors'
import { formatDate } from '@/lib/utils/helpers'
import Badge from '@/components/ui/Badge'

interface ReportCardProps {
  report: Report
}

const typeLabels: Record<string, string> = {
  annual: 'Annual Report',
  special: 'Special Report',
  research: 'Research Report',
}

export default function ReportCard({ report }: ReportCardProps) {
  const reportAuthors = allAuthors.filter((a) => report.authorIds.includes(a.id))

  return (
    <article className="border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] flex flex-col hover:border-[rgb(var(--border))] transition-colors duration-200">
      {/* Cover placeholder */}
      <div className="h-48 bg-[rgb(var(--surface-2))] border-b border-[rgb(var(--border-subtle))] flex items-center justify-center">
        <div className="text-center">
          <div className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--gold))] mb-2">
            {typeLabels[report.type]}
          </div>
          <div className="font-mono text-[10px] text-[rgb(var(--text-tertiary))]">
            {new Date(report.publishedAt).getFullYear()}
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-4">
          <Badge variant={report.type === 'annual' ? 'gold' : 'default'}>
            {typeLabels[report.type]}
          </Badge>
        </div>

        <Link href={`/reports/${report.slug}`} className="group flex-1">
          <h3 className="font-serif text-xl font-semibold text-[rgb(var(--text-primary))] leading-snug mb-3 group-hover:text-[rgb(var(--text-secondary))] transition-colors">
            {report.title}
          </h3>
          <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed line-clamp-3">
            {report.description}
          </p>
        </Link>

        <div className="mt-5 pt-4 border-t border-[rgb(var(--border-subtle))]">
          <div className="font-sans text-xs text-[rgb(var(--text-secondary))]">
            {reportAuthors.map((a) => a.name).join(', ')}
          </div>
          <div className="font-sans text-[10px] text-[rgb(var(--text-tertiary))] mt-1">
            {formatDate(report.publishedAt)} · {report.pages} pages
          </div>
        </div>
      </div>
    </article>
  )
}
