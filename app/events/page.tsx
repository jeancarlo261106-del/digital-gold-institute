import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import Divider from '@/components/ui/Divider'
import { events } from '@/lib/data/events'
import { formatDate } from '@/lib/utils/helpers'

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Conferences, symposia, and seminars hosted by the DigitalGold Institute on Bitcoin, cryptography, and individual sovereignty.',
}

const statusLabels: Record<string, string> = {
  upcoming: 'Upcoming',
  ongoing: 'Ongoing',
  past: 'Past',
}

export default function EventsPage() {
  const upcoming = events.filter((e) => e.status === 'upcoming')
  const ongoing = events.filter((e) => e.status === 'ongoing')
  const past = events.filter((e) => e.status === 'past')

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Conferences & Seminars"
        subtitle="Annual conferences, academic symposia, and research seminar series hosted by the Institute and its research programs."
      />

      <div className="py-16">
        <Container>
          {/* Upcoming */}
          {upcoming.length > 0 && (
            <section className="mb-16">
              <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-8">
                Upcoming Events
              </h2>
              <div className="space-y-8">
                {upcoming.map((event) => (
                  <article
                    key={event.id}
                    className="border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] p-8"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-8">
                        <div className="flex items-center gap-3 mb-4">
                          <Badge variant="gold">Upcoming</Badge>
                          <span className="font-mono text-[9px] tracking-widest text-[rgb(var(--text-tertiary))]">
                            {event.location}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-[rgb(var(--text-primary))] mb-3">
                          {event.title}
                        </h3>
                        <p className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-relaxed mb-5">
                          {event.description}
                        </p>

                        {/* Speakers */}
                        <div>
                          <h4 className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] mb-3">
                            Confirmed Speakers
                          </h4>
                          <div className="flex flex-wrap gap-4">
                            {event.speakers.map((speaker) => (
                              <div key={speaker.name}>
                                <div className="font-sans text-xs font-medium text-[rgb(var(--text-primary))]">
                                  {speaker.name}
                                </div>
                                <div className="font-sans text-[10px] text-[rgb(var(--text-tertiary))]">
                                  {speaker.title}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-4">
                        <div className="bg-[rgb(var(--surface-2))] p-5 space-y-3">
                          <div>
                            <div className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] mb-1">
                              Date
                            </div>
                            <div className="font-sans text-sm text-[rgb(var(--text-primary))]">
                              {formatDate(event.date)}
                              {event.endDate && ` — ${formatDate(event.endDate)}`}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] mb-1">
                              Location
                            </div>
                            <div className="font-sans text-sm text-[rgb(var(--text-primary))]">
                              {event.location}
                            </div>
                          </div>
                          <div className="pt-2">
                            <span className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))]">
                              Registration forthcoming
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Ongoing */}
          {ongoing.length > 0 && (
            <>
              <Divider className="mb-16" />
              <section className="mb-16">
                <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-8">
                  Ongoing Programs
                </h2>
                <div className="space-y-8">
                  {ongoing.map((event) => (
                    <article
                      key={event.id}
                      className="border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] p-8"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <Badge>Ongoing</Badge>
                        <span className="font-mono text-[9px] tracking-widest text-[rgb(var(--text-tertiary))]">
                          {event.location}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[rgb(var(--text-primary))] mb-3">
                        {event.title}
                      </h3>
                      <p className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-relaxed mb-5 max-w-2xl">
                        {event.description}
                      </p>
                      <div>
                        <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                          Running {formatDate(event.date)} — {event.endDate ? formatDate(event.endDate) : 'Ongoing'}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}

          {past.length > 0 && (
            <>
              <Divider className="mb-16" />
              <section>
                <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-8">
                  Past Events
                </h2>
                <div className="space-y-4">
                  {past.map((event) => (
                    <div key={event.id} className="border-b border-[rgb(var(--border-subtle))] pb-4 last:border-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-secondary))] mb-1">
                            {event.title}
                          </h3>
                          <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                            {formatDate(event.date)} · {event.location}
                          </span>
                        </div>
                        <Badge>Past</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </Container>
      </div>
    </>
  )
}
