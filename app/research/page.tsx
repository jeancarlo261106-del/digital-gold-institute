'use client'

import { useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import ResearchCard from '@/components/research/ResearchCard'
import ResearchFilters from '@/components/research/ResearchFilters'
import { researchPapers } from '@/lib/data/research'
import { authors } from '@/lib/data/authors'
import { categories } from '@/lib/data/categories'

export default function ResearchPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeStatus, setActiveStatus] = useState('all')

  const filtered = researchPapers.filter((paper) => {
    const cat = categories.find((c) => c.slug === activeCategory)
    const categoryMatch = activeCategory === 'all' || (cat ? paper.categoryId === cat.id : true)
    const statusMatch = activeStatus === 'all' || paper.status === activeStatus
    return categoryMatch && statusMatch
  })

  return (
    <>
      <PageHeader
        eyebrow="Research Papers"
        title="Peer-Reviewed Research"
        subtitle="Original research papers from the Institute's research program. All papers are freely available and undergo peer review before publication."
      />
      <div className="py-12">
        <Container>
          <ResearchFilters
            activeCategory={activeCategory}
            activeStatus={activeStatus}
            onCategoryChange={setActiveCategory}
            onStatusChange={setActiveStatus}
          />
          {filtered.length === 0 ? (
            <p className="font-sans text-[rgb(var(--text-tertiary))] py-12 text-center">
              No papers found matching the selected filters.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((paper) => {
                const paperAuthors = authors.filter((a) => paper.authorIds.includes(a.id))
                const category = categories.find((c) => c.id === paper.categoryId)
                if (!category) return null
                return (
                  <ResearchCard
                    key={paper.id}
                    paper={paper}
                    authors={paperAuthors}
                    category={category}
                  />
                )
              })}
            </div>
          )}
        </Container>
      </div>
    </>
  )
}
