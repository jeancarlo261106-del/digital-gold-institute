import { FileText, Users, BookOpen, BarChart2, Calendar } from 'lucide-react'
import { articles } from '@/lib/data/articles'
import { authors } from '@/lib/data/authors'
import { researchPapers } from '@/lib/data/research'
import { reports } from '@/lib/data/reports'
import { events } from '@/lib/data/events'
import { formatDate } from '@/lib/utils/helpers'
import Link from 'next/link'

const metrics = [
  {
    label: 'Articles',
    value: articles.length,
    icon: FileText,
    href: '/admin/articles',
  },
  {
    label: 'Authors',
    value: authors.length,
    icon: Users,
    href: '/admin/authors',
  },
  {
    label: 'Research Papers',
    value: researchPapers.length,
    icon: BookOpen,
    href: '/research',
  },
  {
    label: 'Reports',
    value: reports.length,
    icon: BarChart2,
    href: '/reports',
  },
  {
    label: 'Events',
    value: events.length,
    icon: Calendar,
    href: '/events',
  },
]

export default function AdminDashboard() {
  const recentArticles = [...articles]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 5)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-[rgb(var(--text-primary))]">
          Dashboard
        </h1>
        <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mt-1">
          DigitalGold Institute — Content Management
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        {metrics.map((m) => {
          const Icon = m.icon
          return (
            <Link
              key={m.label}
              href={m.href}
              className="bg-[rgb(var(--surface-1))] border border-[rgb(var(--border-subtle))] p-5 hover:border-[rgb(var(--border))] transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <Icon size={18} strokeWidth={1.5} className="text-[rgb(var(--text-tertiary))]" />
              </div>
              <div className="font-mono text-3xl font-medium text-[rgb(var(--gold))]">
                {m.value}
              </div>
              <div className="font-sans text-xs text-[rgb(var(--text-tertiary))] mt-1">
                {m.label}
              </div>
            </Link>
          )
        })}
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent articles */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))]">
              Recent Articles
            </h2>
            <Link
              href="/admin/articles"
              className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--gold))] transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="border border-[rgb(var(--border-subtle))] divide-y divide-[rgb(var(--border-subtle))]">
            {recentArticles.map((article) => {
              const author = authors.find((a) => a.id === article.authorId)
              return (
                <div key={article.id} className="p-4 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-sans text-sm text-[rgb(var(--text-primary))] truncate">
                      {article.title}
                    </p>
                    <p className="font-sans text-xs text-[rgb(var(--text-tertiary))] mt-0.5">
                      {author?.name} · {formatDate(article.publishedAt)}
                    </p>
                  </div>
                  <span className="font-mono text-[8px] tracking-widest uppercase text-[rgb(var(--gold))] border border-[rgb(var(--gold-subtle))] px-1.5 py-0.5 flex-shrink-0">
                    {article.referenceId}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-4">
            Quick Actions
          </h2>
          <div className="space-y-2">
            {[
              { label: 'Add New Article', href: '/admin/articles' },
              { label: 'Manage Authors', href: '/admin/authors' },
              { label: 'Manage Categories', href: '/admin/categories' },
              { label: 'View Live Site', href: '/' },
              { label: 'Research Papers', href: '/research' },
              { label: 'Reports', href: '/reports' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between border border-[rgb(var(--border-subtle))] px-4 py-3 font-sans text-sm text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--border))] hover:text-[rgb(var(--text-primary))] transition-colors"
              >
                {link.label}
                <span className="text-[rgb(var(--text-tertiary))]">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
