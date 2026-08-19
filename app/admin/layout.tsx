import Link from 'next/link'
import {
  LayoutDashboard,
  FileText,
  Users,
  Tag,
  ChevronLeft,
} from 'lucide-react'

const adminNav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Articles', href: '/admin/articles', icon: FileText },
  { label: 'Authors', href: '/admin/authors', icon: Users },
  { label: 'Categories', href: '/admin/categories', icon: Tag },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[rgb(var(--background))] text-[rgb(var(--text-primary))] antialiased min-h-screen flex">
        {/* Sidebar */}
        <aside className="w-56 bg-[rgb(var(--surface-1))] border-r border-[rgb(var(--border-subtle))] flex flex-col flex-shrink-0">
          {/* Logo */}
          <div className="p-5 border-b border-[rgb(var(--border-subtle))]">
            <div className="font-mono text-[10px] tracking-[0.25em] text-[rgb(var(--gold))] uppercase">
              DIGITALGOLD
            </div>
            <div className="font-mono text-[8px] tracking-[0.35em] text-[rgb(var(--text-tertiary))] uppercase">
              ADMIN
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3">
            <ul className="space-y-1">
              {adminNav.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 px-3 py-2 font-sans text-sm text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--surface-2))] transition-colors rounded-sm"
                    >
                      <Icon size={15} strokeWidth={1.5} />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Back to site */}
          <div className="p-3 border-t border-[rgb(var(--border-subtle))]">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--text-secondary))] transition-colors"
            >
              <ChevronLeft size={12} />
              Back to Site
            </Link>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col min-h-screen overflow-auto">
          {children}
        </div>
      </body>
    </html>
  )
}
