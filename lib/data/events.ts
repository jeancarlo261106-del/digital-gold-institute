export interface EventSpeaker {
  name: string
  title: string
}

export interface Event {
  id: string
  slug: string
  title: string
  description: string
  date: string
  endDate?: string
  location: string
  speakers: EventSpeaker[]
  registrationUrl: string | null
  status: 'upcoming' | 'ongoing' | 'past'
}

export const events: Event[] = [
  {
    id: '1',
    slug: 'digital-sovereignty-forum-2026',
    title: 'Digital Sovereignty Forum 2026',
    description:
      'The Digital Sovereignty Forum is the DigitalGold Institute\'s flagship annual gathering, bringing together researchers, practitioners, policymakers, and independent thinkers to examine the state of individual sovereignty in the digital age. The 2026 Forum will focus on the convergence of monetary sovereignty, digital privacy, and self-sovereign identity — three domains that are increasingly interconnected as the digital infrastructure of daily life becomes more sophisticated and more contested. The Forum format combines keynote presentations, academic paper sessions, practitioner panels, and structured working groups. Attendance is by invitation and application; we aim to create a high-signal environment for serious intellectual exchange rather than a networking event. A selection of presentations will be published in the Institute\'s working paper series following the event.',
    date: '2026-09-14',
    endDate: '2026-09-16',
    location: 'Geneva, Switzerland',
    speakers: [
      {
        name: 'Dr. Elias Hartmann',
        title: 'Senior Research Fellow, DigitalGold Institute',
      },
      {
        name: 'Maya Nakamura',
        title: 'Research Fellow, DigitalGold Institute',
      },
      {
        name: 'Dr. Clara Voss',
        title: 'Senior Research Fellow, DigitalGold Institute',
      },
      {
        name: 'Prof. Andreas Werner',
        title: 'Chair of Monetary Economics, University of Zürich',
      },
      {
        name: 'Dr. Isabelle Fontaine',
        title: 'Director, Centre for Digital Rights, Sciences Po',
      },
    ],
    registrationUrl: null,
    status: 'upcoming',
  },
  {
    id: '2',
    slug: 'bitcoin-monetary-systems-symposium-2026',
    title: 'Bitcoin & Monetary Systems Symposium',
    description:
      'The Bitcoin & Monetary Systems Symposium is an academic conference focused on rigorous economic analysis of Bitcoin as a monetary phenomenon. The symposium brings together economists, monetary historians, and financial theorists to examine Bitcoin through the frameworks of monetary theory — both mainstream and heterodox — and to assess its implications for our understanding of money, value, and financial systems more broadly. The 2026 Symposium will include a special track on the history of monetary debasement and its parallels to the current fiat environment, as well as sessions on Bitcoin\'s emerging role in institutional treasury management and its regulatory classification across different jurisdictions. The event runs in hybrid format: in-person sessions in Zürich with simultaneous streaming for remote participants. Academic papers presented at the Symposium are eligible for inclusion in the Institute\'s Annual Review.',
    date: '2026-11-06',
    endDate: '2026-11-07',
    location: 'Zürich, Switzerland (+ Virtual)',
    speakers: [
      {
        name: 'Dr. Elias Hartmann',
        title: 'Senior Research Fellow, DigitalGold Institute',
      },
      {
        name: 'Thomas Reed',
        title: 'Research Associate, DigitalGold Institute',
      },
      {
        name: 'Dr. Clara Voss',
        title: 'Senior Research Fellow, DigitalGold Institute',
      },
      {
        name: 'Prof. Markus Schiller',
        title: 'Professor of Economic History, ETH Zürich',
      },
    ],
    registrationUrl: null,
    status: 'upcoming',
  },
  {
    id: '3',
    slug: 'privacy-by-design-seminar-series',
    title: 'Privacy by Design: Research Seminar Series',
    description:
      'Privacy by Design is an ongoing monthly seminar series hosted by the Institute\'s Cryptography & Privacy research program. Each session features a presentation by a researcher — from the Institute or invited from partner institutions — followed by structured discussion. Topics span the technical, legal, and philosophical dimensions of digital privacy, with an emphasis on the intersection between cryptographic tools and their real-world deployment conditions. The series is designed for researchers, advanced graduate students, and practitioners with sufficient technical background to engage with cryptographic material. Sessions are held online and recordings are made available to registered participants. The series runs the full calendar year, with sessions typically on the third Thursday of each month.',
    date: '2026-01-16',
    endDate: '2026-12-18',
    location: 'Online',
    speakers: [
      {
        name: 'Maya Nakamura',
        title: 'Research Fellow, DigitalGold Institute',
      },
      {
        name: 'Rafael Monteiro',
        title: 'Research Associate, DigitalGold Institute',
      },
    ],
    registrationUrl: null,
    status: 'ongoing',
  },
]

export function getEventBySlug(slug: string): Event | undefined {
  return events.find((e) => e.slug === slug)
}

export function getUpcomingEvents(): Event[] {
  return events.filter((e) => e.status === 'upcoming' || e.status === 'ongoing')
}
