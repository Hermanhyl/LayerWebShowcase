export const firm = {
  name: 'Söderqvist & Reuther',
  shortName: 'S&R',
  descriptor: 'Advokatbyrå',
  city: 'Stockholm',
  timezone: 'Europe/Stockholm',
  founded: 1994,
  address: {
    line1: 'Strandvägen 7B',
    line2: '114 56 Stockholm',
    country: 'Sweden',
  },
  phone: '+46 8 660 12 40',
  email: 'kontakt@soderqvist-reuther.se',
  hours: 'Monday to Friday, 09.00 – 17.30',
  regulator: 'Member of the Swedish Bar Association · Sveriges advokatsamfund',
  reference: 'Ref. SR · 1994',
}

export type Partner = {
  slug: string
  name: string
  role: string
  initials: string
  short: string
  bio: string
  qualifications: string[]
  languages: string[]
}

export const partners: Partner[] = [
  {
    slug: 'henrik-soderqvist',
    name: 'Henrik Söderqvist',
    role: 'Founding Partner',
    initials: 'HS',
    short: 'International arbitration, with a particular emphasis on Nordic-Continental disputes.',
    bio:
      'Henrik founded the firm in 1994 after a decade at Mannheimer Swartling, where he led complex arbitration matters across the Nordic region. He has acted as counsel and tribunal-appointed arbitrator under the SCC, ICC and UNCITRAL rules, with engagements spanning energy, infrastructure and shareholder disputes in closely-held enterprises.',
    qualifications: ['LL.M., Uppsala University', 'Member, Swedish Bar', 'Fellow, Chartered Institute of Arbitrators'],
    languages: ['Swedish', 'English', 'German'],
  },
  {
    slug: 'anna-reuther',
    name: 'Anna Reuther',
    role: 'Partner',
    initials: 'AR',
    short: 'Private wealth, succession planning and the governance of family enterprises.',
    bio:
      'Anna joined the firm as name partner in 2003. She advises principals and the boards of family enterprises on intergenerational transfer, foundation structures, and the quieter aspects of governance that determine how an estate is held together over time. Her practice is conducted almost entirely by introduction.',
    qualifications: ['Jur.kand., Stockholm University', 'TEP, Society of Trust and Estate Practitioners'],
    languages: ['Swedish', 'English', 'French'],
  },
  {
    slug: 'magnus-lindqvist',
    name: 'Magnus Lindqvist',
    role: 'Partner',
    initials: 'ML',
    short: 'Corporate governance, mergers, and the constitutional life of closely-held companies.',
    bio:
      'Magnus advises owners, boards and audit committees on the structural and constitutional questions that arise in mid-market transactions. His work tends to begin earlier than a counterparty would expect and continues longer than they would prefer — a quality his clients have come to regard as the point.',
    qualifications: ['LL.M., Lund University', 'LL.M., London School of Economics'],
    languages: ['Swedish', 'English'],
  },
  {
    slug: 'elin-vasseur',
    name: 'Elin Vasseur',
    role: 'Of Counsel',
    initials: 'EV',
    short: 'Cross-border regulatory advisory, with a focus on financial supervision and EU compliance.',
    bio:
      'Elin advises principals, family offices and select institutions on the regulatory architecture surrounding cross-border activity. She is qualified in Sweden and France, and divides her time between Stockholm and Paris. She accepts a small number of standing engagements each year.',
    qualifications: ['Avocat à la Cour de Paris', 'Advokat, Sveriges advokatsamfund', 'LL.M., Sciences Po'],
    languages: ['Swedish', 'English', 'French'],
  },
]

export type Practice = {
  slug: string
  name: string
  short: string
  description: string
  engagements: string[]
  long: string
}

