'use client'

import { useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import ArticleGrid from '@/components/articles/ArticleGrid'
import ArticleFilters from '@/components/articles/ArticleFilters'
import { articles } from '@/lib/data/articles'
import { categories } from '@/lib/data/categories'

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? articles
      : articles.filter((a) => {
          const cat = categories.find((c) => c.slug === activeCategory)
          return cat ? a.categoryId === cat.id : true
        })

  return (
    <>
      <PageHeader
        eyebrow="Articles"
        title="Analysis & Commentary"
        subtitle="Long-form research articles, essays, and commentary from the Institute's research fellows."
      />
      <div className="py-12">
        <Container>
          <ArticleFilters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <ArticleGrid articles={filtered} />
        </Container>
      </div>
    </>
  )
}
