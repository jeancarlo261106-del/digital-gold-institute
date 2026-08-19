export interface Category {
  id: string
  name: string
  slug: string
  description: string
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Bitcoin',
    slug: 'bitcoin',
    description:
      'Research on Bitcoin as a monetary system, its technical architecture, adoption dynamics, and implications for global finance and individual sovereignty.',
  },
  {
    id: '2',
    name: 'Privacy',
    slug: 'privacy',
    description:
      'Analysis of digital privacy technologies, surveillance capitalism, data rights, and the cryptographic tools that protect individual information sovereignty.',
  },
  {
    id: '3',
    name: 'Economics',
    slug: 'economics',
    description:
      'Monetary economics, Austrian school analysis, the economics of digital scarcity, inflationary regimes, and the theory of sound money.',
  },
  {
    id: '4',
    name: 'Cryptography',
    slug: 'cryptography',
    description:
      'The mathematical foundations of digital trust: public-key infrastructure, zero-knowledge proofs, hash functions, and their applications to privacy and security.',
  },
  {
    id: '5',
    name: 'Sovereignty',
    slug: 'sovereignty',
    description:
      'The philosophy and practice of individual sovereignty in the digital age — self-custody, voluntary coordination, and the architecture of personal autonomy.',
  },
  {
    id: '6',
    name: 'Technology',
    slug: 'technology',
    description:
      'Distributed systems, consensus mechanisms, peer-to-peer networks, and the engineering decisions that shape the infrastructure of decentralized systems.',
  },
  {
    id: '7',
    name: 'History',
    slug: 'history',
    description:
      'Historical analysis of monetary systems, past episodes of currency debasement, the gold standard, and precedents for understanding Bitcoin as a monetary phenomenon.',
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