export const practices: Practice[] = [
  {
    slug: 'international-arbitration',
    name: 'International Arbitration',
    short: 'Counsel in complex commercial disputes before the SCC, ICC, and UNCITRAL tribunals.',
    description:
      'We represent principals and closely-held enterprises in arbitral proceedings where the matter requires both technical depth and a measured presence in the room. Our practice is built around a small number of substantial engagements at any one time.',
    engagements: [
      'Shareholder and joint-venture disputes in mid-market enterprises',
      'Post-acquisition warranty and indemnity claims',
      'Long-term supply, distribution and licensing disputes',
      'Tribunal appointments under SCC and ICC rules',
    ],
    long:
      'The firm has appeared as counsel and as tribunal-appointed arbitrator in proceedings under the rules of the Stockholm Chamber of Commerce, the International Chamber of Commerce, and UNCITRAL. Our preference is for the kind of dispute in which the underlying commercial relationship is worth preserving, and where the proceeding itself is therefore conducted with that consideration in mind. We do not pursue volume in this practice; the work does not permit it.',
  },
  {
    slug: 'private-wealth',
    name: 'Private Wealth & Succession',
    short: 'Confidential counsel to principals on the structure and continuity of private estates.',
    description:
      'We advise individuals, families and the trustees of private foundations on the holding, governance and orderly transfer of substantial estates. The engagements tend to begin as a single question and continue, in some instances, across generations.',
    engagements: [
      'Intergenerational transfer and succession planning',
      'Family-office and holding-structure governance',
      'Private foundations and charitable vehicles',
      'Discretion-sensitive cross-border matters',
    ],
    long:
      'This practice is conducted almost entirely by introduction. We accept new principals when there is alignment on what private counsel ought to look like — a small standing engagement, conducted with continuity, and answering to the principal rather than to a relationship manager. We do not list clients, do not co-brand with institutions, and do not accept matters on a transactional basis.',
  },
  {
    slug: 'corporate-governance',
    name: 'Corporate Governance & M&A',
    short: 'Constitutional advice to owners, boards and audit committees of closely-held enterprises.',
    description:
      'We act on mid-market acquisitions, divestments and reorganisations where the constitutional life of the company — its articles, its boardroom, its shareholders’ agreement — is as material as the price. The firm is retained on a standing basis by several Nordic enterprises.',
    engagements: [
      'Mid-market acquisitions and minority divestments',
      'Shareholders’ agreements and constitutional rewrites',
      'Board, committee and audit-committee advisory',
      'Family-to-institutional ownership transitions',
    ],
    long:
      'Our work begins, characteristically, before a transaction has been named. A board concerned about succession, an owner contemplating an exit five years ahead, an audit committee reviewing a long-standing arrangement — these are the engagements that shape the practice. When a transaction does arise, the documents that govern the company afterwards tend to have been written long before.',
  },
  {
    slug: 'regulatory-advisory',
    name: 'Regulatory Advisory',
    short: 'Standing counsel on cross-border regulatory matters, with an emphasis on financial supervision.',
    description:
      'We advise principals, family offices and a small number of institutions on the regulatory architecture that surrounds cross-border activity in Europe. The practice is led from Stockholm with continuous coordination across the Continent.',
    engagements: [
      'Cross-border licensing and notification regimes',
      'Sanctions and beneficial-ownership review',
      'EU and EEA financial supervision matters',
      'Standing regulatory advisory under retainer',
    ],
    long:
      'Regulatory work, in our experience, is a long conversation rather than a short opinion. We are retained on a standing basis by clients for whom the regulatory environment is part of the operating reality of the enterprise. Our role is to keep the conversation continuous, the analysis quiet, and the surprises few.',
  },
]

export type Insight = {
  slug: string
  title: string
  date: string
  dateLong: string
  category: 'Note' | 'Memorandum' | 'Commentary'
  summary: string
  body?: string[]
  author?: string
}

