export interface Author {
  id: string
  name: string
  slug: string
  role: string
  bio: string
  shortBio: string
  researchAreas: string[]
  photo: string | null
  articleCount: number
  joinedAt: string
}

export const authors: Author[] = [
  {
    id: '1',
    name: 'Dr. Elias Hartmann',
    slug: 'elias-hartmann',
    role: 'Senior Research Fellow — Monetary Economics',
    shortBio:
      'Monetary economist studying Bitcoin\'s implications on monetary theory and central banking policy.',
    bio: `Dr. Elias Hartmann is a monetary economist whose work sits at the intersection of Austrian school theory and the emerging discipline of Bitcoin economics. He holds a PhD in Economics from the University of Vienna, where his doctoral dissertation examined the epistemological foundations of monetary calculation under inflationary regimes.

Before joining the DigitalGold Institute, Dr. Hartmann was a visiting researcher at the Institut für Wirtschaftswissenschaften in Vienna and contributed analysis to several European policy working groups on digital currency regulation. His work challenged prevailing assumptions about the neutrality of central bank digital currencies and was cited in parliamentary debates across three countries.

At the Institute, Dr. Hartmann leads the Monetary Sovereignty research program. His current work examines Bitcoin's emergent role as a reserve asset — not merely as an investment vehicle but as a monetary technology that fundamentally restructures the relationship between individuals and the institutions that historically controlled the issuance and movement of money. He applies the Misesian regression theorem to digital assets and argues that Bitcoin's value proposition is inseparable from its credible commitment to fixed supply.

Dr. Hartmann has presented at the Mises Institute, the Liberty Fund, and various academic conferences across Europe. He writes in German and English and his essays have appeared in economic journals, policy publications, and long-form editorial venues.`,
    researchAreas: [
      'Bitcoin Monetary Theory',
      'Austrian Economics',
      'Central Banking',
      'Inflationary Policy',
      'Sound Money',
      'Digital Scarcity',
    ],
    photo: null,
    articleCount: 3,
    joinedAt: '2023-01-15',
  },
  {
    id: '2',
    name: 'Maya Nakamura',
    slug: 'maya-nakamura',
    role: 'Research Fellow — Cryptography & Privacy',
    shortBio:
      'Cryptographer and privacy researcher focused on zero-knowledge proofs and decentralized identity systems.',
    bio: `Maya Nakamura is a cryptographer and privacy researcher whose work focuses on the mathematical architectures that make individual digital sovereignty possible. She holds a Master's degree in Applied Mathematics from ETH Zürich, where she specialized in elliptic curve cryptography and its applications to privacy-preserving protocols.

Her academic background straddles pure mathematics and applied systems design. At ETH Zürich, she was part of a research group studying zero-knowledge proof constructions — particularly zk-SNARKs and their computational tradeoffs for real-world deployment. This work led her to examine not just the cryptographic mechanics but the political economy of who controls the infrastructure through which proofs are verified.

At the DigitalGold Institute, Maya leads research on privacy technologies and decentralized identity. She is particularly interested in the gap between cryptographic possibility and implementation reality: the conditions under which privacy-preserving tools are actually adopted, the threat models that govern their design, and the social and political factors that determine whether individuals can effectively protect their digital identities against institutional surveillance.

Her writing is notable for translating highly technical subject matter into rigorous but accessible prose, making her one of the Institute's most widely read contributors. She is a vocal critic of the privacy theater endemic to compliance-focused technology and advocates instead for architectures where privacy is enforced by mathematics rather than policy.`,
    researchAreas: [
      'Zero-Knowledge Proofs',
      'Cryptographic Protocols',
      'Digital Privacy',
      'Decentralized Identity',
      'Surveillance Capitalism',
      'Privacy-Preserving Technology',
    ],
    photo: null,
    articleCount: 2,
    joinedAt: '2023-03-01',
  },
  {
    id: '3',
    name: 'Thomas Reed',
    slug: 'thomas-reed',
    role: 'Research Associate — Political Economy',
    shortBio:
      'Political economist studying decentralized networks and the philosophy of voluntary coordination.',
    bio: `Thomas Reed is a political economist and philosopher whose research examines the theoretical foundations of decentralized coordination and the conditions under which individuals can organize without centralized institutional authority. He holds a BA in Philosophy and an MA in Political Economy from the University of Edinburgh, where his thesis examined Hayekian spontaneous order theory and its applicability to digital network design.

Reed is the author of two research monographs: "The Coordination Problem in the Age of Surveillance Networks" (2021) and "Voluntary Exchange and Coercive Infrastructure: A Political Economy of the Internet" (2022). Both works argue that the technical architecture of digital infrastructure is never politically neutral — every design decision encodes assumptions about power, trust, and legitimacy.

At the DigitalGold Institute, Reed's research focuses on the governance dimensions of decentralized networks. He is skeptical of techno-utopianism and instead examines the structural conditions — legal, economic, social — that either enable or constrain genuinely voluntary systems. His essays on the politics of consensus mechanisms and the hidden centralization of ostensibly decentralized systems have generated significant debate in academic and practitioner communities.

Reed is also a contributor to several peer-reviewed journals in political philosophy and has taught seminars on digital governance at the University of Edinburgh and the University of Amsterdam.`,
    researchAreas: [
      'Decentralized Governance',
      'Political Economy',
      'Voluntary Coordination',
      'Network Theory',
      'Philosophy of Technology',
      'Institutional Analysis',
    ],
    photo: null,
    articleCount: 2,
    joinedAt: '2023-02-10',
  },
  {
    id: '4',
    name: 'Dr. Clara Voss',
    slug: 'clara-voss',
    role: 'Senior Research Fellow — Monetary History',
    shortBio:
      'Historian of monetary systems conducting comparative analysis of historical monetary regimes and the emergence of Bitcoin.',
    bio: `Dr. Clara Voss is a historian of monetary systems whose comparative analyses of past monetary regimes provide essential context for understanding Bitcoin as a phenomenon in the longue durée of monetary history. She holds a PhD in Economic History from the London School of Economics, where her dissertation examined the political economy of the interwar gold standard and the conditions leading to its collapse.

Her research spans multiple centuries and monetary systems: the emergence of Florentine banking, the gold standard's rise and fall, the Bretton Woods regime, and the age of fiat currency. This historical breadth allows her to identify patterns — in how monetary regimes achieve legitimacy, accumulate power, and eventually fail — that purely contemporary analysis cannot see.

At the DigitalGold Institute, Dr. Voss directs the Monetary History program, where her work examines Bitcoin not as a technology startup but as a response to a centuries-old problem: how does money maintain its integrity against the inevitable pressures of those who control its issuance? Her analysis draws on primary sources, institutional economics, and the history of financial crises to situate Bitcoin within a much longer story about the struggle between sound money and monetary manipulation.

Dr. Voss has published in economic history journals, contributed chapters to edited volumes on financial history, and serves on the advisory board of two historical research foundations. Her work is known for its archival rigor and its willingness to draw clear normative conclusions from historical evidence.`,
    researchAreas: [
      'Monetary History',
      'Gold Standard',
      'Fiat Currency',
      'Bitcoin Economics',
      'Historical Financial Crises',
      'Comparative Monetary Systems',
    ],
    photo: null,
    articleCount: 2,
    joinedAt: '2023-01-20',
  },
  {
    id: '5',
    name: 'Rafael Monteiro',
    slug: 'rafael-monteiro',
    role: 'Research Associate — Distributed Systems',
    shortBio:
      'Software researcher specializing in distributed systems, consensus mechanisms, and self-sovereign technical architectures.',
    bio: `Rafael Monteiro is a software researcher and systems engineer whose work examines the technical architecture of decentralized systems — with particular attention to how design decisions at the protocol level determine the degree to which users can genuinely be sovereign over their own data, money, and digital identity.

He holds a BSc in Computer Science from the Universidade de São Paulo and pursued graduate research in distributed computing at the Federal University of Rio de Janeiro, where he studied Byzantine fault tolerance and its implications for trustless consensus. His technical background spans systems programming, network protocol design, and formal verification methods.

At the DigitalGold Institute, Monteiro leads the Technical Architecture research stream. His research is distinguished by a commitment to rigor at both the technical and political levels: he is not interested in distributed systems as an end in themselves, but specifically in the question of when and how decentralized architectures genuinely transfer control to individuals rather than simply relocating it to new centralized intermediaries.

His current projects include a systematic analysis of the self-custody stack — from hardware security modules to key management protocols — and a study of the cryptographic assumptions underlying Bitcoin's security model. He is also developing a framework for evaluating the "sovereignty quotient" of different decentralized architectures: the degree to which they actually deliver on their promise of censorship resistance and individual control.

Monteiro writes and speaks in Portuguese, Spanish, and English, and is committed to making technical research accessible to non-specialist policy audiences.`,
    researchAreas: [
      'Distributed Systems',
      'Consensus Mechanisms',
      'Self-Custody',
      'Cryptographic Security',
      'Protocol Design',
      'Byzantine Fault Tolerance',
    ],
    photo: null,
    articleCount: 1,
    joinedAt: '2023-04-05',
  },
]

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug)
}
