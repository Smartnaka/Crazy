import portraitImg from '../assets/images/smart_portrait_1797006365288.jpg';
import prodriversImg from '../assets/images/project_prodrivers_1797006365279.jpg';
import tillbookImg from '../assets/images/project_tillbook_1797006366230.jpg';
import speedcakeImg from '../assets/images/project_speedcake_1797006366521.jpg';
import skulbellImg from '../assets/images/project_skulbell_1797006366028.jpg';
import type {
  ExperienceItem,
  PhilosophyPrinciple,
  ProjectItem,
  SkillCategory,
  TopologyNode,
} from '../types.ts';

export const PROFILE = {
  name: 'Smart Nakamoura',
  title: 'Backend Software Engineer',
  location: 'Nigeria',
  availability: 'Available for opportunities',
  intro:
    'I build backend systems, APIs and financial infrastructure that solve real-world problems.',
  supporting:
    'Specializing in backend engineering, payment integrations, fintech infrastructure, database architecture and reliable software systems.',
  portrait: portraitImg,
  email: 'hello@smartnakamoura.dev',
  links: {
    github: 'https://github.com/smartnakamoura',
    linkedin: 'https://linkedin.com/in/smartnakamoura',
    twitter: 'https://x.com/smartnakamoura',
  },
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a backend-focused software engineer based in Nigeria, drawn to the quiet mechanics that keep digital products dependable when networks drop, traffic spikes, or money moves.',
  'Most of my work centers on backend architecture, REST API development, relational database design, and payment integrations. When building financial and transactional systems, edge cases are rarely edge cases—idempotency keys, webhook signature verification, reconciliation states, and atomic ledger updates have to be designed into the foundation.',
  'Alongside financial technology and fraud-aware transaction flows, I care deeply about system reliability and clean contracts between services, mobile clients, and third-party gateways. Good backend engineering stays predictable under imperfect, real-world conditions.',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Modular services, typed contracts, and predictable API boundaries.',
    skills: ['Node.js', 'TypeScript', 'NestJS', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'Normalized schemas, transactional integrity, and indexing strategy.',
    skills: ['PostgreSQL', 'Supabase', 'Database Design'],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    summary: 'Containerized workflows, caching layers, and disciplined version control.',
    skills: ['Git', 'GitHub', 'Docker', 'Redis'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    summary: 'Cross-platform mobile clients wired directly to backend APIs.',
    skills: ['React Native', 'Expo'],
  },
  {
    id: 'payments',
    title: 'Payments & Fintech',
    summary: 'End-to-end payment lifecycles, webhook verification, and access control.',
    skills: [
      'Paystack',
      'Payment Integrations',
      'Webhooks',
      'Transaction Processing',
      'Authentication',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'prodrivers',
    title: 'ProDrivers',
    category: 'Mobility & Booking Platform',
    description:
      'A driver hiring and booking platform that connects customers with professional drivers and car rental services.',
    architectureFocus: [
      'Booking lifecycle state machine separating request, driver assignment, active trip, and completion.',
      'Role-scoped authentication and availability locking to prevent double-booking a driver or vehicle.',
      'Structured REST endpoints backing driver verification, scheduling, and rental coordination.',
    ],
    stack: ['Node.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'REST APIs'],
    image: prodriversImg,
    imageAlt: 'ProDrivers dark interface showing active route telemetry and driver assignment timeline',
    liveUrl: 'https://github.com/smartnakamoura/prodrivers',
    githubUrl: 'https://github.com/smartnakamoura/prodrivers',
  },
  {
    id: 'tillbook',
    title: 'TillBook',
    category: 'Retail Business Finance',
    description:
      'A business finance application designed to help small retail businesses track sales, expenses and daily financial activities.',
    architectureFocus: [
      'Append-friendly sales and expense ledger modeled for clear daily reconciliation.',
      'PostgreSQL relational schema separating line items, payment methods, and daily cash summaries.',
      'Authentication and merchant-isolated queries keeping business records partitioned.',
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Database Design'],
    image: tillbookImg,
    imageAlt: 'TillBook retail ledger interface displaying daily sales, expenses, and ledger entries',
    liveUrl: 'https://github.com/smartnakamoura/tillbook',
    githubUrl: 'https://github.com/smartnakamoura/tillbook',
  },
  {
    id: 'speed-cake',
    title: 'Speed Cake',
    category: 'Commerce & Payment Checkout',
    description:
      'An online cake ordering and delivery platform with customer authentication and payment integration.',
    architectureFocus: [
      'Paystack checkout initialization paired with server-side transaction verification.',
      'Webhook handler validating signatures before transitioning orders to confirmed fulfillment.',
      'Customer authentication and order state tracking across preparation and delivery.',
    ],
    stack: ['Node.js', 'TypeScript', 'Paystack', 'Webhooks', 'PostgreSQL'],
    image: speedcakeImg,
    imageAlt: 'Speed Cake dark storefront and checkout interface with order summary and payment method',
    liveUrl: 'https://github.com/smartnakamoura/speed-cake',
    githubUrl: 'https://github.com/smartnakamoura/speed-cake',
  },
  {
    id: 'skulbell',
    title: 'SkulBell',
    category: 'Campus Wayfinding Mobile App',
    description:
      'A campus navigation solution designed to help students navigate their university environment.',
    architectureFocus: [
      'Cross-platform mobile interface built with React Native and Expo for low-friction campus access.',
      'Structured landmark, lecture hall, and route waypoint data designed for fast lookup.',
      'Responsive walking-path guidance tailored for new and returning university students.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'REST APIs'],
    image: skulbellImg,
    imageAlt: 'SkulBell mobile campus navigation view showing highlighted university buildings and path',
    liveUrl: 'https://github.com/smartnakamoura/skulbell',
    githubUrl: 'https://github.com/smartnakamoura/skulbell',
  },
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    number: '01',
    title: 'Reliability over complexity.',
    description:
      'Prefer clear boundaries, explicit state transitions, and boring, inspectable primitives over premature abstraction. A system that teammates can reason about during an incident outperforms a clever one nobody can debug.',
  },
  {
    number: '02',
    title: 'Security is part of the architecture.',
    description:
      'Authentication, authorization checks, webhook signature verification, and input validation belong in the core request path from day one—never bolted on after an endpoint ships.',
  },
  {
    number: '03',
    title: 'Build for real-world conditions, not just happy paths.',
    description:
      'Duplicate client retries, intermittent mobile connections, delayed payment webhooks, and partial failures are normal operating conditions. Design with idempotency, transactional guarantees, and clear recovery paths.',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2026',
    role: 'Build With AI 2026',
    organization: 'Developer Community & Applied Engineering',
    summary:
      'Participated in Build With AI 2026, exploring practical integrations between structured backend APIs, developer workflows, and applied AI tooling.',
    focus: ['API Design', 'Applied AI Workflows', 'Technical Collaboration'],
  },
  {
    period: '2024 — Present',
    role: 'Backend & Fintech Systems Engineering',
    organization: 'Independent Product & Client Engineering',
    summary:
      'Designing and shipping backend services, PostgreSQL schemas, Paystack payment pipelines, webhook consumers, and fraud-aware verification flows.',
    focus: ['NestJS', 'PostgreSQL', 'Paystack', 'Redis', 'Docker'],
  },
  {
    period: '2024 — 2025',
    role: 'Social Media & Content Management',
    organization: 'GDG Akure',
    summary:
      'Managed technical community communications, event storytelling, and developer outreach for Google Developer Group Akure, helping grow local builder engagement.',
    focus: ['Developer Community', 'Technical Communication', 'Event Operations'],
  },
  {
    period: '2023 — Present',
    role: 'Mobile Development',
    organization: 'React Native & Expo Applications',
    summary:
      'Built mobile client experiences such as SkulBell using React Native and Expo, bridging dependable backend APIs with responsive everyday utility on mobile devices.',
    focus: ['React Native', 'Expo', 'TypeScript', 'Mobile UX'],
  },
];

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'gateway',
    label: 'API Gateway',
    layer: 'Edge & Auth',
    summary: 'Validates JWT/session tokens, enforces schema contracts, and rate-limits bursty client traffic.',
    protocol: 'HTTPS · REST · NestJS Guards',
    guarantees: [
      'Strict payload validation before business logic runs',
      'Sliding-window rate limiting backed by Redis',
      'Correlation ID attached to every inbound request',
    ],
    samplePayload: `POST /v1/payments/initialize
Authorization: Bearer <token>
Idempotency-Key: idem_8f92c10a
{ "orderId": "ord_4019", "amountKobo": 150000 }`,
    position: [-0.85, 0.28, 0],
  },
  {
    id: 'idempotency',
    label: 'Idempotency & Fraud',
    layer: 'Protection Layer',
    summary: 'Deduplicates retries from flaky connections and screens velocity/amount anomalies before settlement.',
    protocol: 'Redis Atomic Lock · Risk Rules',
    guarantees: [
      'Returns cached outcome for identical Idempotency-Key retries',
      'Velocity & mismatched-amount checks before charge execution',
      'Fail-closed behavior on ambiguous state transitions',
    ],
    samplePayload: `SETNX lock:idem_8f92c10a "IN_FLIGHT" EX 60
risk_check(userId, amountKobo) -> { decision: "ALLOW" }`,
    position: [-0.28, 0.42, 0.14],
  },
  {
    id: 'paystack',
    label: 'Paystack Gateway',
    layer: 'External Settlement',
    summary: 'Initiates payment authorization and isolates external provider latency from core ledger state.',
    protocol: 'HTTPS · Timeout & Retry Policy',
    guarantees: [
      'Bounded request timeouts so worker pools never stall',
      'Explicit PENDING state persisted before external redirect',
      'No order marked paid on client callback alone',
    ],
    samplePayload: `{
  "reference": "tx_ref_904a72",
  "authorization_url": "https://checkout.paystack.com/...",
  "status": "pending_webhook"
}`,
    position: [0.3, 0.34, 0.08],
  },
  {
    id: 'webhook',
    label: 'Webhook Worker',
    layer: 'Async Verification',
    summary: 'Verifies HMAC-SHA512 provider signatures and reconciles settled charges asynchronously.',
    protocol: 'HMAC-SHA512 · Queue Consumer',
    guarantees: [
      'Constant-time signature check against x-paystack-signature',
      'Server-side amount & currency verification before confirmation',
      'Dead-letter handling for transient downstream outages',
    ],
    samplePayload: `verifyHmacSha512(rawBody, headers["x-paystack-signature"])
event === "charge.success" && amount === expectedAmount`,
    position: [0.85, 0.05, -0.05],
  },
  {
    id: 'ledger',
    label: 'PostgreSQL Ledger',
    layer: 'Source of Truth',
    summary: 'Commits immutable ledger entries and order transitions inside ACID database transactions.',
    protocol: 'PostgreSQL · ACID Transaction',
    guarantees: [
      'Row-level locking prevents concurrent double-settlement',
      'Immutable audit trail for credits, debits, and fees',
      'Indexed by reference, merchant, and settlement window',
    ],
    samplePayload: `BEGIN;
INSERT INTO ledger_entries (tx_ref, delta_kobo, type)
  VALUES ('tx_ref_904a72', 150000, 'CREDIT')
  ON CONFLICT (tx_ref, type) DO NOTHING;
COMMIT;`,
    position: [0.18, -0.28, -0.1],
  },
  {
    id: 'redis',
    label: 'Redis State & Cache',
    layer: 'Coordination',
    summary: 'Coordinates distributed locks, rate-limit counters, and short-lived idempotency snapshots.',
    protocol: 'Redis · TTL Keys',
    guarantees: [
      'Bounded TTLs prevent unbounded memory growth',
      'Atomic counters for per-IP and per-account throttling',
      'Clean fallback to PostgreSQL for durable financial state',
    ],
    samplePayload: `HSET idem:8f92c10a status "COMMITTED" tx "tx_ref_904a72"
EXPIRE idem:8f92c10a 86400`,
    position: [-0.46, -0.24, -0.08],
  },
];
