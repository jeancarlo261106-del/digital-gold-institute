import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import AuthorCard from '@/components/authors/AuthorCard'
import { authors } from '@/lib/data/authors'

export const metadata: Metadata = {
  title: 'Research Team',
  description:
    'Meet the researchers, economists, cryptographers, and historians of the DigitalGold Institute.',
}

export default function AuthorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research Team"
        title="The Researchers"
        subtitle="The Institute's research fellows — economists, cryptographers, historians, and political economists — working on the frontiers of individual sovereignty."
      />
      <div className="py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {authors.map((author) => (
              <AuthorCard key={author.id} author={author} />
            ))}
          </div>
        </Container>
      </div>
    </>
  )
}
