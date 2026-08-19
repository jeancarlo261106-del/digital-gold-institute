import Hero from '@/components/home/Hero'
import TelemetryTicker from '@/components/home/TelemetryTicker'
import TheQuestion from '@/components/home/TheQuestion'
import ThreePillars from '@/components/home/ThreePillars'
import FeaturedResearch from '@/components/home/FeaturedResearch'
import NewsletterSection from '@/components/home/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TelemetryTicker />
      <TheQuestion />
      <ThreePillars />
      <FeaturedResearch />
      <NewsletterSection />
    </>
  )
}
