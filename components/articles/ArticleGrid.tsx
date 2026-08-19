import type { Article } from '@/lib/data/articles'
import { authors } from '@/lib/data/authors'
import { categories } from '@/lib/data/categories'
import ArticleCard from './ArticleCard'

interface ArticleGridProps {
  articles: Article[]
}

export default function ArticleGrid({ articles }: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="font-sans text-[rgb(var(--text-tertiary))]">
          No articles found in this category.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgb(var(--border-subtle))]">
      {articles.map((article) => {
        const author = authors.find((a) => a.id === article.authorId)
        const category = categories.find((c) => c.id === article.categoryId)

        if (!author || !category) return null

        return (
          <ArticleCard
            key={article.id}
            article={article}
            author={author}
            category={category}
          />
        )
      })}
    </div>
  )
}
