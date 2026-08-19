export interface Report {
  id: string
  slug: string
  title: string
  description: string
  authorIds: string[]
  publishedAt: string
  pages: number
  coverImage: string | null
  documentUrl: string | null
  type: 'annual' | 'special' | 'research'
}

export const reports: Report[] = [
  {
    id: '1',
    slug: 'state-of-bitcoin-sovereignty-2026',
    title: 'The State of Bitcoin Sovereignty — 2026',
    description:
      'Our flagship annual report surveys the global landscape of Bitcoin adoption through the lens of individual sovereignty. This edition examines the maturation of the self-custody ecosystem, the growth of Bitcoin-native financial infrastructure, the regulatory environment across forty jurisdictions, and the emergence of Bitcoin as a reserve asset in both corporate and national contexts. We assess the degree to which Bitcoin adoption is fulfilling or falling short of its potential as a tool of monetary sovereignty, and identify the key developments to watch in the coming year. Includes original research, data analysis, and contributions from our full research team.',
    authorIds: ['1', '4', '5'],
    publishedAt: '2026-01-20',
    pages: 112,
    coverImage: null,
    documentUrl: null,
    type: 'annual',
  },
  {
    id: '2',
    slug: 'digital-privacy-index-2026',
    title: 'Digital Privacy Index — 2026',
    description:
      'The Digital Privacy Index provides the most comprehensive quantitative analysis of the global privacy landscape available to the research community. Using a proprietary methodology that assesses legislative frameworks, technical infrastructure, corporate practices, and enforcement track records across sixty countries, the Index produces country-level privacy scores across four dimensions: data protection law, surveillance scope, encryption access, and institutional accountability. The 2026 edition includes a special focus on the growing regulatory threat to end-to-end encryption and a new section tracking the deployment of central bank digital currencies and their privacy implications.',
    authorIds: ['2'],
    publishedAt: '2026-02-15',
    pages: 89,
    coverImage: null,
    documentUrl: null,
    type: 'annual',
  },
  {
    id: '3',
    slug: 'the-future-of-self-custody',
    title: 'The Future of Self-Custody',
    description:
      'This special report examines the technical, legal, and practical trajectory of Bitcoin self-custody over the next decade. It surveys the current state of hardware and software self-custody solutions, assessing their security properties, usability characteristics, and adoption barriers. It then examines the emerging threat landscape for self-custody, including regulatory proposals that would mandate custodial holding of digital assets, and the cryptographic and legislative responses available to individuals who wish to maintain control of their own funds. The report concludes with a framework for evaluating self-custody solutions against a set of criteria derived from the principle of genuine monetary sovereignty.',
    authorIds: ['5', '1'],
    publishedAt: '2026-04-01',
    pages: 67,
    coverImage: null,
    documentUrl: null,
    type: 'special',
  },
  {
    id: '4',
    slug: 'monetary-systems-digital-scarcity',
    title: 'Monetary Systems in the Age of Digital Scarcity',
    description:
      'This research report provides a systematic comparative analysis of contemporary monetary systems — fiat currency, gold, central bank digital currencies, and Bitcoin — through the analytical lens of digital scarcity. It examines the theoretical and empirical literature on the relationship between monetary scarcity and price stability, asset preservation, and economic coordination, before turning to the specific case of Bitcoin as a novel instantiation of programmatic scarcity. The report addresses the challenge of evaluating monetary systems that are in active competition and proposes a set of criteria — predictability, verifiability, resistance to debasement, and accessibility — that can serve as a basis for comparative monetary analysis. Essential reading for policymakers, researchers, and sophisticated investors seeking a rigorous foundation for thinking about monetary competition in the digital age.',
    authorIds: ['1', '4'],
    publishedAt: '2026-05-10',
    pages: 78,
    coverImage: null,
    documentUrl: null,
    type: 'research',
  },
]

export function getReportBySlug(slug: string): Report | undefined {
  return reports.find((r) => r.slug === slug)
}
