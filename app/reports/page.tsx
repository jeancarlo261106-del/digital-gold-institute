import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import ReportCard from '@/components/reports/ReportCard'
import { reports } from '@/lib/data/reports'

export const metadata: Metadata = {
  title: 'Reports',
  description:
    'Annual, special, and research reports from the DigitalGold Institute covering Bitcoin sovereignty, digital privacy, and monetary systems.',
}

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reports"
        title="Institute Reports"
        subtitle="Annual flagship reports, special publications, and research reports from the Institute's research programs."
      />
      <div className="py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        </Container>
      </div>
    </>
  )
}