export const insights: Insight[] = [
  {
    slug: 'on-the-quiet-restructuring-of-family-holdings',
    title: 'On the quiet restructuring of family holdings',
    date: '2026 · 04',
    dateLong: '14 April 2026',
    category: 'Note',
    summary:
      'A short observation on why most successful intergenerational transfers are not events but the conclusion of a long series of decisions.',
    author: 'Anna Reuther',
    body: [
      'Intergenerational transfer is described, in the literature and at conferences, as if it were an event. A date is set, documents are signed, the estate passes. The framing is useful for invoices but it is misleading as a description of practice. In our work, the transfer is rarely the event. It is the conclusion of a long series of small decisions, made over years and sometimes decades, by people who declined to be in a hurry about them.',
      'The decisions are not, in the main, dramatic. A shareholders’ agreement is revised in 2011, with a clause that no one comments on at the time. A holding structure is interposed in 2017, for reasons that were partly tax-driven and partly governance-driven and could not, in honest retrospect, be cleanly disentangled. A family council is convened, quietly, beginning in 2019. None of these constitute a transfer. All of them are, in the event, what made the transfer possible.',
      'The error we most often see, when a family arrives at our offices having instructed elsewhere, is the assumption that the work begins with the transaction. The transaction is the last act, not the first. It is, in well-handled cases, almost ceremonial — a recording of decisions taken much earlier. The years preceding it are where the practice lives.',
      'There is, of course, a second error, which is the assumption that the work consists primarily of structures. Structures matter. They are a small portion of what matters. The greater portion is what one might call the constitution of the family enterprise — the principles by which decisions will be taken once the principal is no longer the person taking them. A well-drafted shareholders’ agreement records this constitution; it does not create it. The constitution is created, slowly, in conversations that have nothing immediately to do with law.',
      'We will not name clients. The practice does not permit it. We will, however, observe that the engagements which have ended well — and several have now spanned the generational transition we were retained to plan — have shared a particular quality. The principal was not in a hurry. The successors were brought into the conversation early enough that they did not experience it as a surprise. And the firm, throughout, was a continuous presence rather than an introduced one.',
      'There is no novelty in any of this. It is, in fact, the oldest observation in the practice. It bears repeating because the alternative — the transaction as event, the structure as solution, the transfer as a date in a diary — continues to be widely sold, and continues, in our reading, to disappoint those who buy it.',
    ],
  },
  {
    slug: 'tribunal-appointments-under-the-revised-scc-rules',
    title: 'Tribunal appointments under the revised SCC rules',
    date: '2026 · 02',
    dateLong: '28 February 2026',
    category: 'Memorandum',
    summary:
      'A short procedural note on the practical implications of the 2026 revisions for parties contemplating Stockholm-seated arbitration.',
    author: 'Henrik Söderqvist',
  },
  {
    slug: 'governance-after-an-owner-step-back',
    title: 'Governance after an owner steps back',
    date: '2025 · 11',
    dateLong: '06 November 2025',
    category: 'Commentary',
    summary:
      'On the constitutional questions that arise in the year after a founding owner relinquishes day-to-day involvement in a closely-held enterprise.',
    author: 'Magnus Lindqvist',
  },
  {
    slug: 'cross-border-sanctions-review-for-family-offices',
    title: 'Cross-border sanctions review for family offices',
    date: '2025 · 09',
    dateLong: '18 September 2025',
    category: 'Memorandum',
    summary:
      'Considerations for principals and their advisors when reviewing the holding structures of multi-jurisdictional family offices.',
    author: 'Elin Vasseur',
  },
  {
    slug: 'a-note-on-the-conduct-of-counsel',
    title: 'A note on the conduct of counsel',
    date: '2025 · 05',
    dateLong: '02 May 2025',
    category: 'Note',
    summary:
      'A short, unsigned reflection on what a firm of this kind takes its standing engagement to mean.',
  },
]

export const milestones = [
  { year: '1994', text: 'Henrik Söderqvist establishes the practice in Stockholm.' },
  { year: '2003', text: 'Anna Reuther joins as name partner; the private wealth practice is formed.' },
  { year: '2011', text: 'The firm opens its second floor at Strandvägen and accepts its first standing regulatory retainer.' },
  { year: '2018', text: 'Magnus Lindqvist becomes partner; the corporate governance practice is consolidated.' },
  { year: '2023', text: 'Elin Vasseur joins as Of Counsel; cross-border regulatory work is formalised.' },
]

export const nav = [
  { to: '/firm', label: 'The Firm' },
  { to: '/practice', label: 'Practice' },
  { to: '/people', label: 'People' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
] as const
