import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedArticles } from '@/lib/data/articles'
import { authors } from '@/lib/data/authors'
import { categories } from '@/lib/data/categories'
import { formatDate } from '@/lib/utils/helpers'
import Badge from '@/components/ui/Badge'
import Container from '@/components/ui/Container'
import { ArrowRight, BookOpen, Clock, FileText } from 'lucide-react'

export default function FeaturedResearch() {
  const featuredArticles = getFeaturedArticles().slice(0, 4)

  return (
    <section className="relative py-24 sm:py-32 border-b border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))]/40">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-[rgb(var(--gold))] mb-3">
              <FileText size={13} className="text-[rgb(var(--gold))]" />
              Peer-Reviewed Publications
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[rgb(var(--text-primary))]">
              Latest from the <span className="gold-gradient-text">Institute</span>
            </h2>
          </div>
          <Link
            href="/articles"
            className="group font-mono text-[11px] font-semibold tracking-wider uppercase text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--gold-bright))] transition-colors duration-200 flex items-center gap-2"
          >
            <span>View Complete Archive</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Lead Featured Article (Large Card with 3D Cover) */}
          {featuredArticles[0] && (() => {
            const article = featuredArticles[0]
            const author = authors.find((a) => a.id === article.authorId)
            const category = categories.find((c) => c.id === article.categoryId)
            return (
              <article className="lg:col-span-7 rounded-2xl glass-panel glass-card-hover overflow-hidden flex flex-col border border-[rgb(var(--border))] hover:border-[rgb(var(--gold))]/40 group">
                {/* Widescreen Image Header */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[rgb(var(--surface-2))]">
                  {article.coverImage && (
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--surface-1))] via-transparent to-black/30" />
                  
                  {/* Top floating badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <div className="flex items-center gap-2">
                      {category && (
                        <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded bg-[rgb(var(--gold))]/20 text-[rgb(var(--gold-bright))] border border-[rgb(var(--gold))]/30 backdrop-blur-md">
                          {category.name}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-[rgb(var(--text-tertiary))] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
                      {article.referenceId}
                    </span>
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-8 sm:p-10 flex flex-col flex-1">
                  <Link href={`/articles/${article.slug}`} className="flex-1">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[rgb(var(--text-primary))] leading-tight mb-3 group-hover:text-[rgb(var(--gold-bright))] transition-colors">
                      {article.title}
                    </h3>
                    <p className="font-serif italic text-base text-[rgb(var(--text-secondary))] mb-4 line-clamp-2">
                      {article.subtitle}
                    </p>
                    <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed line-clamp-3 mb-8">
                      {article.excerpt}
                    </p>
                  </Link>

                  {/* Author footer */}
                  <div className="pt-5 border-t border-[rgb(var(--border-subtle))] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[rgb(var(--surface-3))] border border-[rgb(var(--gold))]/30 flex items-center justify-center shadow-[0_0_10px_rgba(212,165,78,0.2)]">
                        <span className="font-mono text-xs font-semibold text-[rgb(var(--gold))]">
                          {author?.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <div className="font-sans text-xs font-medium text-[rgb(var(--text-primary))]">
                          {author?.name}
                        </div>
                        <div className="font-mono text-[10px] text-[rgb(var(--text-tertiary))]">
                          {formatDate(article.publishedAt)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-[rgb(var(--gold))] bg-[rgb(var(--gold))]/10 px-2.5 py-1 rounded-md border border-[rgb(var(--gold))]/20">
                      <Clock size={12} />
                      <span>{article.readingTime} MIN READ</span>
                    </div>
                  </div>
                </div>
              </article>
            )
          })()}

          {/* Secondary Articles List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {featuredArticles.slice(1, 4).map((article) => {
              const author = authors.find((a) => a.id === article.authorId)
              const category = categories.find((c) => c.id === article.categoryId)
              return (
                <article
                  key={article.id}
                  className="rounded-xl glass-panel glass-card-hover p-6 border border-[rgb(var(--border))] flex flex-col justify-between group flex-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      {category && (
                        <span className="font-mono text-[9px] uppercase tracking-wider text-[rgb(var(--gold))] bg-[rgb(var(--surface-2))] px-2 py-0.5 rounded border border-[rgb(var(--border-subtle))]">
                          {category.name}
                        </span>
                      )}
                      <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))]">
                        {article.referenceId}
                      </span>
                    </div>

                    <Link href={`/articles/${article.slug}`}>
                      <h3 className="font-serif text-lg font-bold text-[rgb(var(--text-primary))] leading-snug mb-2 group-hover:text-[rgb(var(--gold-bright))] transition-colors">
                        {article.title}
                      </h3>
                      <p className="font-sans text-xs text-[rgb(var(--text-secondary))] line-clamp-2 mb-4">
                        {article.excerpt}
                      </p>
                    </Link>
                  </div>

                  <div className="pt-3 border-t border-[rgb(var(--border-subtle))] flex items-center justify-between text-xs">
                    <span className="font-sans text-[rgb(var(--text-tertiary))]">
                      {author?.name}
                    </span>
                    <span className="font-mono text-[10px] text-[rgb(var(--text-tertiary))]">
                      {article.readingTime} min read
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
