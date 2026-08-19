'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils/helpers'

interface SearchBarProps {
  className?: string
  defaultValue?: string
  placeholder?: string
}

export default function SearchBar({
  className,
  defaultValue = '',
  placeholder = 'Search articles, research, authors…',
}: SearchBarProps) {
  const router = useRouter()
  const [query, setQuery] = useState(defaultValue)

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      }
    },
    [query, router]
  )

  return (
    <form onSubmit={handleSubmit} className={cn('relative', className)}>
      <Search
        size={16}
        strokeWidth={1.5}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[rgb(var(--text-tertiary))]"
      />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[rgb(var(--surface-2))] border border-[rgb(var(--border))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-tertiary))] font-sans text-sm pl-10 pr-4 py-3 focus:outline-none focus:border-[rgb(var(--text-secondary))] transition-colors duration-200"
      />
    </form>
  )
}
