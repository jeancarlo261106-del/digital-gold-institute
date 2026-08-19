export interface ResearchPaper {
  id: string
  slug: string
  title: string
  abstract: string
  authorIds: string[]
  categoryId: string
  publishedAt: string
  status: 'published' | 'working-paper'
  pages: number
  documentUrl: string | null
  referenceId: string
}

export const researchPapers: ResearchPaper[] = [
  {
    id: '1',
    slug: 'the-architecture-of-monetary-sovereignty',
    title: 'The Architecture of Monetary Sovereignty',
    abstract: `This paper examines Bitcoin's technical architecture through the lens of monetary sovereignty theory, arguing that the protocol represents not merely a new payment technology but a qualitatively new form of monetary institution — one in which the constitutional rules of money are enforced by cryptography and distributed consensus rather than by legal authority or institutional virtue. We begin by reviewing the historical record of monetary sovereignty and its consistent vulnerability to institutional corruption, from Roman debasement to post-Bretton-Woods fiat expansion. We then analyze the specific technical mechanisms through which Bitcoin achieves its monetary properties: the proof-of-work consensus algorithm that makes transaction history immutable, the difficulty adjustment mechanism that maintains the integrity of the issuance schedule, and the decentralized node network that distributes enforcement of the protocol rules across thousands of independent actors. Our central argument is that these technical mechanisms, taken together, constitute a form of monetary constitutionalism — a set of binding rules that no actor, individually or collectively, can unilaterally override. We conclude by examining the implications of this architecture for individual monetary sovereignty and the relationship between individuals and monetary institutions more broadly. The paper contributes to the emerging literature on Bitcoin as monetary technology and to the political economy of money.`,
    authorIds: ['1'],
    categoryId: '1',
    publishedAt: '2025-09-15',
    status: 'published',
    pages: 42,
    documentUrl: null,
    referenceId: 'DG-RP-001',
  },
  {
    id: '2',
    slug: 'privacy-after-surveillance-economy-framework',
    title: 'Privacy After the Surveillance Economy: A Framework for Analysis',
    abstract: `This paper proposes a systematic framework for analyzing privacy in the contemporary digital environment — one that moves beyond the limitations of both the "nothing to hide" dismissal and the purely rights-based defense of privacy, situating privacy instead as a structural precondition for autonomous agency in networked societies. We argue that the surveillance economy represents a fundamental transformation of the information environment in which individuals exercise their autonomy, and that this transformation creates what we term "structural privacy deprivation" — a condition in which the technical conditions for genuine privacy are systematically degraded by the economic incentives of dominant platforms. The framework we propose distinguishes between four dimensions of privacy: informational privacy (control over personal data), communicational privacy (control over the content and metadata of communications), locational privacy (control over the tracking of physical and digital movement), and transactional privacy (control over the visibility of economic activity). For each dimension, we analyze the current threat landscape, assess the adequacy of existing regulatory approaches, and evaluate the potential of cryptographic and decentralized alternatives. We conclude that effective privacy protection in the current environment requires a combination of cryptographic technical measures, decentralized infrastructure, and a new legal framework that recognizes structural privacy harms rather than merely individual data breaches.`,
    authorIds: ['2'],
    categoryId: '2',
    publishedAt: '2025-11-01',
    status: 'published',
    pages: 38,
    documentUrl: null,
    referenceId: 'DG-RP-002',
  },
  {
    id: '3',
    slug: 'distributed-consensus-end-of-trusted-intermediaries',
    title: 'Distributed Consensus and the End of Trusted Intermediaries',
    abstract: `This paper examines the political economy of distributed consensus mechanisms, arguing that the technical design of consensus protocols encodes specific answers to fundamental questions about the distribution of power in economic systems. We begin by situating the development of distributed consensus in the long history of the trusted-intermediary problem — the recurring challenge of conducting economic exchange across relationships of limited trust. We then provide a systematic analysis of the major consensus mechanisms currently in production deployment: proof-of-work, proof-of-stake, and delegated proof-of-stake, examining each both at the technical level and as governance mechanisms that determine who has effective control over the systems they secure. Our central argument is that the transition from institution-based trust to protocol-based trust represents a fundamental shift in the political economy of exchange — not a mere technical upgrade but a change in the constitutional structure of economic systems. We examine the conditions under which this shift succeeds in genuinely distributing power versus those in which it merely relocates centralization from traditional institutions to new technical actors. We conclude by proposing a set of criteria for evaluating the "decentralization depth" of any given consensus mechanism — the degree to which it actually achieves the elimination of trusted intermediaries rather than simply changing their form.`,
    authorIds: ['3', '5'],
    categoryId: '6',
    publishedAt: '2026-01-10',
    status: 'published',
    pages: 55,
    documentUrl: null,
    referenceId: 'DG-RP-003',
  },
  {
    id: '4',
    slug: 'digital-scarcity-bitcoin-as-monetary-phenomenon',
    title: 'Digital Scarcity: Bitcoin as a Monetary Phenomenon',
    abstract: `This paper provides a rigorous economic analysis of Bitcoin's scarcity properties, situating them within the broader theoretical literature on monetary economics and the theory of value. We argue that Bitcoin represents the first successful instantiation of programmatic digital scarcity — a form of scarcity that is enforced by cryptographic mechanisms rather than physical constraint — and that this property has fundamental implications for its monetary role. We review the existing theoretical frameworks for analyzing monetary value, including Keynesian, monetarist, and Austrian approaches, examining the extent to which each can accommodate assets with Bitcoin's unusual combination of properties: no intrinsic utility, programmatically fixed supply, global permissionless accessibility, and radical divisibility. We then develop an original analysis that draws on multiple theoretical traditions to argue that Bitcoin's monetary value derives from the intersection of its scarcity properties, its network effects, and its credible commitment to maintaining both. We engage critically with common objections to Bitcoin's monetary status — including the regression theorem objection, the government backing objection, and the volatility objection — and argue that each of these objections, while raising legitimate considerations, fails to undermine the monetary case for Bitcoin when properly understood. We conclude with an analysis of the conditions under which Bitcoin could achieve monetary stability and the policy implications that would follow.`,
    authorIds: ['1', '4'],
    categoryId: '3',
    publishedAt: '2026-03-05',
    status: 'published',
    pages: 61,
    documentUrl: null,
    referenceId: 'DG-RP-004',
  },
  {
    id: '5',
    slug: 'self-sovereign-identity-cryptographic-foundations',
    title: 'Self-Sovereign Identity: Cryptographic Foundations of Digital Autonomy',
    abstract: `This paper examines self-sovereign identity (SSI) as a paradigm for digital identity management, analyzing the cryptographic foundations that make it possible and the structural conditions required for its effective deployment. We argue that SSI represents a qualitative departure from prior digital identity paradigms — centralized directories, federated identity providers, and user-managed access models — in that it shifts the control of identity data from institutional custodians to individuals themselves, using cryptographic credentials that do not require a central issuing authority for verification. We begin with a technical analysis of the core cryptographic primitives underlying SSI: public-key infrastructure, zero-knowledge proofs, and distributed ledgers, examining how these technologies can be combined to create identity credentials that are privacy-preserving, selectively disclosable, and verifiable without the participation of the issuing institution. We then examine the governance and standards landscape, with particular attention to the W3C Decentralized Identifiers (DIDs) specification and the Verifiable Credentials standard, assessing their adequacy as foundations for interoperable SSI systems. We conclude by analyzing the structural obstacles to SSI adoption — including network effects, regulatory requirements, and the institutional resistance of existing identity providers — and propose a set of interventions that could accelerate the transition to a self-sovereign identity paradigm.`,
    authorIds: ['2', '5'],
    categoryId: '4',
    publishedAt: '2026-04-20',
    status: 'working-paper',
    pages: 47,
    documentUrl: null,
    referenceId: 'DG-RP-005',
  },
]

export function getResearchBySlug(slug: string): ResearchPaper | undefined {
  return researchPapers.find((r) => r.slug === slug)
}

export function getResearchByCategory(categoryId: string): ResearchPaper[] {
  return researchPapers.filter((r) => r.categoryId === categoryId)
}

export function getResearchByAuthor(authorId: string): ResearchPaper[] {
  return researchPapers.filter((r) => r.authorIds.includes(authorId))
}
